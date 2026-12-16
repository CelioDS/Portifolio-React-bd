import { useEffect, useState } from "react";
import Container from "../Item-Layout/Container";
import RenameTitle from "../Tools/RenameTitle";
import ProjetoCard from "../Item-Layout/ProjetoCard";
import projetosJSON from "../Tools/DataBase.json";
import style from "./Projetos.module.css";

const CHAVE_LIKES = "curtidasPortfolio";

// Categoria exibida no card (calculada pelas tecnologias)
const categoriaDe = ({ tipo, tecnologias = "" }) => {
  const t = tecnologias.toLowerCase();
  if (tipo === "profissional") return "Profissional";
  if (t.includes("react") && t.includes("node")) return "Full Stack";
  if (t.includes("php")) return "PHP";
  return "Front-End";
};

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

// Destaques primeiro, depois a ordem do JSON
const PROJETOS = projetosJSON
  .map((p) => ({ ...p, categoria: categoriaDe(p) }))
  .sort((a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)));

export default function Projetos() {
  const [likes, setLikes] = useState(lerLikes);

  useEffect(() => {
    localStorage.setItem(CHAVE_LIKES, JSON.stringify(likes));
  }, [likes]);

  const handleCurtir = (id) =>
    setLikes((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  return (
    <Container>
      <RenameTitle initialTitle={"C&Lio - Projetos"} />

      <header className={style.cabecalho}>
        <span className={style.selo}>Portfólio</span>
        <h1>Projetos</h1>
        <p>
          Sistemas que desenvolvo no trabalho e projetos pessoais — do front-end ao back-end e dados.
        </p>
      </header>

      {PROJETOS.length === 0 ? (
        <p className={style.vazio}>Nenhum projeto encontrado.</p>
      ) : (
        <section className={style.grid}>
          {PROJETOS.map((projeto) => {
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
