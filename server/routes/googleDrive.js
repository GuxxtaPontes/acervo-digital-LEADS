import express from 'express';
import crypto from 'node:crypto';

import { authAdmin } from '../middleware/authAdmin.js';

import {
  gerarUrlAutorizacao,
  concluirAutorizacaoGoogle,
  inicializarTabelaTokens,
  enviarBackupDrive,
} from '../services/googleDrive.js';

import {
  salvarBackupLocal,
} from '../services/tursoBackup.js';

const router = express.Router();

const STATE_COOKIE = 'googleOAuthState';

const STATE_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/backup/google',
  maxAge: 10 * 60 * 1000,
};

/* ========================================
   PROTEGER TODAS AS ROTAS
======================================== */

router.use(authAdmin);

/* ========================================
   INICIAR AUTORIZAÇÃO GOOGLE
======================================== */

router.get('/authorize', (req, res, next) => {
  try {
    const state = crypto.randomBytes(32).toString('hex');

    res.cookie(STATE_COOKIE, state, STATE_COOKIE_OPTIONS);

    const authorizationUrl = gerarUrlAutorizacao(state);

    return res.redirect(authorizationUrl);

  } catch (error) {
    return next(error);
  }
});

/* ========================================
   CALLBACK OAUTH
======================================== */

router.get('/callback', async (req, res) => {
  const { code, state, error } = req.query;

  const stateCookie = req.cookies?.[STATE_COOKIE];

  res.clearCookie(STATE_COOKIE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/backup/google',
  });

  if (error) {
    return res.redirect(
      '/admin?googleDrive=authorization_failed'
    );
  }

  if (
    typeof code !== 'string' ||
    typeof state !== 'string' ||
    typeof stateCookie !== 'string'
  ) {
    return res.status(400).send(
      'Autorização inválida ou incompleta.'
    );
  }

  const stateBuffer = Buffer.from(state);
  const cookieBuffer = Buffer.from(stateCookie);

  if (
    stateBuffer.length !== cookieBuffer.length ||
    !crypto.timingSafeEqual(stateBuffer, cookieBuffer)
  ) {
    return res.status(403).send(
      'Validação de segurança da autorização falhou.'
    );
  }

  try {
    await inicializarTabelaTokens();

    console.log(
      'OAuth: iniciando conclusão da autorização.'
    );

    await concluirAutorizacaoGoogle(code);

    console.log(
      'OAuth: autorização concluída e tokens salvos.'
    );

    return res.redirect(
      '/admin?googleDrive=connected'
    );

  } catch (err) {
    console.error(
      'Erro na autorização do Google Drive:',
      err.message
    );

    return res.redirect(
      '/admin?googleDrive=authorization_failed'
    );
  }
});

/* ========================================
   CRIAR E ENVIAR BACKUP
======================================== */

router.post('/backup', async (req, res) => {
  try {
    const resultadoLocal = await salvarBackupLocal();

    const resultadoDrive = await enviarBackupDrive(
      resultadoLocal.caminho,
      resultadoLocal.arquivo
    );

    return res.status(200).json({
      sucesso: true,
      mensagem: 'Backup salvo localmente e enviado ao Google Drive.',
      arquivo: resultadoLocal.arquivo,
      registros: resultadoLocal.registros,
      googleDrive: {
        id: resultadoDrive.id,
        arquivo: resultadoDrive.arquivo,
      },
    });

  } catch (error) {
    console.error(
      'Erro ao criar ou enviar backup:',
      error.message
    );

    return res.status(500).json({
      sucesso: false,
      mensagem: 'Não foi possível concluir o backup.',
    });
  }
});

export default router;