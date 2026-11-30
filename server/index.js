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
import googleDriveRouter from './routes/googleDrive.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDistPath = path.resolve(__dirname, '../dist');

dotenv.config({
  path: path.join(__dirname, '.env'),
});

/* ========================================
   CONFIGURAÇÕES
======================================== */

const app = express();

app.set('trust proxy', 1);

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
  sameSite: IS_PRODUCTION ? 'none' : 'lax',
  secure: IS_PRODUCTION,
  maxAge: 180 * 24 * 60 * 60 * 1000,
};

const visitorCookieOptions = {
  ...cookieOptions,
  sameSite: IS_PRODUCTION ? 'none' : 'lax',
  secure: IS_PRODUCTION,
  maxAge: 365 * 24 * 60 * 60 * 1000,
};

/* ========================================
   CRIAÇÃO E MIGRAÇÃO DAS TABELAS
======================================== */

async function inicializarBanco() {
  await db.batch([
    {
      sql: `
        CREATE TABLE IF NOT EXISTS anonymous_visits (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          visited_at TEXT NOT NULL
        )
      `,
      args: [],
    },
    {
      sql: `
        CREATE TABLE IF NOT EXISTS visitors (
          id TEXT PRIMARY KEY,
          first_visit TEXT NOT NULL,
          last_visit TEXT NOT NULL,
          city TEXT,
          region TEXT,
          country TEXT
        )
      `,
      args: [],
    },
    {
      sql: `
        CREATE TABLE IF NOT EXISTS statistics (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          total_visitors INTEGER NOT NULL DEFAULT 0,
          total_unique_visitors INTEGER NOT NULL DEFAULT 0
        )
      `,
      args: [],
    },
    {
      sql: `
        INSERT OR IGNORE INTO statistics (
          id,
          total_visitors,
          total_unique_visitors
        )
        VALUES (1, 0, 0)
      `,
      args: [],
    },
    {
      sql: `
        CREATE TABLE IF NOT EXISTS visits (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          visitor_id TEXT,
          visited_at TEXT NOT NULL,
          page TEXT NOT NULL,
          city TEXT,
          region TEXT,
          country TEXT
        )
      `,
      args: [],
    },
  ], 'write');

  // Consultar colunas da tabela visitors.
  const visitorColumns = await db.execute(
    'PRAGMA table_info(visitors)'
  );

  const visitorColumnNames = visitorColumns.rows.map(
    column => column.name
  );

  for (const column of ['city', 'region', 'country']) {
    if (!visitorColumnNames.includes(column)) {
      await db.execute(`
        ALTER TABLE visitors
        ADD COLUMN ${column} TEXT
      `);
    }
  }

  // Consultar colunas da tabela statistics.
  const statisticsColumns = await db.execute(
    'PRAGMA table_info(statistics)'
  );

  const statisticsColumnNames = statisticsColumns.rows.map(
    column => column.name
  );

  if (!statisticsColumnNames.includes('anonymous_page_views')) {
    await db.execute(`
      ALTER TABLE statistics
      ADD COLUMN anonymous_page_views INTEGER NOT NULL DEFAULT 0
    `);
  }

  // Garantir a existência da métrica histórica.
  await db.execute(`
    UPDATE statistics
    SET total_unique_visitors = MAX(
      total_unique_visitors,
      total_visitors,
      (SELECT COUNT(*) FROM visitors)
    )
    WHERE id = 1
  `);

  // Consultar colunas da tabela visits.
  const visitsColumns = await db.execute(
    'PRAGMA table_info(visits)'
  );

  const visitsColumnNames = visitsColumns.rows.map(
    column => column.name
  );

  const requiredColumns = {
    visitor_id: 'TEXT',
    city: 'TEXT',
    region: 'TEXT',
    country: 'TEXT',
  };

  for (const [column, type] of Object.entries(requiredColumns)) {
    if (!visitsColumnNames.includes(column)) {
      await db.execute(`
        ALTER TABLE visits
        ADD COLUMN ${column} ${type}
      `);
    }
  }

  // Recuperar localização de registros antigos.
  await db.execute(`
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
    WHERE visitor_id IS NOT NULL
  `);

  // Criar índices.
  await db.batch([
    {
      sql: `
        CREATE INDEX IF NOT EXISTS idx_visitors_last_visit
        ON visitors(last_visit)
      `,
      args: [],
    },
    {
      sql: `
        CREATE INDEX IF NOT EXISTS idx_visits_date
        ON visits(visited_at)
      `,
      args: [],
    },
    {
      sql: `
        CREATE INDEX IF NOT EXISTS idx_visits_page
        ON visits(page)
      `,
      args: [],
    },
    {
      sql: `
        CREATE INDEX IF NOT EXISTS idx_visits_city
        ON visits(city)
      `,
      args: [],
    },
    {
      sql: `
        CREATE INDEX IF NOT EXISTS idx_visits_visitor
        ON visits(visitor_id)
      `,
      args: [],
    },
  ], 'write');

  console.log('Estrutura do banco Turso inicializada.');
}

/* ========================================
   EXPRESS E SEGURANÇA
======================================== */

app.disable('x-powered-by');

app.use(helmet());

app.use(express.json({
  limit: '10kb',
}));

app.use(cookieParser(COOKIE_SECRET));

app.use(express.static(frontendDistPath));

/* ========================================
   CORS E PROTEÇÃO CONTRA CSRF
======================================== */

const allowedOrigins = new Set([
  FRONTEND_URL,
]);

if (!IS_PRODUCTION) {
  allowedOrigins.add('http://localhost:5173');
  allowedOrigins.add('http://localhost:5174');
}

app.use((req, res, next) => {
  const origin = req.headers.origin;

  console.log('Origem recebida:', origin);
  console.log('Origem permitida:', FRONTEND_URL);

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

  // Responder às requisições de preflight.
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

    console.log('Fetch-Site recebido:', fetchSite);

    console.log('DIAGNÓSTICO CSRF:', {
      method: req.method,
      origin,
      allowedOrigins: [...allowedOrigins],
      fetchSite: req.headers['sec-fetch-site'],
    });

    // Exigir uma origem identificada e autorizada.
    if (!origin || !allowedOrigins.has(origin)) {
      return res.status(403).json({
        error: 'Requisição de origem não autorizada.',
      });
    }
  }

  next();
});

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

// Limite para registro de navegação entre páginas.
const visitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Limite de visualizações atingido. Tente novamente mais tarde.',
  },
});

app.use('/api', generalLimiter);

/* ========================================
   CONSULTAS TURSO
======================================== */

// Total histórico de visitantes únicos.
async function getLifetimeVisitors() {
  const result = await db.execute(`
    SELECT total_unique_visitors AS total
    FROM statistics
    WHERE id = 1
  `);

  return Number(result.rows[0]?.total || 0);
}

// Visitantes identificados nos últimos 30 dias.
async function getRecentVisitors(cutoff) {
  const result = await db.execute({
    sql: `
      SELECT COUNT(*) AS total
      FROM visitors
      WHERE last_visit >= ?
    `,
    args: [cutoff],
  });

  return Number(result.rows[0]?.total || 0);
}

// Total histórico de visualizações.
async function getTotalPageViews() {
  const result = await db.execute(`
    SELECT COUNT(*) AS total
    FROM visits
  `);

  return Number(result.rows[0]?.total || 0);
}

// Visualizações nos últimos 30 dias.
async function getRecentPageViews(cutoff) {
  const result = await db.execute({
    sql: `
      SELECT COUNT(*) AS total
      FROM visits
      WHERE visited_at >= ?
    `,
    args: [cutoff],
  });

  return Number(result.rows[0]?.total || 0);
}

// Visualizações realizadas hoje.
async function getTodayPageViews() {
  const result = await db.execute({
    sql: `
      SELECT COUNT(*) AS total
      FROM visits
      WHERE date(visited_at) = date('now')
    `,
  });

  return Number(result.rows[0]?.total || 0);
}

// Total de cidades distintas registradas.
async function getTotalCities() {
  const result = await db.execute(`
    SELECT COUNT(DISTINCT city) AS total
    FROM visits
    WHERE city IS NOT NULL
      AND TRIM(city) != ''
  `);

  return Number(result.rows[0]?.total || 0);
}

// Excluir visitante.
async function deleteVisitor(visitorId) {
  return db.execute({
    sql: `
      DELETE FROM visitors
      WHERE id = ?
    `,
    args: [visitorId],
  });
}

// Anonimizar visualizações de um visitante.
async function clearVisitorVisitData(visitorId) {
  return db.execute({
    sql: `
      UPDATE visits
      SET
        visitor_id = NULL,
        city = NULL,
        region = NULL,
        country = NULL
      WHERE visitor_id = ?
    `,
    args: [visitorId],
  });
}

/* ========================================
   REGISTRO DE VISITAS
======================================== */

async function registerAnonymousVisit() {
  const now = new Date().toISOString();

  await db.batch([
    {
      sql: `
        INSERT INTO anonymous_visits (visited_at)
        VALUES (?)
      `,
      args: [now],
    },
    {
      sql: `
        UPDATE statistics
        SET anonymous_page_views = anonymous_page_views + 1
        WHERE id = 1
      `,
      args: [],
    },
  ], 'write');
}

async function registerVisit(visitorId, page, location) {
  const now = new Date().toISOString();

  const tx = await db.transaction('write');

  try {
    // Verificar se o visitante já existe.
    const existingVisitor = await tx.execute({
      sql: `
        SELECT id
        FROM visitors
        WHERE id = ?
      `,
      args: [visitorId],
    });

    const isNew = existingVisitor.rows.length === 0;

    if (isNew) {
      await tx.execute({
        sql: `
          INSERT INTO visitors (
            id,
            first_visit,
            last_visit,
            city,
            region,
            country
          )
          VALUES (?, ?, ?, ?, ?, ?)
        `,
        args: [
          visitorId,
          now,
          now,
          location?.city || null,
          location?.region || null,
          location?.country || null,
        ],
      });

      await tx.execute(`
        UPDATE statistics
        SET total_unique_visitors = total_unique_visitors + 1
        WHERE id = 1
      `);

    } else {
      await tx.execute({
        sql: `
          UPDATE visitors
          SET
            last_visit = ?,
            city = COALESCE(?, city),
            region = COALESCE(?, region),
            country = COALESCE(?, country)
          WHERE id = ?
        `,
        args: [
          now,
          location?.city || null,
          location?.region || null,
          location?.country || null,
          visitorId,
        ],
      });
    }

    // Registrar visualização.
    await tx.execute({
      sql: `
        INSERT INTO visits (
          visitor_id,
          visited_at,
          page,
          city,
          region,
          country
        )
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      args: [
        visitorId,
        now,
        page,
        location?.city || null,
        location?.region || null,
        location?.country || null,
      ],
    });

    await tx.commit();

    return isNew;

  } catch (error) {
    await tx.rollback();
    throw error;

  } finally {
    tx.close();
  }
}

/* ========================================
   CONSENTIMENTO DE COOKIES
======================================== */

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function validarUUID(id) {
  return typeof id === 'string' && UUID_REGEX.test(id.trim())
    ? id.trim()
    : null;
}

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
app.post('/api/consent', actionLimiter, async (req, res, next) => {
  try {
    const { preference } = req.body;

    if (!['accepted', 'rejected'].includes(preference)) {
      return res.status(400).json({
        error: 'Preferência de cookies inválida.',
      });
    }

    const existingVisitorId =
      validarUUID(req.signedCookies[VISITOR_COOKIE]) ||
      validarUUID(req.body?.visitorId);

    if (preference === 'rejected' && existingVisitorId) {
      // Anonimizar os registros antes de remover o visitante.
      await clearVisitorVisitData(existingVisitorId);

      await deleteVisitor(existingVisitorId);
    }

    res.cookie(CONSENT_COOKIE, preference, {
      ...consentCookieOptions,
      signed: true,
    });

    if (preference === 'rejected') {
      res.clearCookie(VISITOR_COOKIE, cookieOptions);

      return res.json({
        success: true,
        preference,
        visitorId: null,
      });
    }

    const activeVisitorId = existingVisitorId || randomUUID();

    res.cookie(VISITOR_COOKIE, activeVisitorId, {
      ...visitorCookieOptions,
      signed: true,
    });

    return res.json({
      success: true,
      preference,
      visitorId: activeVisitorId,
    });

  } catch (error) {
    next(error);
  }
});

/* ========================================
   REGISTRAR VISUALIZAÇÃO
======================================== */

function extrairIPReal(req) {
  const cfIp = req.headers['cf-connecting-ip'];
  if (typeof cfIp === 'string' && cfIp.trim()) {
    return cfIp.trim();
  }

  const forwardedFor = req.headers['x-forwarded-for'];
  if (typeof forwardedFor === 'string' && forwardedFor.trim()) {
    const ips = forwardedFor
      .split(',')
      .map(ip => ip.replace(/^::ffff:/i, '').trim())
      .filter(Boolean);

    const publicIp = ips.find(
      ip =>
        !ip.startsWith('10.') &&
        !ip.startsWith('192.168.') &&
        !ip.startsWith('127.') &&
        !/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip) &&
        ip !== '::1'
    );

    if (publicIp) {
      return publicIp;
    }
  }

  return req.ip;
}

app.post('/api/visits', visitLimiter, async (req, res) => {
  try {
    let page = req.body?.page;

    if (
      typeof page !== 'string' ||
      !page.startsWith('/') ||
      page.startsWith('//')
    ) {
      page = '/';
    }

    page = page.slice(0, 255);

    // Ignorar acessos à área administrativa.
    if (page === '/admin' || page.startsWith('/admin/')) {
      return res.json({
        success: true,
        isNew: false,
        ignored: true,
      });
    }

    const cookiePreference = req.signedCookies[CONSENT_COOKIE];
    const bodyPreference = ['accepted', 'rejected'].includes(
      req.body?.consent
    )
      ? req.body.consent
      : null;

    const preference = cookiePreference || bodyPreference;

    // Visitante que recusou: contabilização anônima.
    if (preference === 'rejected') {
      await registerAnonymousVisit();

      return res.json({
        success: true,
        anonymous: true,
      });
    }

    // Sem preferência registrada, não contabilizar.
    if (preference !== 'accepted') {
      return res.status(403).json({
        error: 'Preferência de medição não registrada.',
      });
    }

    let visitorId =
      validarUUID(req.signedCookies[VISITOR_COOKIE]) ||
      validarUUID(req.body?.visitorId);

    if (!visitorId) {
      visitorId = randomUUID();
    }

    const clientIp = extrairIPReal(req);
    let location = null;

    if (process.env.GEOLOCATION_ENABLED === 'true') {
      try {
        location = await localizarIP(clientIp);
      } catch (error) {
        console.error('Erro na geolocalização:', error);
      }
    }

    const isNew = await registerVisit(
      visitorId,
      page,
      location
    );

    const total = await getLifetimeVisitors();

    res.cookie(VISITOR_COOKIE, visitorId, {
      ...visitorCookieOptions,
      signed: true,
    });

    return res.json({
      success: true,
      isNew,
      total,
      visitorId,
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

app.get('/api/stats', async (req, res, next) => {
  try {
    const cutoff = new Date(
      Date.now() - THIRTY_DAYS
    ).toISOString();

    const [
      lifetimeVisitors,
      recentVisitors,
      totalPageViews,
      recentPageViews,
      todayPageViews,
      totalCities,
    ] = await Promise.all([
      getLifetimeVisitors(),
      getRecentVisitors(cutoff),
      getTotalPageViews(),
      getRecentPageViews(cutoff),
      getTodayPageViews(),
      getTotalCities(),
    ]);

    return res.json({
      // Compatibilidade com o VisitorCount antigo.
      total: lifetimeVisitors,

      lifetimeUniqueVisitors: lifetimeVisitors,
      uniqueVisitorsLast30Days: recentVisitors,

      totalPageViews,
      pageViewsLast30Days: recentPageViews,

      viewsToday: todayPageViews,
      totalCities,
    });

  } catch (error) {
    next(error);
  }
});

/* ========================================
   AUTENTICAÇÃO E ADMINISTRAÇÃO
======================================== */

app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/backup/google', googleDriveRouter);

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

app.get(/.*/, (req, res, next) => {
  res.sendFile(
    path.join(frontendDistPath, 'index.html'),
    (error) => {
      if (error) next(error);
    }
  );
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

let server;
let shuttingDown = false;
let shutdownTimeout;

async function iniciarServidor() {
  try {
    await inicializarBanco();

    server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`Back-End ativo em http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Erro ao inicializar o servidor:', error);

    try {
      db.close();
    } catch (closeError) {
      console.error('Erro ao fechar conexão com Turso:', closeError);
    }

    process.exit(1);
  }
}

/* ========================================
   ENCERRAMENTO ORGANIZADO
======================================== */

async function encerrarServidor() {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log('\nEncerrando servidor...');

  shutdownTimeout = setTimeout(() => {
    console.error('Tempo limite de encerramento excedido.');
    process.exit(1);
  }, 60000);

  shutdownTimeout.unref();

  try {
    // Parar de aceitar novas conexões.
    if (server) {
      await new Promise((resolve, reject) => {
        server.close(error => {
          if (error) reject(error);
          else resolve();
        });
      });
    }

    // Fechar conexão com Turso.
    await db.close();

    console.log('Conexão com Turso encerrada com segurança.');

    clearTimeout(shutdownTimeout);

    process.exit(0);

  } catch (error) {
    console.error('Erro durante o encerramento:', error);

    clearTimeout(shutdownTimeout);

    process.exit(1);
  }
}

process.on('SIGINT', encerrarServidor);
process.on('SIGTERM', encerrarServidor);

// Iniciar aplicação.
iniciarServidor();