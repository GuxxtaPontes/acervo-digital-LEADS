
const Database = require('better-sqlite3');
const path = require('node:path');

const arquivo = path.join(
  __dirname,
  'server',
  'backups',
  'acervo-backup-2026-11-28T19-07-59-717Z.sqlite'
);

const db = new Database(arquivo, {
  readonly: true,
  fileMustExist: true,
});

try {
  console.log('Integridade:', db.pragma('integrity_check'));

  console.log('\nVisitantes:');
  console.log(
    db.prepare('SELECT COUNT(*) AS total FROM visitors').get()
  );

  console.log('\nAcessos:');
  console.log(
    db.prepare('SELECT COUNT(*) AS total FROM visits').get()
  );

  console.log('\nEstatísticas:');
  console.log(
    db.prepare('SELECT * FROM statistics').all()
  );
} finally {
  db.close();
}
