const Database = require('better-sqlite3');

const db = new Database('./server/data/acervo.sqlite', {
  readonly: true
});

try {
  for (const tabela of ['statistics', 'visitors', 'visits']) {
    console.log(`\n--- ${tabela} ---`);
    console.log(db.pragma(`table_info("${tabela}")`));
    console.log('Chaves estrangeiras:', db.pragma(`foreign_key_list("${tabela}")`));
  }
} finally {
  db.close();
}
