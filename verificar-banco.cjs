const Database = require('better-sqlite3');

const db = new Database('./server/data/acervo.sqlite', {
  readonly: true
});

try {
  console.log('Integridade:', db.pragma('integrity_check'));

  const tabelas = db.prepare(`
    SELECT name
    FROM sqlite_master
    WHERE type = 'table'
    ORDER BY name
  `).all();

  console.log('Tabelas:', tabelas);
} finally {
  db.close();
}
