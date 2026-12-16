import { Link } from "react-router-dom";
import style from "./LinkButton.module.css";

/**
 * variant: "primary" | "outline" | "ghost"
 */
export default function LinkButton({ to, text, onClick, variant = "primary", className = "", children }) {
  return (
    <Link
      to={to}
      title={text}
      onClick={onClick}
      className={`${style.btn} ${style[variant] || ""} ${className}`}
    >
      {children}
      {text}
    </Link>
  );
}
