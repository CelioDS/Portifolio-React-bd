import { memo, useState } from "react";
import { BsGithub, BsArrowUpRight, BsHeart, BsHeartFill, BsLock } from "react-icons/bs";
import style from "./ProjetoCard.module.css";

const textoCurtidas = (curtidas, curtiu) => {
  if (!curtiu) return String(curtidas);
  const outros = curtidas - 1;
  return outros <= 0 ? "Você" : `Você + ${outros}`;
};

const listarTecnologias = (tecnologias) =>
  String(tecnologias || "")
    .replace(/\.$/, "")
    .split(/,| e /)
    .map((t) => t.trim())
    .filter(Boolean);

// Iniciais ignorando "de", "e", "da"... (ex.: "Plataforma de Forecast" -> "PF")
const iniciais = (nome = "") =>
  nome
    .split(" ")
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

function ProjetoCard({ projeto, curtiu, onCurtir }) {
  const [imgErro, setImgErro] = useState(false);
  const { id, nome, descricao, tecnologias, imagem, site, repositorio, curtidas, categoria, destaque } =
    projeto;
  const profissional = projeto.tipo === "profissional";
  const listaTec = listarTecnologias(tecnologias);
  const temSite = Boolean(site?.trim());
  const temRepo = Boolean(repositorio?.trim());

  return (
    <article className={style.card}>
      <div className={style.capa}>
        {imagem?.trim() && !imgErro ? (
          <img
            src={imagem}
            alt={`Interface do projeto ${nome}`}
            loading="lazy"
            onError={() => setImgErro(true)}
          />
        ) : (
          <div className={style.capaVazia} aria-hidden="true">
            <span>{iniciais(nome)}</span>
          </div>
        )}
        {destaque && <span className={style.destaque}>Destaque</span>}
      </div>

      <div className={style.corpo}>
        <span className={style.categoria}>{categoria}</span>
        <h2>{nome}</h2>
        <p className={style.descricao}>{descricao}</p>

        <ul className={style.tags} aria-label="Tecnologias utilizadas">
          {listaTec.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
      </div>

      <footer className={style.rodape}>
        <div className={style.links}>
          {profissional ? (
            <span className={style.interno}>
              <BsLock /> Projeto interno
            </span>
          ) : (
            <>
              {temSite && (
                <a href={site} target="_blank" rel="noopener noreferrer" className={style.linkPrincipal}>
                  Ver online <BsArrowUpRight />
                </a>
              )}
              {temRepo && (
                <a
                  href={repositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={style.linkIcone}
                  aria-label={`Código de ${nome} no GitHub`}
                  title="Código no GitHub"
                >
                  <BsGithub />
                </a>
              )}
            </>
          )}
        </div>

        <button
          type="button"
          className={`${style.btnCurtir} ${curtiu ? style.ativo : ""}`}
          aria-pressed={curtiu}
          aria-label={curtiu ? "Descurtir projeto" : "Curtir projeto"}
          onClick={() => onCurtir(id)}
        >
          {curtiu ? <BsHeartFill /> : <BsHeart />}
          <span aria-live="polite">{textoCurtidas(Number(curtidas) || 0, curtiu)}</span>
        </button>
      </footer>
    </article>
  );
}

export default memo(ProjetoCard);
