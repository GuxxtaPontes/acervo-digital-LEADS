const Database = require('better-sqlite3');

const db = new Database('./server/data/acervo.sqlite', {
  readonly: true
});

try {
  for (const tabela of ['statistics', 'visitors', 'visits']) {
    const resultado = db.prepare(`SELECT COUNT(*) AS total FROM "${tabela}"`).get();
    console.log(`${tabela}: ${resultado.total} registros`);
  }
} finally {
  db.close();
}
