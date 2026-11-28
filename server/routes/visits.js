import express from 'express';
import { randomUUID } from 'crypto';
import pool from '../db.js';
import { localizarIP } from '../services/geolocation.js';

const router = express.Router();

// Registrar acesso
router.post('/', async (req, res) => {
  try {
    let visitorId = req.signedCookies?.visitorId;

    const novoVisitante = !visitorId;

    if (!visitorId) {
      visitorId = randomUUID();
    }

    const pagina = String(req.body?.page || '/').slice(0, 255);

    let localizacao = null;

    if (process.env.GEOLOCATION_ENABLED === 'true') {
      localizacao = await localizarIP(req.ip);
    }

    // Registrar ou atualizar visitante
    await pool.query(
      `INSERT INTO visitors (
        id,
        city,
        region,
        country
      )
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (id)
      DO UPDATE SET
        last_visit = NOW(),
        city = COALESCE(visitors.city, EXCLUDED.city),
        region = COALESCE(visitors.region, EXCLUDED.region),
        country = COALESCE(visitors.country, EXCLUDED.country)`,
      [
        visitorId,
        localizacao?.city || null,
        localizacao?.region || null,
        localizacao?.country || null
      ]
    );

    // Registrar visualização
    await pool.query(
      `INSERT INTO visits (
        visitor_id,
        page,
        city,
        region,
        country
      )
      VALUES ($1, $2, $3, $4, $5)`,
      [
        visitorId,
        pagina,
        localizacao?.city || null,
        localizacao?.region || null,
        localizacao?.country || null
      ]
    );

    // Criar cookie caso seja primeiro acesso
    if (novoVisitante) {
      res.cookie('visitorId', visitorId, {
        httpOnly: true,
        signed: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60 * 1000,
        path: '/'
      });
    }

    res.json({
      success: true,
      newVisitor: novoVisitante
    });

  } catch (error) {
    console.error('Erro ao registrar acesso:', error);

    res.status(500).json({
      success: false,
      message: 'Erro ao registrar acesso.'
    });
  }
});

// Consultar estatísticas públicas
router.get('/stats', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM visitors) AS total_visitors,

        (SELECT COUNT(*) FROM visits) AS total_views,

        (
          SELECT COUNT(*)
          FROM visits
          WHERE visited_at >= CURRENT_DATE
            AND visited_at < CURRENT_DATE + INTERVAL '1 day'
        ) AS views_today
    `);

    res.json({
      totalVisitors: Number(result.rows[0].total_visitors),
      totalViews: Number(result.rows[0].total_views),
      viewsToday: Number(result.rows[0].views_today)
    });

  } catch (error) {
    console.error('Erro nas estatísticas:', error);

    res.status(500).json({
      message: 'Erro ao consultar estatísticas.'
    });
  }
});

export default router;