
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

import db from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Intervalo entre backups: 24 horas.
const BACKUP_INTERVAL = 24 * 60 * 60 * 1000;

// Diretório de armazenamento.
const BACKUP_DIR = path.join(__dirname, 'backups');

// Arquivo de histórico dos backups.
const HISTORY_FILE = path.join(
  BACKUP_DIR,
  'backup-historico.json'
);

// Arquivo separado para verificações posteriores.
const VERIFICATION_FILE = path.join(
  BACKUP_DIR,
  'backup-verificacoes.json'
);

// Limites dos históricos.
const MAX_HISTORY = 100;
const MAX_VERIFICATIONS = 1000;

let backupPromise = null;
let verificationPromise = null;
let intervaloBackup = null;
let encerrandoBackup = false;

// Criar diretório de backups.
fs.mkdirSync(BACKUP_DIR, {
  recursive: true,
});

// Gerar nome único para cada backup.
function gerarNomeBackup() {
  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-');

  return path.join(
    BACKUP_DIR,
    `acervo-backup-${timestamp}.sqlite`
  );
}

// Verificar a integridade de um arquivo de backup.
function verificarIntegridadeBackup(backupPath) {
  let backupDb = null;

  try {
    if (!fs.existsSync(backupPath)) {
      throw new Error('Arquivo de backup não encontrado.');
    }

    const tamanho = fs.statSync(backupPath).size;

    if (tamanho === 0) {
      throw new Error('Arquivo de backup está vazio.');
    }

    // Abrir em modo somente leitura.
    backupDb = new Database(backupPath, {
      readonly: true,
      fileMustExist: true,
    });

    const resultado = backupDb.pragma('integrity_check');

    const integridadeOk =
      resultado.length === 1 &&
      resultado[0].integrity_check === 'ok';

    if (!integridadeOk) {
      throw new Error(
        `Falha na integridade: ${JSON.stringify(resultado)}`
      );
    }

    return {
      valido: true,
      resultado: 'ok',
      erro: null,
    };

  } catch (error) {
    return {
      valido: false,
      resultado: 'falha',
      erro: error.message,
    };

  } finally {
    if (backupDb) {
      backupDb.close();
    }
  }
}

// Ler histórico de backups.
function lerHistorico() {
  try {
    if (!fs.existsSync(HISTORY_FILE)) {
      return [];
    }

    const conteudo = fs.readFileSync(
      HISTORY_FILE,
      'utf8'
    );

    const historico = JSON.parse(conteudo);

    return Array.isArray(historico)
      ? historico
      : [];

  } catch (error) {
    console.error(
      'Erro ao ler histórico de backups:',
      error
    );

    return [];
  }
}

// Registrar execução de backup.
function registrarHistorico(registro) {
  try {
    const historico = lerHistorico();

    historico.unshift(registro);

    const historicoLimitado = historico.slice(
      0,
      MAX_HISTORY
    );

    const arquivoTemporario = `${HISTORY_FILE}.tmp`;

    fs.writeFileSync(
      arquivoTemporario,
      JSON.stringify(historicoLimitado, null, 2),
      'utf8'
    );

    fs.renameSync(
      arquivoTemporario,
      HISTORY_FILE
    );

  } catch (error) {
    console.error(
      'Erro ao registrar histórico de backups:',
      error
    );
  }
}

// Ler histórico de verificações posteriores.
function lerVerificacoes() {
  try {
    if (!fs.existsSync(VERIFICATION_FILE)) {
      return [];
    }

    const conteudo = fs.readFileSync(
      VERIFICATION_FILE,
      'utf8'
    );

    const verificacoes = JSON.parse(conteudo);

    return Array.isArray(verificacoes)
      ? verificacoes
      : [];

  } catch (error) {
    console.error(
      'Erro ao ler histórico de verificações:',
      error
    );

    return [];
  }
}

// Registrar ou atualizar uma verificação.
function registrarVerificacao(registro) {
  const verificacoes = lerVerificacoes();

  const indice = verificacoes.findIndex(
    item => item.arquivo === registro.arquivo
  );

  if (indice >= 0) {
    verificacoes[indice] = registro;
  } else {
    verificacoes.unshift(registro);
  }

  const verificacoesLimitadas = verificacoes.slice(
    0,
    MAX_VERIFICATIONS
  );

  const arquivoTemporario = `${VERIFICATION_FILE}.tmp`;

  fs.writeFileSync(
    arquivoTemporario,
    JSON.stringify(verificacoesLimitadas, null, 2),
    'utf8'
  );

  fs.renameSync(
    arquivoTemporario,
    VERIFICATION_FILE
  );
}

// Verificar todos os backups antigos.
export function verificarBackupsExistentes() {
  if (verificationPromise) {
    console.log(
      'Já existe uma verificação de backups em andamento.'
    );

    return verificationPromise;
  }

  verificationPromise = (async () => {
    let verificados = 0;
    let aprovados = 0;
    let falhas = 0;

    try {
      console.log(
        '\nIniciando verificação dos backups existentes...'
      );

      const arquivos = fs.readdirSync(
        BACKUP_DIR,
        { withFileTypes: true }
      );

      const backups = arquivos.filter(arquivo =>
        arquivo.isFile() &&
        arquivo.name.startsWith('acervo-backup-') &&
        arquivo.name.endsWith('.sqlite')
      );

      for (const arquivo of backups) {
        const backupPath = path.join(
          BACKUP_DIR,
          arquivo.name
        );

        const verificacao = verificarIntegridadeBackup(
          backupPath
        );

        const registro = {
          arquivo: arquivo.name,
          dataVerificacao: new Date().toISOString(),
          resultado: verificacao.resultado,
          tamanhoBytes: fs.existsSync(backupPath)
            ? fs.statSync(backupPath).size
            : 0,
          erro: verificacao.erro,
        };

        try {
          registrarVerificacao(registro);
        } catch (error) {
          console.error(
            `Erro ao registrar verificação de ${arquivo.name}:`,
            error
          );

          continue;
        }

        verificados++;

        if (verificacao.valido) {
          aprovados++;

          console.log(
            `Backup íntegro: ${arquivo.name}`
          );
        } else {
          falhas++;

          console.error(
            `Falha no backup ${arquivo.name}:`,
            verificacao.erro
          );
        }
      }

      console.log('\nVerificação finalizada.');
      console.log('Total verificado:', verificados);
      console.log('Aprovados:', aprovados);
      console.log('Com falha:', falhas);

      return {
        verificados,
        aprovados,
        falhas,
      };

    } catch (error) {
      console.error(
        'Erro durante a verificação dos backups:',
        error
      );

      return {
        verificados,
        aprovados,
        falhas,
        erro: error.message,
      };

    } finally {
      verificationPromise = null;
    }
  })();

  return verificationPromise;
}

// Executar backup do banco de dados.
export function criarBackup() {
  if (backupPromise) {
    console.log('Já existe um backup em andamento.');
    return backupPromise;
  }

  if (encerrandoBackup) {
    console.log(
      'Sistema de backup está sendo encerrado.'
    );

    return Promise.resolve(false);
  }

  const backupPath = gerarNomeBackup();
  const inicio = Date.now();

  backupPromise = (async () => {
    try {
      await db.backup(backupPath);

      const tamanhoBytes = fs.statSync(
        backupPath
      ).size;

      const duracaoMs = Date.now() - inicio;

      const verificacao = verificarIntegridadeBackup(
        backupPath
      );

      if (!verificacao.valido) {
        throw new Error(
          verificacao.erro ||
          'Backup com integridade inválida.'
        );
      }

      registrarVerificacao({
        arquivo: path.basename(backupPath),
        dataVerificacao: new Date().toISOString(),
        resultado: verificacao.resultado,
        tamanhoBytes,
        erro: null,
      });

      registrarHistorico({
        data: new Date().toISOString(),
        status: 'sucesso',
        arquivo: path.basename(backupPath),
        tamanhoBytes,
        duracaoMs,
        integridade: verificacao.resultado,
        erro: null,
      });

      console.log('\nBackup realizado com sucesso!');
      console.log('Banco original:', db.name);
      console.log('Backup salvo em:', backupPath);
      console.log('Tamanho:', tamanhoBytes, 'bytes');
      console.log('Duração:', duracaoMs, 'ms');
      console.log('Integridade: OK');

      return true;

    } catch (error) {
      const duracaoMs = Date.now() - inicio;

      console.error(
        '\nErro ao realizar backup:',
        error
      );

      // Preservar o arquivo para permitir análise posterior.
      // Não remover automaticamente arquivos que falharam.

      registrarHistorico({
        data: new Date().toISOString(),
        status: 'falha',
        arquivo: path.basename(backupPath),
        tamanhoBytes: fs.existsSync(backupPath)
          ? fs.statSync(backupPath).size
          : 0,
        duracaoMs,
        integridade: 'falha',
        erro: error.message,
      });

      return false;

    } finally {
      backupPromise = null;
    }
  })();

  return backupPromise;
}

// Iniciar backup automático.
export function iniciarBackupAutomatico() {
  if (intervaloBackup) {
    console.log(
      'Backup automático já está ativo.'
    );

    return;
  }

  encerrandoBackup = false;

  console.log(
    '\nSistema de backup automático iniciado.'
  );

  // Verificar os backups anteriores.
  verificarBackupsExistentes();

  // Criar o primeiro backup.
  criarBackup();

  // Próximos backups a cada 24 horas.
  intervaloBackup = setInterval(() => {
    criarBackup();
  }, BACKUP_INTERVAL);
}

// Parar agendamento e aguardar operações atuais.
export async function pararBackupAutomatico() {
  encerrandoBackup = true;

  if (intervaloBackup) {
    clearInterval(intervaloBackup);
    intervaloBackup = null;

    console.log(
      'Agendamento de backup interrompido.'
    );
  }

  if (backupPromise) {
    console.log(
      'Aguardando a conclusão do backup atual.'
    );

    await backupPromise;
  }

  if (verificationPromise) {
    console.log(
      'Aguardando a conclusão das verificações.'
    );

    await verificationPromise;
  }

  console.log(
    'Sistema de backup finalizado.'
  );
}