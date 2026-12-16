import { BsLinkedin, BsGithub, BsEnvelope } from "react-icons/bs";
import style from "./Footer.module.css";

const REDES = [
  { href: "mailto:celio01t@gmail.com", label: "Email", icone: <BsEnvelope /> },
  { href: "https://github.com/CelioDS", label: "GitHub", icone: <BsGithub /> },
  {
    href: "https://www.linkedin.com/in/celiodasilva01/",
    label: "LinkedIn",
    icone: <BsLinkedin />,
  },
];

export default function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className={style.footer}>
      <div className={style.main}>
        <nav className={style.redes} aria-label="Redes sociais">
          {REDES.map(({ href, label, icone }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              {icone}
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <p>
          © {anoAtual} · Todos os direitos reservados · Criado e desenvolvido por{" "}
          <a href="https://celiotech.netlify.app/" target="_blank" rel="noopener noreferrer">
            Célio
          </a>
        </p>
      </div>
    </footer>
  );
}
