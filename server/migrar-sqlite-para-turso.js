
import Database from 'better-sqlite3';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import db from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BACKUP_PATH = path.join(
  __dirname,
  'backups',
  'acervo-backup-2026-11-28T19-07-59-717Z.sqlite'
);

const TABELAS = ['visitors', 'visits', 'statistics'];

async function migrar() {
  const origem = new Database(BACKUP_PATH, {
    readonly: true,
    fileMustExist: true,
  });

  let transaction = null;

  try {
    console.log('Conferindo banco SQLite de origem...');

    const integridade = origem.pragma('integrity_check');

    if (
      integridade.length !== 1 ||
      integridade[0].integrity_check !== 'ok'
    ) {
      throw new Error('O backup SQLite não está íntegro.');
    }

    const visitantes = origem.prepare(
      'SELECT * FROM visitors ORDER BY id'
    ).all();

    const acessos = origem.prepare(
      'SELECT * FROM visits ORDER BY id'
    ).all();

    const estatisticas = origem.prepare(
      'SELECT * FROM statistics ORDER BY id'
    ).all();

    if (estatisticas.length !== 1) {
      throw new Error(
        'Era esperado exatamente um registro de estatísticas.'
      );
    }

    console.log('Visitantes encontrados:', visitantes.length);
    console.log('Acessos encontrados:', acessos.length);
    console.log('Registros de estatísticas:', estatisticas.length);

    console.log('\nConferindo banco Turso...');

    const tabelasRemotas = await db.execute(`
      SELECT name
      FROM sqlite_master
      WHERE type = 'table'
    `);

    const existentes = tabelasRemotas.rows
      .map(row => row.name)
      .filter(name => TABELAS.includes(name));

    if (existentes.length > 0) {
      throw new Error(
        `Migração cancelada. Tabelas já existentes: ${existentes.join(', ')}`
      );
    }

    transaction = await db.transaction('write');

    console.log('\nCriando tabelas no Turso...');

    await transaction.execute(`
      CREATE TABLE visitors (
        id TEXT PRIMARY KEY,
        first_visit TEXT NOT NULL,
        last_visit TEXT NOT NULL,
        city TEXT,
        region TEXT,
        country TEXT
      )
    `);

    await transaction.execute(`
      CREATE TABLE statistics (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        total_visitors INTEGER NOT NULL DEFAULT 0,
        total_unique_visitors INTEGER NOT NULL DEFAULT 0
      )
    `);

    await transaction.execute(`
      CREATE TABLE visits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        visitor_id TEXT,
        visited_at TEXT NOT NULL,
        page TEXT NOT NULL,
        city TEXT,
        region TEXT,
        country TEXT
      )
    `);

    console.log('Importando visitantes...');

    for (const visitante of visitantes) {
      await transaction.execute({
        sql: `
          INSERT INTO visitors (
            id, first_visit, last_visit,
            city, region, country
          ) VALUES (?, ?, ?, ?, ?, ?)
        `,
        args: [
          visitante.id,
          visitante.first_visit,
          visitante.last_visit,
          visitante.city,
          visitante.region,
          visitante.country,
        ],
      });
    }

    console.log('Importando acessos...');

    for (const acesso of acessos) {
      await transaction.execute({
        sql: `
          INSERT INTO visits (
            id, visitor_id, visited_at,
            page, city, region, country
          ) VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
        args: [
          acesso.id,
          acesso.visitor_id,
          acesso.visited_at,
          acesso.page,
          acesso.city,
          acesso.region,
          acesso.country,
        ],
      });
    }

    console.log('Importando estatísticas...');

    for (const registro of estatisticas) {
      await transaction.execute({
        sql: `
          INSERT INTO statistics (
            id, total_visitors, total_unique_visitors
          ) VALUES (?, ?, ?)
        `,
        args: [
          registro.id,
          registro.total_visitors,
          registro.total_unique_visitors,
        ],
      });
    }

    console.log('\nConferindo dados antes de confirmar...');

    const [totalVisitantes, totalAcessos, totalEstatisticas] =
      await Promise.all([
        transaction.execute(
          'SELECT COUNT(*) AS total FROM visitors'
        ),
        transaction.execute(
          'SELECT COUNT(*) AS total FROM visits'
        ),
        transaction.execute(
          'SELECT COUNT(*) AS total FROM statistics'
        ),
      ]);

    const conferencias = {
      visitantes: Number(totalVisitantes.rows[0].total),
      acessos: Number(totalAcessos.rows[0].total),
      estatisticas: Number(totalEstatisticas.rows[0].total),
    };

    if (
      conferencias.visitantes !== visitantes.length ||
      conferencias.acessos !== acessos.length ||
      conferencias.estatisticas !== estatisticas.length
    ) {
      throw new Error(
        `Divergência na conferência: ${JSON.stringify(conferencias)}`
      );
    }

    await transaction.commit();
    transaction = null;

    console.log('\nMigração concluída com sucesso!');
    console.log('Resultado:', conferencias);

  } catch (error) {
    if (transaction) {
      try {
        await transaction.rollback();
      } catch (rollbackError) {
        console.error(
          'Erro ao desfazer transação:',
          rollbackError.message
        );
      }
    }

    console.error('\nMigração não concluída:', error.message);
    throw error;

  } finally {
    origem.close();

    if (transaction) {
  await transaction.close();
}

await db.close();
  }
}

migrar().catch(() => {
  process.exitCode = 1;
});
