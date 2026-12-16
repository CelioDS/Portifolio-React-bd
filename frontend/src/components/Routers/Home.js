import {
  BsCodeSlash,
  BsServer,
  BsBarChartLine,
  BsGear,
  BsDownload,
  BsArrowRight,
  BsBriefcase,
  BsMortarboard,
  BsGeoAlt,
} from "react-icons/bs";
import Container from "../Item-Layout/Container";
import RenameTitle from "../Tools/RenameTitle";
import LinkButton from "../Item-Layout/LinkButton";
import style from "./Home.module.css";

const NUMEROS = [
  { valor: "4+", texto: "anos em TI" },
  { valor: "12", texto: "projetos no portfólio" },
  { valor: "Full Stack", texto: "+ Engenharia de Dados" },
];

const EXPERIENCIAS = [
  {
    empresa: "Claro Brasil",
    cargo: "Assistente Comercial II · Planejamento & Performance",
    periodo: "out/2025 — atual",
    atual: true,
    itens: [
      "Desenvolvimento de sistemas web internos (React + Node.js/Express + MySQL) para forecast, agendamento de instalações e gestão operacional.",
      "Construção de APIs REST com autenticação, perfis de acesso e fluxos de aprovação.",
      "Pipelines de dados com Python, pandas, DuckDB, SQL, KNIME e dbt para preparar e consolidar bases.",
      "Análise de indicadores comerciais e automação de relatórios publicados no SharePoint.",
      "Deploy e manutenção de aplicações em servidor Linux (Ubuntu, Nginx, PM2, Git).",
    ],
    tags: ["React", "Node.js", "Python", "SQL", "DuckDB", "dbt", "KNIME"],
  },
  {
    empresa: "Global Hitss Brasil",
    cargo: "Assistente de Suporte · Assistente",
    periodo: "ago/2023 — set/2025",
    itens: [
      "Suporte técnico, atendimento a usuários e atividades operacionais de tecnologia da informação.",
    ],
    tags: ["Suporte", "Infraestrutura de TI"],
  },
  {
    empresa: "Bluedev",
    cargo: "Assistente de TI",
    periodo: "jan/2022 — jun/2023",
    itens: [
      "Desenvolvimento web com HTML, CSS, JavaScript, React.js, SQL e APIs REST.",
      "Análises com Excel, Power BI e Python; instalação de software e suporte a usuários.",
    ],
    tags: ["React", "SQL", "Power BI"],
  },
];

const FORMACAO = [
  { titulo: "Pós-graduação em Ciência de Dados e IA", local: "UNINTER", periodo: "2022 — 2023" },
  { titulo: "Tecnólogo em Análise e Desenvolvimento de Sistemas", local: "UNINTER", periodo: "2020 — 2022" },
  { titulo: "Programação em Python", local: "SENAI Roberto Mange", periodo: "2025" },
];

const SKILLS = [
  {
    icone: <BsCodeSlash />,
    titulo: "Front-End",
    itens: ["HTML", "CSS", "JavaScript", "React.js", "Axios", "Bootstrap"],
  },
  {
    icone: <BsServer />,
    titulo: "Back-End",
    itens: ["Node.js", "Express", "APIs REST", "JWT", "MySQL", "PostgreSQL", "PHP"],
  },
  {
    icone: <BsBarChartLine />,
    titulo: "Dados & Analytics",
    itens: ["Python", "pandas", "SQL", "DuckDB", "Power BI", "Excel"],
  },
  {
    icone: <BsGear />,
    titulo: "Automação & Infra",
    itens: ["KNIME", "dbt", "Git", "Ubuntu", "Nginx", "PM2"],
  },
];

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
            Crio sistemas web e pipelines de dados que transformam necessidades do negócio em
            ferramentas usadas no dia a dia — do banco de dados à interface.
          </p>
          <span className={style.local}>
            <BsGeoAlt /> Monte Mor / Campinas, SP
          </span>
          <div className={style.acoes}>
            <LinkButton to="/Projetos" text="Ver projetos">
              <BsArrowRight />
            </LinkButton>
            <a
              className={style.btnCV}
              href="/arquivos/CelioSilvaTI.pdf"
              download
              title="Baixar currículo"
              aria-label="Baixar currículo"
            >
              <BsDownload /> Download CV
            </a>
          </div>
        </div>

        <div className={style.heroFoto}>
          <img src="/arquivos/foto.webp" alt="Foto de Célio da Silva" />
        </div>
      </section>

      {/* NÚMEROS */}
      <section className={style.numeros} aria-label="Resumo">
        {NUMEROS.map(({ valor, texto }) => (
          <div key={texto}>
            <strong>{valor}</strong>
            <span>{texto}</span>
          </div>
        ))}
      </section>

      {/* SOBRE */}
      <section className={style.sobre}>
        <h2 className={style.tituloSecao}>Sobre mim</h2>
        <p>
          Sou formado em Análise e Desenvolvimento de Sistemas e pós-graduado em Ciência de Dados e
          Inteligência Artificial. Hoje atuo em Planejamento & Performance na Claro Brasil, unindo
          desenvolvimento de software, engenharia de dados e análise de indicadores para apoiar a
          tomada de decisão.
        </p>
      </section>

      {/* EXPERIÊNCIA */}
      <section className={style.secao}>
        <h2 className={style.tituloSecao}>
          <BsBriefcase /> Experiência
        </h2>
        <ol className={style.timeline}>
          {EXPERIENCIAS.map(({ empresa, cargo, periodo, atual, itens, tags }) => (
            <li key={empresa} className={atual ? style.atual : ""}>
              <article className={style.expCard}>
                <header>
                  <div>
                    <h3>{empresa}</h3>
                    <p className={style.cargo}>{cargo}</p>
                  </div>
                  <span className={style.periodo}>
                    {atual && <i className={style.pulso} aria-hidden="true" />}
                    {periodo}
                  </span>
                </header>
                <ul>
                  {itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className={style.expTags}>
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* FORMAÇÃO */}
      <section className={style.secao}>
        <h2 className={style.tituloSecao}>
          <BsMortarboard /> Formação
        </h2>
        <div className={style.formacao}>
          {FORMACAO.map(({ titulo, local, periodo }) => (
            <article key={titulo}>
              <span>{periodo}</span>
              <h3>{titulo}</h3>
              <p>{local}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className={style.secao}>
        <h2 className={style.tituloSecao}>Tecnologias</h2>
        <div className={style.skillsGrid}>
          {SKILLS.map(({ icone, titulo, itens }) => (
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
      </section>

      {/* CTA */}
      <section className={style.cta}>
        <h2>Vamos conversar?</h2>
        <p>Veja os sistemas que já desenvolvi ou baixe meu currículo completo.</p>
        <LinkButton to="/Projetos" text="Ver projetos">
          <BsArrowRight />
        </LinkButton>
      </section>
    </Container>
  );
}
