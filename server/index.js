import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import db from './db.js';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import { localizarIP } from './services/geolocation.js';

import {
  iniciarBackupAutomatico,
  pararBackupAutomatico,
} from './backup.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.join(__dirname, '.env'),
});

/* ========================================
   CONFIGURAÇÕES
======================================== */

const app = express();

const PORT = process.env.PORT || 3001;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const COOKIE_SECRET = process.env.COOKIE_SECRET;

if (!COOKIE_SECRET || COOKIE_SECRET.length < 32) {
  throw new Error(
    'Configure COOKIE_SECRET no server/.env com pelo menos 32 caracteres.'
  );
}

if (
  process.env.ADMIN_JWT_SECRET &&
  process.env.ADMIN_JWT_SECRET.length < 32
) {
  throw new Error(
    'ADMIN_JWT_SECRET precisa ter pelo menos 32 caracteres.'
  );
}

const FRONTEND_URL =
  process.env.FRONTEND_URL || 'http://localhost:5173';

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

const CONSENT_COOKIE = 'cookie_consent';
const VISITOR_COOKIE = 'visitor_id';

const cookieOptions = {
  httpOnly: true,
  secure: IS_PRODUCTION,
  sameSite: 'lax',
  path: '/',
};

const consentCookieOptions = {
  ...cookieOptions,
  maxAge: 180 * 24 * 60 * 60 * 1000,
};

const visitorCookieOptions = {
  ...cookieOptions,
  maxAge: 365 * 24 * 60 * 60 * 1000,
};

/* ========================================
   CRIAÇÃO E MIGRAÇÃO DAS TABELAS
======================================== */

db.exec(`
  CREATE TABLE IF NOT EXISTS visitors (
    id TEXT PRIMARY KEY,
    first_visit TEXT NOT NULL,
    last_visit TEXT NOT NULL,
    city TEXT,
    region TEXT,
    country TEXT
  );

  CREATE TABLE IF NOT EXISTS statistics (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    total_visitors INTEGER NOT NULL DEFAULT 0
  );

  INSERT OR IGNORE INTO statistics (id, total_visitors)
  VALUES (1, 0);
`);

// Verificar colunas da tabela visitors.
const visitorColumns = db.prepare(
  'PRAGMA table_info(visitors)'
).all().map(column => column.name);

// Adicionar campos de localização em bancos antigos.
for (const column of ['city', 'region', 'country']) {
  if (!visitorColumns.includes(column)) {
    db.exec(`
      ALTER TABLE visitors
      ADD COLUMN ${column} TEXT
    `);
  }
}

// Verificar colunas da tabela statistics.
const statisticsColumns = db.prepare(
  'PRAGMA table_info(statistics)'
).all().map(column => column.name);

// Adicionar métrica histórica sem apagar dados anteriores.
if (!statisticsColumns.includes('total_unique_visitors')) {
  db.exec(`
    ALTER TABLE statistics
    ADD COLUMN total_unique_visitors INTEGER NOT NULL DEFAULT 0
  `);
}

// Preservar o maior total conhecido na migração.
db.exec(`
  UPDATE statistics
  SET total_unique_visitors = MAX(
    total_unique_visitors,
    total_visitors,
    (SELECT COUNT(*) FROM visitors)
  )
  WHERE id = 1;
`);

/* ========================================
   CRIAÇÃO E MIGRAÇÃO DA TABELA VISITS
======================================== */

const visitsExists = db.prepare(`
  SELECT name
  FROM sqlite_master
  WHERE type = 'table' AND name = 'visits'
`).get();

if (!visitsExists) {
  db.exec(`
    CREATE TABLE visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitor_id TEXT,
      visited_at TEXT NOT NULL,
      page TEXT NOT NULL,
      city TEXT,
      region TEXT,
      country TEXT
    );
  `);
} else {
  const visitsColumns = db.prepare(
    'PRAGMA table_info(visits)'
  ).all().map(column => column.name);

  // Adicionar campos sem apagar registros existentes.
  const requiredColumns = {
    visitor_id: 'TEXT',
    city: 'TEXT',
    region: 'TEXT',
    country: 'TEXT',
  };

  for (const [column, type] of Object.entries(requiredColumns)) {
    if (!visitsColumns.includes(column)) {
      db.exec(`
        ALTER TABLE visits
        ADD COLUMN ${column} ${type}
      `);
    }
  }

  // Consultar novamente as colunas após as migrações.
  const updatedVisitsColumns = db.prepare(
    'PRAGMA table_info(visits)'
  ).all().map(column => column.name);

  // Recuperar localização dos registros antigos
  // quando existe associação com visitor_id.
  if (updatedVisitsColumns.includes('visitor_id')) {
    db.exec(`
      UPDATE visits
      SET
        city = COALESCE(
          city,
          (SELECT city FROM visitors
           WHERE visitors.id = visits.visitor_id)
        ),
        region = COALESCE(
          region,
          (SELECT region FROM visitors
           WHERE visitors.id = visits.visitor_id)
        ),
        country = COALESCE(
          country,
          (SELECT country FROM visitors
           WHERE visitors.id = visits.visitor_id)
        )
      WHERE visitor_id IS NOT NULL;
    `);
  }
}

/* ========================================
   ÍNDICES DO BANCO DE DADOS
======================================== */

db.exec(`
  CREATE INDEX IF NOT EXISTS idx_visitors_last_visit
  ON visitors(last_visit);

  CREATE INDEX IF NOT EXISTS idx_visits_date
  ON visits(visited_at);

  CREATE INDEX IF NOT EXISTS idx_visits_page
  ON visits(page);

  CREATE INDEX IF NOT EXISTS idx_visits_city
  ON visits(city);

  CREATE INDEX IF NOT EXISTS idx_visits_visitor
  ON visits(visitor_id);
`);

/* ========================================
   EXPRESS E SEGURANÇA
======================================== */

app.disable('x-powered-by');

app.use(helmet());

app.use(express.json({
  limit: '10kb',
}));

app.use(cookieParser(COOKIE_SECRET));

/* ========================================
   CORS
======================================== */

/* ========================================
   CORS E PROTEÇÃO CONTRA CSRF
======================================== */

const allowedOrigins = new Set([
  FRONTEND_URL,
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;

  // Bloquear origens não autorizadas.
  if (origin && !allowedOrigins.has(origin)) {
    return res.status(403).json({
      error: 'Origem não autorizada.',
    });
  }

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  }

  if (req.method === 'OPTIONS') {
    res.setHeader(
      'Access-Control-Allow-Methods',
      'GET, POST, OPTIONS'
    );

    res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type'
    );

    return res.sendStatus(204);
  }

  // Validar origem das operações que alteram estado.
  const methodsThatChangeState = [
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
  ];

  if (methodsThatChangeState.includes(req.method)) {
    const fetchSite = req.headers['sec-fetch-site'];

    if (
      fetchSite === 'cross-site' ||
      (origin && !allowedOrigins.has(origin))
    ) {
      return res.status(403).json({
        error: 'Requisição de origem não autorizada.',
      });
    }

    // Requisições de navegador com cookie devem informar
    // uma origem autorizada.
    if (
      req.cookies?.adminToken &&
      !origin &&
      fetchSite !== 'same-origin'
    ) {
      return res.status(403).json({
        error: 'Origem da requisição não identificada.',
      });
    }
  }

  next();
});

/* ========================================
   RATE LIMIT
======================================== */

/* ========================================
   RATE LIMIT
======================================== */

// Limite geral para a API.
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Muitas requisições. Tente novamente mais tarde.',
  },
});

// Limite específico para operações que alteram dados.
const actionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Limite de operações atingido. Tente novamente mais tarde.',
  },
});

app.use('/api', generalLimiter);

/* ========================================
   CONSULTAS SQLITE
======================================== */

// Total histórico de visitantes únicos.
const getLifetimeVisitors = db.prepare(`
  SELECT total_unique_visitors AS total
  FROM statistics
  WHERE id = 1
`);

// Visitantes identificados nos últimos 30 dias.
const getRecentVisitors = db.prepare(`
  SELECT COUNT(*) AS total
  FROM visitors
  WHERE last_visit >= ?
`);

// Total histórico de visualizações.
const getTotalPageViews = db.prepare(`
  SELECT COUNT(*) AS total
  FROM visits
`);

// Visualizações nos últimos 30 dias.
const getRecentPageViews = db.prepare(`
  SELECT COUNT(*) AS total
  FROM visits
  WHERE visited_at >= ?
`);

const getVisitor = db.prepare(`
  SELECT id
  FROM visitors
  WHERE id = ?
`);

const insertVisitor = db.prepare(`
  INSERT INTO visitors (
    id,
    first_visit,
    last_visit,
    city,
    region,
    country
  )
  VALUES (?, ?, ?, ?, ?, ?)
`);

const updateVisitor = db.prepare(`
  UPDATE visitors
  SET
    last_visit = ?,
    city = COALESCE(?, city),
    region = COALESCE(?, region),
    country = COALESCE(?, country)
  WHERE id = ?
`);

const incrementLifetimeVisitors = db.prepare(`
  UPDATE statistics
  SET total_unique_visitors = total_unique_visitors + 1
  WHERE id = 1
`);

// Registrar cada visualização independentemente.
const insertPageView = db.prepare(`
  INSERT INTO visits (
    visitor_id,
    visited_at,
    page,
    city,
    region,
    country
  )
  VALUES (?, ?, ?, ?, ?, ?)
`);

const deleteVisitor = db.prepare(`
  DELETE FROM visitors
  WHERE id = ?
`);

const clearVisitorVisitData = db.prepare(`
  UPDATE visits
  SET
    visitor_id = NULL,
    city = NULL,
    region = NULL,
    country = NULL
  WHERE visitor_id = ?
`);

/* ========================================
   REGISTRO DE VISITAS
======================================== */

const registerVisit = db.transaction(
  (visitorId, page, location) => {
    const now = new Date().toISOString();

    // Verificar se o visitante já existe.
    const existingVisitor = getVisitor.get(visitorId);

    if (!existingVisitor) {
      insertVisitor.run(
        visitorId,
        now,
        now,
        location?.city || null,
        location?.region || null,
        location?.country || null
      );

      incrementLifetimeVisitors.run();

    } else {
      updateVisitor.run(
        now,
        location?.city || null,
        location?.region || null,
        location?.country || null,
        visitorId
      );
    }

    // Registrar visualização com localização.
    insertPageView.run(
      visitorId,
      now,
      page,
      location?.city || null,
      location?.region || null,
      location?.country || null
    );

    return !existingVisitor;
  }
);

/* ========================================
   CONSENTIMENTO DE COOKIES
======================================== */

// Consultar preferência.
app.get('/api/consent', (req, res) => {
  const preference = req.signedCookies[CONSENT_COOKIE];

  if (
    preference === 'accepted' &&
    !req.signedCookies[VISITOR_COOKIE]
  ) {
    const visitorId = randomUUID();

    res.cookie(VISITOR_COOKIE, visitorId, {
      ...visitorCookieOptions,
      signed: true,
    });
  }

  if (
    preference === 'accepted' ||
    preference === 'rejected'
  ) {
    return res.json({ preference });
  }

  return res.json({ preference: null });
});

// Salvar preferência.
app.post('/api/consent', actionLimiter, (req, res) => {
  const { preference } = req.body;

  if (!['accepted', 'rejected'].includes(preference)) {
    return res.status(400).json({
      error: 'Preferência de cookies inválida.',
    });
  }

  res.cookie(CONSENT_COOKIE, preference, {
    ...consentCookieOptions,
    signed: true,
  });

  if (preference === 'rejected') {
    const visitorId = req.signedCookies[VISITOR_COOKIE];

    if (visitorId) {
      // Desvincular e limpar a localização dos acessos.
      clearVisitorVisitData.run(visitorId);

      // Remover cadastro individual do visitante.
      deleteVisitor.run(visitorId);
    }

    res.clearCookie(VISITOR_COOKIE, cookieOptions);
  }

  return res.json({
    success: true,
    preference,
  });
});

/* ========================================
   REGISTRAR VISUALIZAÇÃO
======================================== */

app.post('/api/visits', actionLimiter, async (req, res) => {
  try {
    const preference = req.signedCookies[CONSENT_COOKIE];

    if (preference !== 'accepted') {
      return res.status(403).json({
        error: 'É necessário aceitar a medição de visitantes.',
      });
    }

    let visitorId = req.signedCookies[VISITOR_COOKIE];

    if (!visitorId) {
      visitorId = randomUUID();
    }

    let page = req.body?.page;

    if (
      typeof page !== 'string' ||
      !page.startsWith('/') ||
      page.startsWith('//')
    ) {
      page = '/';
    }

    page = page.slice(0, 255);

    let location = null;

    if (process.env.GEOLOCATION_ENABLED === 'true') {
      try {
        location = await localizarIP(req.ip);
      } catch (error) {
        console.error('Erro na geolocalização:', error);
      }
    }

    const isNew = registerVisit(
      visitorId,
      page,
      location
    );

    res.cookie(VISITOR_COOKIE, visitorId, {
      ...visitorCookieOptions,
      signed: true,
    });

    return res.json({
      success: true,
      isNew,
      total: getLifetimeVisitors.get().total,
    });

  } catch (error) {
    console.error('Erro ao registrar visualização:', error);

    return res.status(500).json({
      error: 'Não foi possível registrar o acesso.',
    });
  }
});

/* ========================================
   ESTATÍSTICAS
======================================== */

app.get('/api/stats', (req, res) => {
  const cutoff = new Date(
    Date.now() - THIRTY_DAYS
  ).toISOString();

  const lifetimeVisitors =
    getLifetimeVisitors.get().total;

  const recentVisitors =
    getRecentVisitors.get(cutoff).total;

  const totalPageViews =
    getTotalPageViews.get().total;

  const recentPageViews =
    getRecentPageViews.get(cutoff).total;

  return res.json({
    // Compatibilidade com o VisitorCount antigo.
    total: lifetimeVisitors,

    lifetimeUniqueVisitors: lifetimeVisitors,
    uniqueVisitorsLast30Days: recentVisitors,

    totalPageViews,
    pageViewsLast30Days: recentPageViews,
  });
});

/* ========================================
   AUTENTICAÇÃO E ADMINISTRAÇÃO
======================================== */

app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

/* ========================================
   SAÚDE DO SERVIDOR
======================================== */

app.get('/api/health', (req, res) => {
  return res.json({
    status: 'online',
  });
});

/* ========================================
   ROTAS NÃO ENCONTRADAS
======================================== */

app.use('/api', (req, res) => {
  return res.status(404).json({
    error: 'Rota da API não encontrada.',
  });
});

/* ========================================
   TRATAMENTO DE ERROS
======================================== */

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // JSON inválido.
  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    'body' in err
  ) {
    return res.status(400).json({
      error: 'Formato JSON inválido.',
    });
  }

  // Corpo da requisição acima do limite permitido.
  if (
    err.type === 'entity.too.large' ||
    err.status === 413
  ) {
    return res.status(413).json({
      error: 'O tamanho da requisição excede o limite permitido.',
    });
  }

  // Erros inesperados.
  console.error('Erro interno no servidor:', err);

  return res.status(500).json({
    error: 'Ocorreu um erro interno no servidor.',
  });
});

/* ========================================
   INICIALIZAÇÃO
======================================== */

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Back-End ativo em http://localhost:${PORT}`);

  // Iniciar sistema de backup automático.
  iniciarBackupAutomatico();
});

/* ========================================
   ENCERRAMENTO ORGANIZADO
======================================== */

let shuttingDown = false;

function encerrarServidor() {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log('\nEncerrando servidor...');

  // Parar novos backups e aguardar o atual.
  const backupFinalizacao = pararBackupAutomatico();

  // Parar de aceitar novas conexões.
  server.close(async () => {
    try {
      await backupFinalizacao;

      db.close();

      console.log('Banco de dados fechado com segurança.');

      clearTimeout(shutdownTimeout);

      process.exit(0);

    } catch (error) {
      console.error('Erro durante o encerramento:', error);
      process.exit(1);
    }
  });

  // Limite de segurança para o encerramento.
  const shutdownTimeout = setTimeout(() => {
    console.error('Tempo limite de encerramento excedido.');
    process.exit(1);
  }, 60000);

  shutdownTimeout.unref();
}

process.on('SIGINT', encerrarServidor);
process.on('SIGTERM', encerrarServidor);