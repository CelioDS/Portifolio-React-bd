import {
  BsCodeSlash,
  BsServer,
  BsDatabase,
  BsBarChartLine,
  BsDiagram3,
  BsTerminal,
  BsDownload,
  BsArrowRight,
  BsBriefcase,
  BsGeoAlt,
  BsLightning,
} from "react-icons/bs";
import Container from "../Item-Layout/Container";
import RenameTitle from "../Tools/RenameTitle";
import LinkButton from "../Item-Layout/LinkButton";
import style from "./Home.module.css";

/* ================= DADOS ================= */
const EMPREGO_ATUAL = {
  empresa: "Claro Brasil",
  cargo: "Desenvolvedor Full Stack & Dados · Planejamento & Performance",
  cargoFormal: "Cargo: Assistente Comercial II",
  periodo: "out/2025 — atual",
  local: "Campinas, SP",
  atividades: [
    "Atuo como desenvolvedor das ferramentas internas da área: do banco de dados à interface, passando por APIs, deploy e manutenção.",
    "Desenvolvimento de sistemas web internos (React + Node.js/Express + MySQL) para forecast comercial, agendamento de instalações e gestão operacional.",
    "Criação de APIs REST com autenticação JWT, perfis de acesso e fluxos de aprovação em dois níveis.",
    "Pipelines de dados com Python, pandas, DuckDB e SQL; orquestração de rotinas com KNIME e dbt.",
    "Análise de indicadores comerciais por canal, produto e território, com relatórios publicados no SharePoint.",
    "Deploy e manutenção das aplicações em servidor Linux (Ubuntu, Nginx, PM2 e Git).",
  ],
  tecnologias: [
    "JavaScript", "React.js", "CSS Modules", "Axios", "Node.js", "Express", "APIs REST", "JWT",
    "MySQL", "MariaDB", "PostgreSQL", "SQL", "Python", "pandas", "DuckDB", "KNIME", "dbt",
    "Power BI", "Excel", "SharePoint", "Git / GitHub", "Ubuntu / Linux", "Nginx", "PM2", "SSH",
  ],
};

const EXPERIENCIAS_ANTERIORES = [
  {
    empresa: "Global Hitss Brasil",
    cargo: "Assistente de Suporte · Assistente",
    periodo: "ago/2023 — set/2025",
    resumo: "Suporte técnico, atendimento a usuários e atividades operacionais de TI.",
  },
  {
    empresa: "Bluedev",
    cargo: "Assistente de TI",
    periodo: "jan/2022 — jun/2023",
    resumo:
      "Desenvolvimento web com HTML, CSS, JavaScript, React.js, SQL e APIs REST; análises com Excel, Power BI e Python.",
  },
];

const TECNOLOGIAS = [
  {
    icone: <BsCodeSlash />,
    titulo: "Front-End",
    itens: ["HTML", "CSS", "JavaScript", "React.js", "Axios", "Bootstrap", "CSS Modules"],
  },
  {
    icone: <BsServer />,
    titulo: "Back-End",
    itens: ["Node.js", "Express", "APIs REST", "JWT", "Controle de permissões", "PHP"],
  },
  {
    icone: <BsDatabase />,
    titulo: "Banco de Dados",
    itens: ["MySQL", "MariaDB", "PostgreSQL", "DuckDB", "SQL", "MySQL Workbench"],
  },
  {
    icone: <BsBarChartLine />,
    titulo: "Dados & Analytics",
    itens: ["Python", "pandas", "Power BI", "Excel", "CSV / Parquet", "Indicadores"],
  },
  {
    icone: <BsDiagram3 />,
    titulo: "ETL & Automação",
    itens: ["KNIME", "dbt", "ETL", "SharePoint", "Automação de relatórios"],
  },
  {
    icone: <BsTerminal />,
    titulo: "DevOps & Ferramentas",
    itens: ["Git / GitHub", "Ubuntu / Linux", "Nginx", "PM2", "SSH", "XAMPP", "Netlify", "Vercel"],
  },
];

const ESTUDANDO = ["Airflow", "n8n", "Docker", "Apache Spark", "Swagger", "Postman", "Insomnia", "IA aplicada"];

/* ================= COMPONENTE ================= */
export default function Home() {
  return (
    <Container>
      <RenameTitle initialTitle={"C&Lio - Home"} />

      {/* HERO */}
      <section className={style.hero}>
        <div className={style.heroTexto}>
          <span className={style.selo}>Olá, eu sou o Célio 👋</span>
          <h1>
            Desenvolvedor <strong>Full Stack</strong> & Engenharia de Dados
          </h1>
          <p>
            Movido pela curiosidade e pela paixão por aprender, especialmente sobre tudo o que envolve
            ciência e tecnologia. Transformo ideias em soluções reais.
          </p>
          <div className={style.acoes}>
            <LinkButton to="/Projetos" text="Ver projetos">
              <BsArrowRight />
            </LinkButton>
            <a className={style.btnCV} href="/arquivos/CelioSilvaTI.pdf" download title="Baixar currículo">
              <BsDownload /> Download CV
            </a>
          </div>
        </div>

        <div className={style.heroFoto}>
          <img src="/arquivos/foto.webp" alt="Foto de Célio da Silva" />
        </div>
      </section>

      {/* SOBRE */}
      <section className={style.bloco}>
        <h2>Sobre mim</h2>
        <p>
          Sou formado em Análise e Desenvolvimento de Sistemas e Pós-Graduado em Ciência de Dados e
          Inteligência Artificial. Hoje atuo como desenvolvedor Full Stack e de dados na área de Planejamento & Performance da Claro Brasil, unindo
          desenvolvimento de software, engenharia de dados e análise de indicadores para apoiar a tomada
          de decisão.
        </p>
      </section>

      {/* EMPREGO ATUAL */}
      <section className={style.secao}>
        <h2 className={style.tituloSecao}>Experiência</h2>

        <article className={style.atual}>
          <header>
            <span className={style.icone} aria-hidden="true">
              <BsBriefcase />
            </span>
            <div className={style.atualTitulo}>
              <h3>{EMPREGO_ATUAL.empresa}</h3>
              <p>{EMPREGO_ATUAL.cargo}</p>
              <small className={style.cargoFormal}>{EMPREGO_ATUAL.cargoFormal}</small>
            </div>
            <div className={style.atualMeta}>
              <span className={style.badgeAtual}>
                <i aria-hidden="true" /> Emprego atual
              </span>
              <small>
                {EMPREGO_ATUAL.periodo} · <BsGeoAlt /> {EMPREGO_ATUAL.local}
              </small>
            </div>
          </header>

          <ul className={style.atividades}>
            {EMPREGO_ATUAL.atividades.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>

          <div className={style.atualTec}>
            <span>Tecnologias no dia a dia</span>
            <ul>
              {EMPREGO_ATUAL.tecnologias.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </article>

        <div className={style.anteriores}>
          {EXPERIENCIAS_ANTERIORES.map(({ empresa, cargo, periodo, resumo }) => (
            <article key={empresa}>
              <small>{periodo}</small>
              <h3>{empresa}</h3>
              <p className={style.cargo}>{cargo}</p>
              <p>{resumo}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TECNOLOGIAS */}
      <section className={style.secao}>
        <h2 className={style.tituloSecao}>Tecnologias</h2>
        <div className={style.skillsGrid}>
          {TECNOLOGIAS.map(({ icone, titulo, itens }) => (
            <article key={titulo} className={style.skillCard}>
              <span className={style.skillIcone} aria-hidden="true">
                {icone}
              </span>
              <h3>{titulo}</h3>
              <ul>
                {itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={style.estudando}>
          <span>
            <BsLightning /> Estudando agora
          </span>
          <ul>
            {ESTUDANDO.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </Container>
  );
}
