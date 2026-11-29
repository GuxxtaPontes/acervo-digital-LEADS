import { google } from 'googleapis';
import db from '../db.js';

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/* ========================================
   CONFIGURAÇÕES
======================================== */

const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
];

const BACKUP_FOLDER_NAME = 'Backups Acervo Digital';

const TOKEN_TABLE = 'google_drive_tokens';

/* ========================================
   CRIPTOGRAFIA DOS TOKENS
======================================== */

function obterChaveCriptografia() {
  const chave = process.env.GOOGLE_TOKEN_ENCRYPTION_KEY;

  if (!chave) {
    throw new Error(
      'GOOGLE_TOKEN_ENCRYPTION_KEY não configurada.'
    );
  }

  const buffer = Buffer.from(chave, 'base64');

  if (buffer.length !== 32) {
    throw new Error(
      'A chave de criptografia deve possuir 32 bytes.'
    );
  }

  return buffer;
}

function criptografarTokens(tokens) {
  const chave = obterChaveCriptografia();
  const iv = crypto.randomBytes(12);

  const cipher = crypto.createCipheriv(
    'aes-256-gcm',
    chave,
    iv
  );

  const dados = Buffer.from(
    JSON.stringify(tokens),
    'utf8'
  );

  const criptografado = Buffer.concat([
    cipher.update(dados),
    cipher.final(),
  ]);

  return {
    iv: iv.toString('base64'),
    authTag: cipher.getAuthTag().toString('base64'),
    dados: criptografado.toString('base64'),
  };
}

function descriptografarTokens(registro) {
  const chave = obterChaveCriptografia();

  const decipher = crypto.createDecipheriv(
    'aes-256-gcm',
    chave,
    Buffer.from(registro.iv, 'base64')
  );

  decipher.setAuthTag(
    Buffer.from(registro.auth_tag, 'base64')
  );

  const dados = Buffer.concat([
    decipher.update(
      Buffer.from(registro.encrypted_data, 'base64')
    ),
    decipher.final(),
  ]);

  return JSON.parse(dados.toString('utf8'));
}

/* ========================================
   ESTRUTURA NO TURSO
======================================== */

export async function inicializarTabelaTokens() {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS ${TOKEN_TABLE} (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      encrypted_data TEXT NOT NULL,
      iv TEXT NOT NULL,
      auth_tag TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
}

/* ========================================
   CLIENTE OAUTH
======================================== */

export function criarClienteOAuth() {
  const {
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI,
  } = process.env;

  if (
    !GOOGLE_CLIENT_ID ||
    !GOOGLE_CLIENT_SECRET ||
    !GOOGLE_REDIRECT_URI
  ) {
    throw new Error(
      'Credenciais OAuth do Google não configuradas.'
    );
  }

  return new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI
  );
}

/* ========================================
   URL DE AUTORIZAÇÃO
======================================== */

export function gerarUrlAutorizacao(state) {
  if (!state || typeof state !== 'string') {
    throw new Error('Estado de autorização inválido.');
  }

  const oauth2Client = criarClienteOAuth();

  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: GOOGLE_SCOPES,
    state,
  });
}

/* ========================================
   SALVAR TOKENS NO TURSO
======================================== */

export async function salvarTokensGoogle(tokens) {
  const criptografados = criptografarTokens(tokens);

  await db.execute({
    sql: `
      INSERT INTO ${TOKEN_TABLE} (
        id,
        encrypted_data,
        iv,
        auth_tag,
        updated_at
      )
      VALUES (1, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        encrypted_data = excluded.encrypted_data,
        iv = excluded.iv,
        auth_tag = excluded.auth_tag,
        updated_at = excluded.updated_at
    `,
    args: [
      criptografados.dados,
      criptografados.iv,
      criptografados.authTag,
      new Date().toISOString(),
    ],
  });
}

/* ========================================
   RECUPERAR TOKENS DO TURSO
======================================== */

async function carregarTokensGoogle() {
  const resultado = await db.execute({
    sql: `
      SELECT encrypted_data, iv, auth_tag
      FROM ${TOKEN_TABLE}
      WHERE id = 1
      LIMIT 1
    `,
  });

  if (resultado.rows.length === 0) {
    return null;
  }

  return descriptografarTokens(resultado.rows[0]);
}

/* ========================================
   CONCLUIR AUTORIZAÇÃO OAUTH
======================================== */

export async function concluirAutorizacaoGoogle(codigo) {
  if (!codigo || typeof codigo !== 'string') {
    throw new Error('Código OAuth inválido.');
  }

  const oauth2Client = criarClienteOAuth();

  const { tokens } = await oauth2Client.getToken(codigo);

  const tokensExistentes = await carregarTokensGoogle();

  const tokensCompletos = {
    ...tokensExistentes,
    ...tokens,
  };

  if (!tokensCompletos.refresh_token) {
    throw new Error(
      'O Google não forneceu um refresh token. ' +
      'Será necessário refazer a autorização.'
    );
  }

  await salvarTokensGoogle(tokensCompletos);

  return true;
}

/* ========================================
   CLIENTE GOOGLE DRIVE AUTORIZADO
======================================== */

export async function obterDriveAutorizado() {
  const tokens = await carregarTokensGoogle();

  if (!tokens) {
    throw new Error(
      'Google Drive ainda não foi autorizado.'
    );
  }

  const oauth2Client = criarClienteOAuth();

  oauth2Client.setCredentials(tokens);

  oauth2Client.on('tokens', async novosTokens => {
    try {
      const atualizados = {
        ...tokens,
        ...novosTokens,
      };

      await salvarTokensGoogle(atualizados);
    } catch (error) {
      console.error(
        'Falha ao atualizar tokens do Google:',
        error.message
      );
    }
  });

  return google.drive({
    version: 'v3',
    auth: oauth2Client,
  });
}

/* ========================================
   LOCALIZAR OU CRIAR PASTA DE BACKUPS
======================================== */

export async function obterPastaBackups() {
  const drive = await obterDriveAutorizado();

  const resultado = await drive.files.list({
    q: [
      `name = '${BACKUP_FOLDER_NAME}'`,
      "mimeType = 'application/vnd.google-apps.folder'",
      'trashed = false',
    ].join(' and '),
    spaces: 'drive',
    pageSize: 100,
    fields: 'files(id, name)',
  });

  if (resultado.data.files?.length > 0) {
    return resultado.data.files[0].id;
  }

  const pasta = await drive.files.create({
    requestBody: {
      name: BACKUP_FOLDER_NAME,
      mimeType: 'application/vnd.google-apps.folder',
    },
    fields: 'id, name',
  });

  if (!pasta.data.id) {
    throw new Error(
      'Não foi possível criar a pasta no Google Drive.'
    );
  }

  return pasta.data.id;
}

/* ========================================
   ENVIAR BACKUP PARA O GOOGLE DRIVE
======================================== */

export async function enviarBackupDrive(
  caminhoArquivo,
  nomeArquivo
) {
  if (!caminhoArquivo || !nomeArquivo) {
    throw new Error(
      'Caminho e nome do arquivo são obrigatórios.'
    );
  }

  const caminhoAbsoluto = path.resolve(caminhoArquivo);

  if (!fs.existsSync(caminhoAbsoluto)) {
    throw new Error(
      'Arquivo de backup não encontrado.'
    );
  }

  const drive = await obterDriveAutorizado();

  const pastaId = await obterPastaBackups();

  const resultado = await drive.files.create({
    requestBody: {
      name: path.basename(nomeArquivo),
      parents: [pastaId],
    },
    media: {
      mimeType: 'application/json',
      body: fs.createReadStream(caminhoAbsoluto),
    },
    fields: 'id, name, webViewLink',
  });

  if (!resultado.data.id) {
    throw new Error(
      'O Google Drive não confirmou o envio do backup.'
    );
  }

  console.log(
    'Backup enviado ao Google Drive:',
    resultado.data.name
  );

  return {
    sucesso: true,
    id: resultado.data.id,
    arquivo: resultado.data.name,
    link: resultado.data.webViewLink || null,
  };
}