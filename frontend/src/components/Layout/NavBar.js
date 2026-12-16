import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { BsList, BsXLg } from "react-icons/bs";
import LinkButton from "../Item-Layout/LinkButton";
import style from "./NavBar.module.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/Projetos", label: "Projetos" },
];

export default function NavBar() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { pathname } = useLocation();

  // Fecha o menu ao trocar de página
  useEffect(() => setAberto(false), [pathname]);

  // Sombra na navbar ao rolar
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha com ESC
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto]);

  return (
    <header className={`${style.main} ${rolou ? style.rolou : ""}`}>
      <nav className={style.nav} aria-label="Menu principal">
        <LinkButton to="/" text="C&Lio" variant="ghost" className={style.logo} />

        <button
          type="button"
          className={style.menuBtn}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <BsXLg size={26} /> : <BsList size={30} />}
        </button>

        <ul id="menu-principal" className={`${style.links} ${aberto ? style.aberto : ""}`}>
          {LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) => (isActive ? style.ativo : undefined)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
