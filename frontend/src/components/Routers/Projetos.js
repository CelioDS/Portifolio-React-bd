import { useEffect, useMemo, useState } from "react";
import { BsSearch } from "react-icons/bs";
import Container from "../Item-Layout/Container";
import RenameTitle from "../Tools/RenameTitle";
import ProjetoCard from "../Item-Layout/ProjetoCard";
import projetosJSON from "../Tools/DataBase.json";
import style from "./Projetos.module.css";

const CHAVE_LIKES = "curtidasPortfolio";

// Classifica o projeto a partir do JSON (sem precisar de campo extra)
const categoriaDe = ({ tipo, tecnologias = "" }) => {
  const t = tecnologias.toLowerCase();
  if (tipo === "profissional") return "Profissional";
  if (t.includes("react") && t.includes("node")) return "Full Stack";
  if (t.includes("php")) return "PHP";
  return "Front-End";
};

const FILTROS = ["Todos", "Profissional", "Full Stack", "PHP", "Front-End"];

const lerLikes = () => {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_LIKES));
    if (Array.isArray(salvo)) return salvo.map(Number);
    const antigo = JSON.parse(localStorage.getItem("arrayId")); // formato antigo
    return Array.isArray(antigo) ? antigo.map(Number) : [];
  } catch {
    return [];
  }
};

const normalizar = (txt) =>
  String(txt || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Projetos() {
  const [likes, setLikes] = useState(lerLikes);
  const [filtro, setFiltro] = useState("Todos");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    localStorage.setItem(CHAVE_LIKES, JSON.stringify(likes));
  }, [likes]);

  const projetos = useMemo(
    () => projetosJSON.map((p) => ({ ...p, categoria: categoriaDe(p) })),
    []
  );

  const contagem = useMemo(
    () =>
      FILTROS.reduce((acc, f) => {
        acc[f] = f === "Todos" ? projetos.length : projetos.filter((p) => p.categoria === f).length;
        return acc;
      }, {}),
    [projetos]
  );

  const visiveis = useMemo(() => {
    const termo = normalizar(busca.trim());
    return projetos
      .filter((p) => filtro === "Todos" || p.categoria === filtro)
      .filter(
        (p) =>
          !termo ||
          normalizar(`${p.nome} ${p.descricao} ${p.tecnologias}`).includes(termo)
      )
      .sort((a, b) => Number(b.destaque) - Number(a.destaque));
  }, [projetos, filtro, busca]);

  const handleCurtir = (id) =>
    setLikes((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  return (
    <Container>
      <RenameTitle initialTitle={"C&Lio - Projetos"} />

      <header className={style.cabecalho}>
        <span className={style.selo}>Portfólio</span>
        <h1>Meus projetos</h1>
        <p>
          Sistemas que desenvolvo no trabalho e projetos pessoais — do front-end ao back-end e dados.
        </p>
      </header>

      <div className={style.barra}>
        <div className={style.filtros} role="tablist" aria-label="Filtrar projetos">
          {FILTROS.filter((f) => contagem[f] > 0).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filtro === f}
              className={filtro === f ? style.filtroAtivo : ""}
              onClick={() => setFiltro(f)}
            >
              {f} <span>{contagem[f]}</span>
            </button>
          ))}
        </div>

        <label className={style.busca}>
          <BsSearch aria-hidden="true" />
          <input
            type="search"
            placeholder="Buscar por nome ou tecnologia..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Buscar projetos"
          />
        </label>
      </div>

      {visiveis.length === 0 ? (
        <p className={style.vazio}>Nenhum projeto encontrado para essa busca.</p>
      ) : (
        <section className={style.grid} aria-live="polite">
          {visiveis.map((projeto) => {
            const curtiu = likes.includes(projeto.id);
            const curtidas = (Number(projeto.curtidas) || 0) + (curtiu ? 1 : 0);
            return (
              <ProjetoCard
                key={projeto.id}
                projeto={{ ...projeto, curtidas }}
                curtiu={curtiu}
                onCurtir={handleCurtir}
              />
            );
          })}
        </section>
      )}
    </Container>
  );
}
