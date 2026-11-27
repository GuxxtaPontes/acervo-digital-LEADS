
import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.join(__dirname, '.env'),
});

const dbPath = path.resolve(
  __dirname,
  process.env.DB_PATH || 'data/acervo.sqlite'
);

fs.mkdirSync(path.dirname(dbPath), {
  recursive: true,
});

const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.pragma('busy_timeout = 5000');

console.log('Banco SQLite conectado:', dbPath);

export default db;