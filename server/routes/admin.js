
import express from 'express';
import db from '../db.js';
import { authAdmin } from '../middleware/authAdmin.js';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const router = express.Router();
// Exigir autenticação em todas as rotas administrativas.
router.use(authAdmin);

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BACKUP_DIR = path.join(
  __dirname,
  '..',
  'backups'
);

const BACKUP_HISTORY_FILE = path.join(
  BACKUP_DIR,
  'backup-historico.json'
);

const BACKUP_VERIFICATION_FILE = path.join(
  BACKUP_DIR,
  'backup-verificacoes.json'
);

/* ========================================
   HISTÓRICO DE ACESSOS
======================================== */

router.get('/visits', async (req, res) => {
  try {
    const result = await db.execute(`
      SELECT
        id,
        visited_at,
        city,
        region,
        country,
        page
      FROM visits
      ORDER BY visited_at DESC
      LIMIT 100
    `);

    return res.json(result.rows);

  } catch (error) {
    console.error('Erro no histórico:', error);

    return res.status(500).json({
      message: 'Erro ao consultar histórico.',
    });
  }
});

/* ========================================
   ESTATÍSTICAS
======================================== */

router.get('/stats', async (req, res) => {
  try {
    const cutoff = new Date(
      Date.now() - 30 * 24 * 60 * 60 * 1000
    ).toISOString();

    // Data de hoje no fuso horário de Brasília.
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());

    const result = await db.execute({
      sql: `
        SELECT
          (
            SELECT total_unique_visitors
            FROM statistics
            WHERE id = 1
          ) AS lifetime_unique_visitors,

          (
            SELECT COUNT(*)
            FROM visitors
            WHERE last_visit >= ?
          ) AS unique_visitors_last_30_days,

          (
            SELECT COUNT(*)
            FROM visits
          ) + COALESCE((
            SELECT anonymous_page_views
            FROM statistics
            WHERE id = 1
          ), 0) AS total_page_views,

          (
            SELECT COUNT(*)
            FROM visits
            WHERE visited_at >= ?
          ) + (
            SELECT COUNT(*)
            FROM anonymous_visits
            WHERE visited_at >= ?
          ) AS page_views_last_30_days,

          (
            SELECT COUNT(*)
            FROM visits
            WHERE date(visited_at, '-3 hours') = ?
          ) + (
            SELECT COUNT(*)
            FROM anonymous_visits
            WHERE date(visited_at, '-3 hours') = ?
          ) AS views_today,

          (
            SELECT COUNT(DISTINCT city)
            FROM visits
            WHERE city IS NOT NULL
            AND TRIM(city) != ''
          ) AS total_cities
      `,
      args: [
        cutoff,
        cutoff,
        cutoff,
        today,
        today,
      ],
    });

    const stats = result.rows[0];

    return res.json({
      totalVisitors: Number(stats.lifetime_unique_visitors),

      lifetimeUniqueVisitors:
        Number(stats.lifetime_unique_visitors),

      uniqueVisitorsLast30Days:
        Number(stats.unique_visitors_last_30_days),

      totalViews: Number(stats.total_page_views),

      totalPageViews: Number(stats.total_page_views),

      pageViewsLast30Days:
        Number(stats.page_views_last_30_days),

      viewsToday: Number(stats.views_today),

      totalCities: Number(stats.total_cities),
    });

  } catch (error) {
    console.error(
      'Erro nas estatísticas administrativas:',
      error
    );

    return res.status(500).json({
      message: 'Erro ao consultar estatísticas.',
    });
  }
});

/* ========================================
   MONITORAMENTO DE BACKUPS
======================================== */

router.get('/backups', (req, res) => {
  try {
    // Ler histórico de criação dos backups.
    let history = [];

    if (fs.existsSync(BACKUP_HISTORY_FILE)) {
      const content = fs.readFileSync(
        BACKUP_HISTORY_FILE,
        'utf8'
      );

      history = JSON.parse(content);

      if (!Array.isArray(history)) {
        throw new Error(
          'Formato inválido do histórico de backups.'
        );
      }
    }

    // Ler histórico de verificações posteriores.
    let verifications = [];

    if (fs.existsSync(BACKUP_VERIFICATION_FILE)) {
      const content = fs.readFileSync(
        BACKUP_VERIFICATION_FILE,
        'utf8'
      );

      verifications = JSON.parse(content);

      if (!Array.isArray(verifications)) {
        throw new Error(
          'Formato inválido do histórico de verificações.'
        );
      }
    }

    // Criar mapa com a última verificação de cada arquivo.
    const verificationMap = new Map();

    for (const item of verifications) {
      if (
        !item ||
        typeof item.arquivo !== 'string' ||
        typeof item.dataVerificacao !== 'string'
      ) {
        continue;
      }

      const verificacaoAnterior = verificationMap.get(
        item.arquivo
      );

      // Manter a verificação mais recente.
      if (
        !verificacaoAnterior ||
        new Date(item.dataVerificacao).getTime() >=
          new Date(verificacaoAnterior.dataVerificacao).getTime()
      ) {
        verificationMap.set(item.arquivo, {
          dataVerificacao: item.dataVerificacao,

          resultado:
            item.resultado === 'ok' ||
            item.resultado === 'falha'
              ? item.resultado
              : 'nao_verificada',

          tamanhoBytes:
            Number.isFinite(Number(item.tamanhoBytes))
              ? Number(item.tamanhoBytes)
              : 0,

          erro:
            typeof item.erro === 'string'
              ? item.erro
              : null,
        });
      }
    }

    // Validar e combinar os registros.
    const validHistory = history
      .filter(item =>
        item &&
        typeof item.data === 'string' &&
        typeof item.status === 'string' &&
        typeof item.arquivo === 'string'
      )
      .slice(0, 100)
      .map(item => {
        const ultimaVerificacao =
          verificationMap.get(item.arquivo) || null;

        return {
          data: item.data,

          status: item.status,

          arquivo: item.arquivo,

          tamanhoBytes:
            Number.isFinite(Number(item.tamanhoBytes))
              ? Number(item.tamanhoBytes)
              : 0,

          duracaoMs:
            Number.isFinite(Number(item.duracaoMs))
              ? Number(item.duracaoMs)
              : 0,

          // Resultado da integridade na criação.
          integridade:
            item.integridade === 'ok' ||
            item.integridade === 'falha'
              ? item.integridade
              : 'nao_verificada',

          // Resultado da última verificação posterior.
          ultimaVerificacao,

          erro:
            typeof item.erro === 'string'
              ? item.erro
              : null,
        };
      });

    return res.json({
      history: validHistory,

      lastBackup: validHistory[0] || null,

      totalVerificacoes: verificationMap.size,
    });

  } catch (error) {
    console.error(
      'Erro ao consultar backups:',
      error
    );

    return res.status(500).json({
      message: 'Erro ao consultar histórico de backups.',
    });
  }
});

export default router;