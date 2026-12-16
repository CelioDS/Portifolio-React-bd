import { memo } from "react";
import {
  BsGithub,
  BsBoxArrowUpRight,
  BsHandThumbsUp,
  BsHandThumbsUpFill,
  BsBriefcase,
  BsStarFill,
} from "react-icons/bs";
import style from "./ProjetoCard.module.css";

const textoCurtidas = (curtidas, curtiu) => {
  if (!curtiu) return `${curtidas} ${curtidas === 1 ? "curtida" : "curtidas"}`;
  const outros = curtidas - 1;
  if (outros <= 0) return "Você curtiu";
  return `Você e mais ${outros} ${outros === 1 ? "pessoa" : "pessoas"}`;
};

const listarTecnologias = (tecnologias) =>
  String(tecnologias || "")
    .replace(/\.$/, "")
    .split(/,| e /)
    .map((t) => t.trim())
    .filter(Boolean);

function ProjetoCard({ projeto, curtiu, onCurtir }) {
  const { id, nome, descricao, tecnologias, imagem, site, repositorio, curtidas, categoria, destaque } =
    projeto;
  const profissional = projeto.tipo === "profissional";
  const listaTec = listarTecnologias(tecnologias);
  const temSite = Boolean(site?.trim());
  const temRepo = Boolean(repositorio?.trim());

  return (
    <article className={`${style.card} ${profissional ? style.profissional : ""}`}>
      <div className={style.capa}>
        {imagem?.trim() ? (
          <img src={imagem} alt={`Interface do projeto ${nome}`} loading="lazy" />
        ) : (
          <div className={style.capaVazia} aria-hidden="true">
            <BsBriefcase />
            <span>{listaTec.slice(0, 3).join(" · ")}</span>
          </div>
        )}

        <div className={style.selos}>
          <span className={style.categoria}>{categoria}</span>
          {destaque && (
            <span className={style.destaque}>
              <BsStarFill /> Destaque
            </span>
          )}
        </div>

        {(temSite || temRepo) && (
          <div className={style.overlay}>
            {temSite && (
              <a href={site} target="_blank" rel="noopener noreferrer" title="Abrir projeto online">
                <BsBoxArrowUpRight /> Ver online
              </a>
            )}
            {temRepo && (
              <a href={repositorio} target="_blank" rel="noopener noreferrer" title="Ver código no GitHub">
                <BsGithub /> Código
              </a>
            )}
          </div>
        )}
      </div>

      <div className={style.corpo}>
        <h2>{nome}</h2>
        <p className={style.descricao}>{descricao}</p>

        <ul className={style.tags} aria-label="Tecnologias utilizadas">
          {listaTec.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>

        {profissional ? (
          <p className={style.interno}>Projeto interno — código e acesso restritos à empresa.</p>
        ) : (
          <div className={style.links}>
            {temSite && (
              <a href={site} target="_blank" rel="noopener noreferrer">
                <BsBoxArrowUpRight /> Ver online
              </a>
            )}
            {temRepo && (
              <a href={repositorio} target="_blank" rel="noopener noreferrer">
                <BsGithub /> Código
              </a>
            )}
          </div>
        )}
      </div>

      <footer className={style.rodape}>
        <button
          type="button"
          className={`${style.btnCurtir} ${curtiu ? style.ativo : ""}`}
          aria-pressed={curtiu}
          aria-label={curtiu ? "Descurtir" : "Curtir"}
          onClick={() => onCurtir(id)}
        >
          {curtiu ? <BsHandThumbsUpFill /> : <BsHandThumbsUp />}
          {curtiu ? "Curtiu" : "Curtir"}
        </button>
        <span className={`${style.contador} ${curtiu ? style.ativoTexto : ""}`} aria-live="polite">
          {textoCurtidas(Number(curtidas) || 0, curtiu)}
        </span>
      </footer>
    </article>
  );
}

export default memo(ProjetoCard);
