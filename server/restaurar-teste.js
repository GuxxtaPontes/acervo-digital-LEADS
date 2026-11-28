
import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BACKUP_DIR = path.join(__dirname, 'backups');
const TEST_DIR = path.join(__dirname, 'teste-restauracao');

// Localizar os backups disponíveis.
const backups = fs.readdirSync(BACKUP_DIR)
  .filter(file => file.endsWith('.sqlite'))
  .sort()
  .reverse();

if (backups.length === 0) {
  throw new Error('Nenhum backup encontrado.');
}

// Selecionar o backup mais recente.
const backupPath = path.join(BACKUP_DIR, backups[0]);

// Criar pasta de teste.
fs.mkdirSync(TEST_DIR, { recursive: true });

// Criar um banco restaurado separado.
const restoredPath = path.join(TEST_DIR, 'acervo-restaurado.sqlite');

if (fs.existsSync(restoredPath)) {
  fs.unlinkSync(restoredPath);
}

const backupDB = new Database(backupPath, {
  readonly: true,
  fileMustExist: true
});

try {
  await backupDB.backup(restoredPath);

  console.log('\nRestauração de teste realizada!');
  console.log('Backup utilizado:', backupPath);
  console.log('Banco restaurado:', restoredPath);

} finally {
  backupDB.close();
}

// Validar o banco restaurado.
const restoredDB = new Database(restoredPath, {
  readonly: true,
  fileMustExist: true
});

try {
  console.log(
    '\nIntegridade:',
    restoredDB.pragma('integrity_check')
  );

  const tables = restoredDB.prepare(`
    SELECT name
    FROM sqlite_master
    WHERE type = 'table'
    ORDER BY name
  `).all();

  console.log('\nTabelas recuperadas:', tables);

  for (const table of ['visitors', 'visits', 'statistics']) {
    const exists = tables.some(item => item.name === table);

    if (!exists) {
      throw new Error(`Tabela ausente: ${table}`);
    }
  }

  console.log('\nTeste de restauração concluído com sucesso!');

} finally {
  restoredDB.close();
}