import LinkButton from "../Item-Layout/LinkButton";
import RenameTitle from "../Tools/RenameTitle";
import style from "./Error.module.css";

export default function Error() {
  return (
    <main className={style.main}>
      <RenameTitle initialTitle={"C&Lio - Erro"} />
      <h1 className={style.codigo}>404</h1>
      <p>Ops! A página que você procura não existe.</p>
      <LinkButton to="/" text="Voltar para o início" />
    </main>
  );
}
