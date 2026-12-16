import style from "./Loading.module.css";

export default function Loading({ texto = "Carregando dados..." }) {
  return (
    <div className={style.main} role="status" aria-live="polite">
      <span className={style.spinner} aria-hidden="true" />
      <small>{texto}</small>
    </div>
  );
}
