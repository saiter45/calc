import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/">Главная</Link>
      <Link to="/about">Обо мне</Link>
      <Link to="/projects">Проекты</Link>
      <Link to="/contact">Контакты</Link>
    </nav>
  );
}

export default Navbar;