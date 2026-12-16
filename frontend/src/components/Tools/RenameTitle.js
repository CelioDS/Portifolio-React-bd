import { useEffect } from "react";

export default function RenameTitle({ initialTitle }) {
  useEffect(() => {
    // define o título da página
    document.title = initialTitle;
  }, [initialTitle]);

  return null; // o componente não renderiza nada na tela
}
