import db from '../db.js';

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/* ========================================
   CONFIGURAÇÃO
======================================== */

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BACKUP_DIR = path.resolve(__dirname, '../backups');

const BACKUP_TABLES = [
  'statistics',
  'teste_conexao',
  'visitors',
  'visits',
  'anonymous_visits',
];

/* ========================================
   EXPORTAÇÃO DO BANCO TURSO
======================================== */

export async function exportarBancoTurso() {
  const transaction = await db.transaction('read');

  try {
    // Consultar a estrutura das tabelas e dos índices.
    const schemaResult = await transaction.execute(`
      SELECT
        type,
        name,
        tbl_name,
        sql
      FROM sqlite_master
      WHERE type IN ('table', 'index')
        AND name NOT LIKE 'sqlite_%'
        AND sql IS NOT NULL
      ORDER BY type, name
    `);

    const schema = schemaResult.rows.map(row => ({
      type: row.type,
      name: row.name,
      table: row.tbl_name,
      sql: row.sql,
    }));

    const tables = [];

    // Exportar os registros de cada tabela.
    for (const tableName of BACKUP_TABLES) {
      const tableSchema = schema.find(
        item =>
          item.type === 'table' &&
          item.name === tableName
      );

      if (!tableSchema) {
        throw new Error(
          `Estrutura da tabela ${tableName} não encontrada.`
        );
      }

      const result = await transaction.execute(
        `SELECT * FROM "${tableName}"`
      );

      tables.push({
        name: tableName,
        sql: tableSchema.sql,
        rows: result.rows.map(row => ({ ...row })),
      });
    }

    // Preservar os contadores AUTOINCREMENT.
    const sequenceResult = await transaction.execute(`
      SELECT name, seq
      FROM sqlite_sequence
      ORDER BY name
    `);

    return {
      format: 'acervo-digital-turso-backup',
      version: 1,
      createdAt: new Date().toISOString(),
      schema,
      tables,
      sequences: sequenceResult.rows.map(row => ({
        name: row.name,
        seq: row.seq,
      })),
    };

  } finally {
    transaction.close();
  }
}

/* ========================================
   SALVAMENTO DO BACKUP LOCAL
======================================== */

export async function salvarBackupLocal() {
  // Exportar os dados do Turso.
  const backup = await exportarBancoTurso();

  // Criar a pasta caso ainda não exista.
  await fs.mkdir(BACKUP_DIR, {
    recursive: true,
  });

  // Gerar nome único para o arquivo.
  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-');

  const nomeArquivo = `backup-turso-${timestamp}.json`;

  const caminhoArquivo = path.join(
    BACKUP_DIR,
    nomeArquivo
  );

  // Salvar o conteúdo sem sobrescrever arquivos existentes.
  await fs.writeFile(
    caminhoArquivo,
    JSON.stringify(backup, null, 2),
    {
      encoding: 'utf8',
      flag: 'wx',
    }
  );

  const totalRegistros = backup.tables.reduce(
    (total, tabela) => total + tabela.rows.length,
    0
  );

  console.log('Backup salvo com sucesso:', nomeArquivo);
  console.log('Total de registros:', totalRegistros);

  return {
    sucesso: true,
    arquivo: nomeArquivo,
    caminho: caminhoArquivo,
    registros: totalRegistros,
    criadoEm: backup.createdAt,
  };
}