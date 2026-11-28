import "./comissao.css";

function Comissao() {
  return (
    <div className="comissao-container">
      <h1 className="comissao-titulo">
        Comissão Organizadora
      </h1>

      <section className="comissao-bloco">
  <h2>Comissão de Pesquisa</h2>

  <ul className="comissao-lista">
    <li>
      <span>Prof.ª Ana Cecília Guedes</span>

      <a
        href="https://lattes.cnpq.br/1234567890123456"
        target="_blank"
        rel="noopener noreferrer"
      >
        Currículo Lattes
      </a>
    </li>

    <li>
      <span>Prof. X </span>

      <a
        href="https://lattes.cnpq.br/9876543210987654"
        target="_blank"
        rel="noopener noreferrer"
      >
        Currículo Lattes
      </a>
    </li>
  </ul>
</section>

      <section className="comissao-bloco">
  <h2>Comissão de Programação</h2>

  <ul className="comissao-lista">
    <li>
      <span>Gustavo Gabriel Pontes</span>

      <a
        href="https://lattes.cnpq.br/1234567890123456"
        target="_blank"
        rel="noopener noreferrer"
      >
        Currículo Lattes
      </a>
    </li>

    <li>
      <span>Henry Rodrigues D'Andrea</span>

      <a
        href="https://lattes.cnpq.br/9876543210987654"
        target="_blank"
        rel="noopener noreferrer"
      >
        Currículo Lattes
      </a>
    </li>

    <li>
      <span>Manuela Maia Cardoso</span>

      <a
        href="https://lattes.cnpq.br/9876543210987654"
        target="_blank"
        rel="noopener noreferrer"
      >
        Currículo Lattes
      </a>
    </li>
  </ul>
</section>
    </div>
  )
}

export default Comissao