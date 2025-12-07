import { useEffect, useState } from "react";
import api from "../services/api";

export default function AlunosPage() {

  const [alunos, setAlunos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [nome, setNome] = useState("");
  const [cursoId, setCursoId] = useState("");

  async function loadAlunos() {
    try {
      const r = await api.get("/aluno");
      setAlunos(r.data);
    } catch (error) {
      console.error("Erro ao carregar alunos:", error);
    }
  }

  async function loadCursos() {
    try {
      const r = await api.get("/curso");
      setCursos(r.data);
    } catch (error) {
      console.error("Erro ao carregar cursos:", error);
    }
  }

  async function salvarAluno(e) {
    e.preventDefault();
    
    try {
      await api.post("/aluno", { 
        nome,
        cursoId: Number(cursoId)
      });

      setNome("");
      setCursoId("");
      loadAlunos();

    } catch (error) {
      console.error("Erro ao salvar aluno:", error);
    }
  }

  useEffect(() => {
    async function loadData() {
      try {
        await Promise.all([
          loadAlunos(),
          loadCursos()
        ]);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      }
    }

    loadData();
  }, []);

  return (
    <div>
      <h1>Cadastro de Alunos</h1>

      <form onSubmit={salvarAluno} style={{ marginBottom: 20 }}>
        <label>
          Nome do aluno: 
          <input 
            type="text"
            value={nome}
            onChange={e => setNome(e.target.value)}
            required
          />
        </label>

        <br /><br />

        <label>
          Curso:
          <select 
            value={cursoId}
            onChange={e => setCursoId(e.target.value)}
            required
          >
            <option value="">Selecione um curso</option>

            {cursos.map(c => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </label>

        <br /><br />

        <button type="submit">Cadastrar aluno</button>
      </form>

      <h2>Alunos cadastrados</h2>
      <ul>
        {alunos.map(a => (
          <li key={a.id}>
            {a.nome} — curso ID: {a.cursoId}
          </li>
        ))}
      </ul>
    </div>
  );
}
