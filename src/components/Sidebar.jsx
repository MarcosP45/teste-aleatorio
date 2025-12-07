import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "220px",
        background: "#518088ff",
        color: "#fff",
        padding: "20px",
        height: "100vh"
      }}
    >
      <h3>Menu</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/alunos" style={{ color: "#fff" }}>Alunos</Link></li>
        <li><Link to="/cursos" style={{ color: "#fff" }}>Cursos</Link></li>
      </ul>
    </aside>
  );
}
