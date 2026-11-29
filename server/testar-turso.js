import { createClient } from '@libsql/client';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.join(__dirname, '.env'),
});

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

try {
  const result = await client.execute('SELECT 1 AS conectado');

  console.log('Leitura funcionando:', result.rows[0].conectado);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS teste_conexao (
      id INTEGER PRIMARY KEY,
      mensagem TEXT NOT NULL
    )
  `);

  await client.execute({
    sql: 'INSERT INTO teste_conexao (id, mensagem) VALUES (?, ?)',
    args: [1, 'Teste de escrita'],
  });

  const leitura = await client.execute(
    'SELECT mensagem FROM teste_conexao WHERE id = 1'
  );

  console.log('Escrita e leitura funcionando:', leitura.rows[0].mensagem);
} catch (error) {
  console.error('Erro no teste:', error.message);
  process.exitCode = 1;
} finally {
  client.close();
}