import { useEffect, useState } from "react";
import api from "../services/api";

export default function CursosPage() {
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    api.get("/cursos").then((res) => setCursos(res.data));
  }, []);

  return (
    <div>
      <h1>Cursos</h1>

      <ul>
        {cursos.map((c) => (
          <li key={c.id}>{c.id} - {c.nome}</li>
        ))}
      </ul>
    </div>
  );
}
