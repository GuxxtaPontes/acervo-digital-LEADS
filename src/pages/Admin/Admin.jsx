
import { useEffect, useState } from 'react';
import './Admin.css';


// Usa o proxy do Vite quando VITE_API_URL não estiver configurada.
const API = (
  import.meta.env.VITE_API_URL ||
  'https://acervo-digital-leads-api.onrender.com'
).replace(/\/+$/, '');

function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [visits, setVisits] = useState([]);
  const [stats, setStats] = useState(null);
const [backupHistory, setBackupHistory] = useState([]);

const [backupDriveLoading, setBackupDriveLoading] = useState(false);
const [backupDriveResult, setBackupDriveResult] = useState(null);

const [error, setError] = useState('');

  // Formatar data e horário.
  function formatarData(data) {
    if (!data) {
      return 'Não verificada';
    }

    const dataConvertida = new Date(data);

    if (Number.isNaN(dataConvertida.getTime())) {
      return 'Data inválida';
    }

    return dataConvertida.toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
    });
  }

  // Formatar tamanho do backup.
  function formatarTamanho(bytes) {
    const tamanho = Number(bytes) || 0;

    if (tamanho >= 1024 * 1024) {
      return `${(tamanho / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(tamanho / 1024).toFixed(2)} KB`;
  }

  // Identificar resultado da criação do backup.
  function renderizarStatus(status) {
    if (status === 'sucesso') {
      return (
        <span className="backup-status backup-success">
          Sucesso
        </span>
      );
    }

    return (
      <span className="backup-status backup-failure">
        Falha
      </span>
    );
  }

  // Identificar integridade na criação.
  function renderizarIntegridade(integridade) {
    if (integridade === 'ok') {
      return (
        <span className="backup-status backup-success">
          Aprovada
        </span>
      );
    }

    if (integridade === 'falha') {
      return (
        <span className="backup-status backup-failure">
          Reprovada
        </span>
      );
    }

    return (
      <span className="backup-status backup-unverified">
        Não verificada
      </span>
    );
  }

  // Identificar resultado da última verificação.
  function renderizarUltimaVerificacao(verificacao) {
    if (!verificacao) {
      return (
        <span className="backup-status backup-unverified">
          Não verificada
        </span>
      );
    }

    if (verificacao.resultado === 'ok') {
      return (
        <span className="backup-status backup-success">
          Íntegro
        </span>
      );
    }

    if (verificacao.resultado === 'falha') {
      return (
        <span className="backup-status backup-failure">
          Falha
        </span>
      );
    }

    return (
      <span className="backup-status backup-unverified">
        Não verificada
      </span>
    );
  }

  // Verificar sessão existente.
  useEffect(() => {
    async function verificarSessao() {
      try {
        const response = await fetch(`${API}/api/auth/me`, {
          credentials: 'include',
          cache: 'no-store',
        });

        setAuthenticated(response.ok);

      } catch {
        setAuthenticated(false);

      } finally {
        setChecking(false);
      }
    }

    verificarSessao();
  }, []);

  // Login administrativo.
  async function login(e) {
    e.preventDefault();

    setError('');
    setLoggingIn(true);

    try {
      const response = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Erro no login.'
        );
      }

      setPassword('');
      setAuthenticated(true);

    } catch (error) {
      setError(
        error.message || 'Não foi possível realizar o login.'
      );

    } finally {
      setLoggingIn(false);
    }
  }

  // Carregar estatísticas, histórico e backups.
  useEffect(() => {
    if (!authenticated) return;

    let active = true;

    async function carregarDados() {
      setLoading(true);
      setError('');

      try {
        const [
          visitsResponse,
          statsResponse,
          backupsResponse,
        ] = await Promise.all([
          fetch(`${API}/api/admin/visits`, {
            credentials: 'include',
            cache: 'no-store',
          }),

          fetch(`${API}/api/stats`, {
            credentials: 'include',
            cache: 'no-store',
          }),

          fetch(`${API}/api/admin/backups`, {
            credentials: 'include',
            cache: 'no-store',
          }),
        ]);

        // Verificar sessão expirada.
        const respostas = [
          visitsResponse,
          statsResponse,
          backupsResponse,
        ];

        const sessaoExpirada = respostas.some(
          response =>
            response.status === 401 ||
            response.status === 403
        );

        if (sessaoExpirada) {
          if (active) {
            setAuthenticated(false);
            setVisits([]);
            setStats(null);
            setBackupHistory([]);
          }

          return;
        }

        // Verificar erros nas requisições.
        if (
          !visitsResponse.ok ||
          !statsResponse.ok ||
          !backupsResponse.ok
        ) {
          throw new Error(
            'Não foi possível carregar os dados do painel.'
          );
        }

        // Converter respostas.
        const visitsData = await visitsResponse.json();
        const statsData = await statsResponse.json();
        const backupsData = await backupsResponse.json();

        if (active) {
          setVisits(
            Array.isArray(visitsData)
              ? visitsData
              : []
          );

          setStats(statsData);

          setBackupHistory(
            Array.isArray(backupsData.history)
              ? backupsData.history
              : []
          );
        }

      } catch (error) {
        if (active) {
          setError(
            error.message || 'Erro ao carregar o painel.'
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    carregarDados();

    return () => {
      active = false;
    };
  }, [authenticated]);

  // Criar e enviar backup do Turso ao Google Drive.
async function executarBackupDrive() {
  setBackupDriveLoading(true);
  setBackupDriveResult(null);

  try {
    const response = await fetch(
      `${API}/api/backup/google/backup`,
      {
        method: 'POST',
        credentials: 'include',
      }
    );

    const data = await response.json();

    if (!response.ok || !data.sucesso) {
      throw new Error(
        data.mensagem || 'Não foi possível realizar o backup.'
      );
    }

    setBackupDriveResult({
  sucesso: true,
  mensagem: data.mensagem || 'Backup concluído com sucesso.',
  arquivo:
    data.googleDrive?.arquivo ||
    data.arquivo ||
    'Arquivo enviado ao Google Drive.',
  registros: data.registros,
});

  } catch (error) {
    setBackupDriveResult({
      sucesso: false,
      mensagem: error.message || 'Erro ao enviar backup.',
    });

  } finally {
    setBackupDriveLoading(false);
  }
}
  
  // Encerrar sessão.
  async function logout() {
    try {
      await fetch(`${API}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });

    } finally {
      setAuthenticated(false);
      setStats(null);
      setVisits([]);
      setBackupHistory([]);
      setError('');
      setEmail('');
      setPassword('');
    }
  }

  if (checking) {
    return <p>Verificando acesso...</p>;
  }

  // Tela de login.
  if (!authenticated) {
    return (
      <div className="admin-login">
        <form onSubmit={login}>
          <h1>Área administrativa</h1>

          <p>
            Entre para consultar as estatísticas.
          </p>

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="admin-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={loggingIn}>
            {loggingIn ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    );
  }

  // Identificar último backup.
  const ultimoBackup = backupHistory[0] || null;

  const ultimaVerificacao =
    ultimoBackup?.ultimaVerificacao || null;

  // Painel administrativo.
  return (
    <main className="admin-panel">

      <header className="admin-header">
        <div>
          <h1>Acervo Digital</h1>
          <p>Painel de controle de acessos</p>
        </div>

        <button onClick={logout}>
          Sair
        </button>
      </header>

      {error && (
        <p className="admin-error">
          {error}
        </p>
      )}

      {/* ESTATÍSTICAS */}

      {stats && (
        <section className="admin-stats">

          <article>
            <h3>Visitantes únicos históricos</h3>
            <strong>
              {stats.lifetimeUniqueVisitors}
            </strong>
          </article>

          <article>
            <h3>Visualizações totais</h3>
            <strong>
              {stats.totalPageViews}
            </strong>
          </article>

          <article>
            <h3>Acessos hoje</h3>
            <strong>
              {stats.viewsToday}
            </strong>
          </article>

          <article>
            <h3>Cidades registradas</h3>
            <strong>
              {stats.totalCities}
            </strong>
          </article>

          <article>
            <h3>Visitantes nos últimos 30 dias</h3>
            <strong>
              {stats.uniqueVisitorsLast30Days}
            </strong>
          </article>

          <article>
            <h3>Visualizações nos últimos 30 dias</h3>
            <strong>
              {stats.pageViewsLast30Days}
            </strong>
          </article>

        </section>
      )}

      {/* MONITORAMENTO DE BACKUPS */}

      <section className="admin-history admin-backups">

  <h2>Monitoramento de backups</h2>

  <div className="backup-drive-actions">
    <button
      type="button"
      onClick={executarBackupDrive}
      disabled={backupDriveLoading}
    >
      {backupDriveLoading
        ? 'Enviando backup...'
        : 'Criar backup no Google Drive'}
    </button>
  </div>

  {backupDriveResult && (
    <div
      className={
        backupDriveResult.sucesso
          ? 'backup-drive-success'
          : 'backup-drive-error'
      }
    >
      <p>{backupDriveResult.mensagem}</p>

      {backupDriveResult.arquivo && (
        <p>
          Arquivo: {backupDriveResult.arquivo}
        </p>
      )}

      {backupDriveResult.registros !== undefined && (
        <p>
          Registros exportados: {backupDriveResult.registros}
        </p>
      )}
    </div>
  )}

        {ultimoBackup ? (
          <>
            <section className="admin-stats">

              <article>
                <h3>Último backup</h3>

                <strong>
                  {formatarData(ultimoBackup.data)}
                </strong>
              </article>

              <article>
                <h3>Resultado da criação</h3>

                <strong>
                  {renderizarStatus(ultimoBackup.status)}
                </strong>
              </article>

              <article>
                <h3>Integridade na criação</h3>

                <strong>
                  {renderizarIntegridade(
                    ultimoBackup.integridade
                  )}
                </strong>
              </article>

              <article>
                <h3>Última verificação posterior</h3>

                <strong>
                  {renderizarUltimaVerificacao(
                    ultimaVerificacao
                  )}
                </strong>
              </article>

              <article>
                <h3>Data da última verificação</h3>

                <strong>
                  {formatarData(
                    ultimaVerificacao?.dataVerificacao
                  )}
                </strong>
              </article>

              <article>
                <h3>Tamanho do último backup</h3>

                <strong>
                  {formatarTamanho(
                    ultimoBackup.tamanhoBytes
                  )}
                </strong>
              </article>

              <article>
                <h3>Duração da criação</h3>

                <strong>
                  {Number(ultimoBackup.duracaoMs) || 0} ms
                </strong>
              </article>

            </section>

            <h3>Histórico de execuções e verificações</h3>

            <div className="admin-table-wrapper">

              <table>
                <thead>
                  <tr>
                    <th>Data da criação</th>
                    <th>Arquivo</th>
                    <th>Resultado</th>
                    <th>Integridade na criação</th>
                    <th>Última verificação</th>
                    <th>Data da verificação</th>
                    <th>Tamanho</th>
                    <th>Duração</th>
                    <th>Erro</th>
                  </tr>
                </thead>

                <tbody>
                  {backupHistory.map((backup, index) => {
                    const verificacao =
                      backup.ultimaVerificacao;

                    return (
                      <tr
                        key={`${backup.arquivo}-${index}`}
                      >
                        <td>
                          {formatarData(backup.data)}
                        </td>

                        <td>
                          {backup.arquivo}
                        </td>

                        <td>
                          {renderizarStatus(backup.status)}
                        </td>

                        <td>
                          {renderizarIntegridade(
                            backup.integridade
                          )}
                        </td>

                        <td>
                          {renderizarUltimaVerificacao(
                            verificacao
                          )}
                        </td>

                        <td>
                          {formatarData(
                            verificacao?.dataVerificacao
                          )}
                        </td>

                        <td>
                          {formatarTamanho(
                            verificacao
                              ? verificacao.tamanhoBytes
                              : backup.tamanhoBytes
                          )}
                        </td>

                        <td>
                          {Number(backup.duracaoMs) || 0} ms
                        </td>

                        <td>
                          {verificacao?.erro ||
                            backup.erro ||
                            'Nenhum'}
                        </td>
                      </tr>
                    );
                  })}

                  {backupHistory.length === 0 && (
                    <tr>
                      <td colSpan="9">
                        Nenhum backup registrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

            </div>
          </>
        ) : (
          <p>
            Nenhum backup registrado ainda.
          </p>
        )}

      </section>

      {/* HISTÓRICO DE ACESSOS */}

      <section className="admin-history">

        <h2>Histórico de acessos</h2>

        {loading && (
          <p>Carregando histórico...</p>
        )}

        <div className="admin-table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Data e horário</th>
                <th>Cidade</th>
                <th>Estado</th>
                <th>País</th>
                <th>Página</th>
              </tr>
            </thead>

            <tbody>
              {visits.map(visit => (
                <tr key={visit.id}>
                  <td>
                    {formatarData(visit.visited_at)}
                  </td>

                  <td>
                    {visit.city || 'Não identificado'}
                  </td>

                  <td>
                    {visit.region || 'Não identificado'}
                  </td>

                  <td>
                    {visit.country || 'Não identificado'}
                  </td>

                  <td>
                    {visit.page}
                  </td>
                </tr>
              ))}

              {!loading && visits.length === 0 && (
                <tr>
                  <td colSpan="5">
                    Nenhum acesso registrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>

      </section>

    </main>
  );
}

export default Admin;