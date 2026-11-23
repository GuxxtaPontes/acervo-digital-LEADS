import Database from 'better-sqlite3';
import dotenv from 'dotenv';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Carregar variáveis de ambiente
dotenv.config({
  path: path.join(__dirname, '.env'),
});

// Localização do banco de dados
const dbPath = path.resolve(
  __dirname,
  process.env.DB_PATH || 'data/acervo.sqlite'
);

// Pasta de backups
const backupDir = path.join(__dirname, 'backups');

fs.mkdirSync(backupDir, { recursive: true });

// Verificar existência do banco
if (!fs.existsSync(dbPath)) {
  console.error('\nBanco de dados não encontrado.');
  console.error('Caminho procurado:', dbPath);
  console.error('\nVerifique se o backend já foi iniciado.');
  process.exit(1);
}

// Nome do backup
const timestamp = new Date()
  .toISOString()
  .replaceAll(':', '-')
  .replaceAll('.', '-');

const backupPath = path.join(
  backupDir,
  `acervo-backup-${timestamp}.sqlite`
);

// Executar backup
const db = new Database(dbPath, {
  readonly: true,
  fileMustExist: true,
});

try {
  await db.backup(backupPath);

  console.log('\nBackup realizado com sucesso!');
  console.log('Banco original:', dbPath);
  console.log('Backup salvo em:', backupPath);

} catch (error) {
  console.error('\nErro ao realizar backup:', error);
  process.exitCode = 1;

} finally {
  db.close();
}