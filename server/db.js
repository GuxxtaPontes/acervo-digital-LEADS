import { createClient } from '@libsql/client';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.join(__dirname, '.env'),
});

const databaseUrl = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!databaseUrl || !authToken) {
  throw new Error(
    'Configure TURSO_DATABASE_URL e TURSO_AUTH_TOKEN no server/.env.'
  );
}

const db = createClient({
  url: databaseUrl,
  authToken,
});

console.log('Conexão com Turso configurada.');

export default db;