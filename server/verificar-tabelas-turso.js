
import db from './db.js';

try {
  for (const tabela of ['visitors', 'visits', 'statistics']) {
    const result = await db.execute(
      `SELECT COUNT(*) AS total FROM ${tabela}`
    );

    console.log(
      `${tabela}:`,
      Number(result.rows[0].total)
    );
  }

  const stats = await db.execute(
    'SELECT * FROM statistics WHERE id = 1'
  );

  console.log('Estatísticas:', stats.rows);
} catch (error) {
  console.error('Erro:', error.message);
} finally {
  await db.close();
}
