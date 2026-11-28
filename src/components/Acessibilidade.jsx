
import { useEffect, useState } from "react";
import "./Acessibilidade.css";

function Acessibilidade() {
  const [altoContraste, setAltoContraste] = useState(() => {
    return localStorage.getItem("altoContrasteAcervo") === "true";
  });

  const [tamanhoFonte, setTamanhoFonte] = useState(() => {
    return Number(localStorage.getItem("tamanhoFonteAcervo")) || 100;
  });

  useEffect(() => {
    document.documentElement.classList.toggle(
      "alto-contraste",
      altoContraste
    );
    localStorage.setItem("altoContrasteAcervo", altoContraste);
  }, [altoContraste]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--escala-fonte",
      tamanhoFonte / 100
    );

    document.documentElement.style.fontSize = `${tamanhoFonte}%`;

    localStorage.setItem("tamanhoFonteAcervo", tamanhoFonte);
  }, [tamanhoFonte]);

  return (
    <div className="acessibilidade">
      <button
        type="button"
        className={`botao-contraste ${altoContraste ? "ativo" : ""}`}
        onClick={() => setAltoContraste((atual) => !atual)}
        aria-label="Ativar ou desativar alto contraste"
        aria-pressed={altoContraste}
        title="Alto contraste"
      >
        <span className="indicador-contraste"></span>
      </button>

      <div className="controle-fonte">
        <button
          type="button"
          className="botao-fonte"
          onClick={() =>
            setTamanhoFonte((atual) => Math.max(90, atual - 10))
          }
          disabled={tamanhoFonte <= 90}
          title="Diminuir fonte"
          aria-label="Diminuir fonte"
        >
          A−
        </button>

        <button
          type="button"
          className="botao-fonte"
          onClick={() => setTamanhoFonte(100)}
          title="Tamanho padrão"
          aria-label="Restaurar fonte"
        >
          A
        </button>

        <button
          type="button"
          className="botao-fonte"
          onClick={() =>
            setTamanhoFonte((atual) => Math.min(130, atual + 10))
          }
          disabled={tamanhoFonte >= 130}
          title="Aumentar fonte"
          aria-label="Aumentar fonte"
        >
          A+
        </button>
      </div>
    </div>
  );
}

export default Acessibilidade;
