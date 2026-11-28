
/*
 * ========================================
 * GERENCIAMENTO DE BACKUPS
 * ========================================
 *
 * Os backups automáticos locais foram
 * desativados durante a migração para Turso.
 *
 * A recuperação do banco principal deve ser
 * feita pelos recursos de recuperação do Turso.
 *
 * Os arquivos históricos existentes são
 * preservados, sem gerar registros fictícios.
 */

let encerrandoBackup = false;

export function verificarBackupsExistentes() {
  console.log(
    'Verificação automática local desativada. ' +
    'O banco principal utiliza Turso.'
  );

  return Promise.resolve({
    verificados: 0,
    aprovados: 0,
    falhas: 0,
    desativado: true,
  });
}

export function criarBackup() {
  console.log(
    'Backup local não executado: banco conectado ao Turso.'
  );

  return Promise.resolve(false);
}

export function iniciarBackupAutomatico() {
  encerrandoBackup = false;

  console.log(
    'Backup automático local desativado.'
  );
}

export async function pararBackupAutomatico() {
  encerrandoBackup = true;

  console.log(
    'Gerenciamento de backups finalizado.'
  );
}