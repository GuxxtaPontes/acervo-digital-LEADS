
import express from 'express';
import cookieParser from 'cookie-parser';
import Database from 'better-sqlite3';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.join(__dirname, '.env'),
});

const app = express();

const PORT = process.env.PORT || 3001;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const COOKIE_SECRET = process.env.COOKIE_SECRET;

if (!COOKIE_SECRET || COOKIE_SECRET.length < 32) {
  throw new Error(
    'Configure COOKIE_SECRET no arquivo server/.env com pelo menos 32 caracteres.'
  );
}

// Banco de dados
const dbPath = path.resolve(
  __dirname,
  process.env.DB_PATH || 'data/acervo.sqlite'
);

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Criar tabelas
db.exec(`
  CREATE TABLE IF NOT EXISTS visitors (
    id TEXT PRIMARY KEY,
    first_visit TEXT NOT NULL,
    last_visit TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS statistics (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    total_visitors INTEGER NOT NULL DEFAULT 0
  );

  INSERT OR IGNORE INTO statistics (id, total_visitors)
  VALUES (1, 0);
`);

// Configurações do Express
app.disable('x-powered-by');

app.use(helmet());

app.use(express.json({ limit: '10kb' }));

app.use(cookieParser(COOKIE_SECRET));

// Cookies
const cookieOptions = {
  httpOnly: true,
  secure: IS_PRODUCTION,
  sameSite: 'lax',
  path: '/',
};

const CONSENT_COOKIE = 'cookie_consent';
const VISITOR_COOKIE = 'visitor_id';

const consentCookieOptions = {
  ...cookieOptions,
  maxAge: 180 * 24 * 60 * 60 * 1000,
};

const visitorCookieOptions = {
  ...cookieOptions,
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

// Limite geral de requisições
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Muitas requisições. Tente novamente mais tarde.',
  },
});

// Limite específico para operações de consentimento e visitas
const actionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Muitas tentativas. Aguarde alguns minutos.',
  },
});

app.use('/api', generalLimiter);

// Consultas preparadas
const getTotal = db.prepare(`
  SELECT total_visitors
  FROM statistics
  WHERE id = 1
`);

const insertVisitor = db.prepare(`
  INSERT OR IGNORE INTO visitors (
    id,
    first_visit,
    last_visit
  )
  VALUES (?, ?, ?)
`);

const updateVisitor = db.prepare(`
  UPDATE visitors
  SET last_visit = ?
  WHERE id = ?
`);

const incrementTotal = db.prepare(`
  UPDATE statistics
  SET total_visitors = total_visitors + 1
  WHERE id = 1
`);

const deleteVisitor = db.prepare(`
  DELETE FROM visitors
  WHERE id = ?
`);

// Registrar visitante consentido
const registerVisitor = db.transaction((visitorId) => {
  const now = new Date().toISOString();

  // Remover identificadores inativos há mais de 30 dias
  db.prepare(`
    DELETE FROM visitors
    WHERE last_visit < datetime('now', '-30 days')
  `).run();

  const result = insertVisitor.run(
    visitorId,
    now,
    now
  );

  if (result.changes > 0) {
    incrementTotal.run();
    return true;
  }

  updateVisitor.run(now, visitorId);

  return false;
});

// Consultar consentimento
app.get('/api/consent', (req, res) => {
  const preference = req.signedCookies[CONSENT_COOKIE];

  if (preference === 'accepted' || preference === 'rejected') {
    return res.json({ preference });
  }

  return res.json({ preference: null });
});

// Salvar consentimento
app.post('/api/consent', actionLimiter, (req, res) => {
  const { preference } = req.body;

  if (!['accepted', 'rejected'].includes(preference)) {
    return res.status(400).json({
      error: 'Preferência de cookies inválida.',
    });
  }

  res.cookie(
    CONSENT_COOKIE,
    preference,
    {
      ...consentCookieOptions,
      signed: true,
    }
  );

  if (preference === 'rejected') {
    const visitorId = req.signedCookies[VISITOR_COOKIE];

    // Excluir o identificador individual associado ao visitante
    if (visitorId) {
      deleteVisitor.run(visitorId);
    }

    res.clearCookie(VISITOR_COOKIE, cookieOptions);
  }

  return res.json({
    success: true,
    preference,
  });
});

// Registrar visita
app.post('/api/visits', actionLimiter, (req, res) => {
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

  const isNew = registerVisitor(visitorId);

  res.cookie(
    VISITOR_COOKIE,
    visitorId,
    {
      ...visitorCookieOptions,
      signed: true,
    }
  );

  return res.json({
    success: true,
    isNew,
    total: getTotal.get().total_visitors,
  });
});

// Consultar total de visitantes
app.get('/api/stats', (req, res) => {
  const result = getTotal.get();

  return res.json({
    total: result.total_visitors,
  });
});

// Rota inexistente
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'Rota da API não encontrada.',
  });
});

// Tratamento centralizado de erros
app.use((err, req, res, next) => {
  console.error('Erro no servidor:', err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    error: 'Ocorreu um erro interno no servidor.',
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Back-End ativo em http://localhost:${PORT}`);
});