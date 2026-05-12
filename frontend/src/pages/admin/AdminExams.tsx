import { useEffect, useState } from "react";
import { api } from "../../lib/api";

type Exam = { id: number; title: string; description: string | null };
type Q = { id: number; statement: string };

export default function AdminExams() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [questions, setQuestions] = useState<Q[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selected, setSelected] = useState<number[]>([]);

  function load() {
    api<Exam[]>("/exams").then(setExams);
    api<{ data: Q[] }>("/questions?per_page=200").then(r => setQuestions(r.data));
  }
  useEffect(load, []);

  async function create() {
    await api("/exams", { method: "POST", body: JSON.stringify({ title, description, question_ids: selected }) });
    setTitle(""); setDescription(""); setSelected([]); load();
  }

  async function del(id: number) {
    if (!confirm("Excluir?")) return;
    await api(`/exams/${id}`, { method: "DELETE" }); load();
  }

  function toggle(id: number) {
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  }

  return (
    <div>
      <h1>Provas</h1>
      <div className="card">
        <h2>Nova prova</h2>
        <div className="field"><label>Título</label><input className="input" value={title} onChange={e => setTitle(e.target.value)} /></div>
        <div className="field"><label>Descrição</label><input className="input" value={description} onChange={e => setDescription(e.target.value)} /></div>
        <div className="field"><label>Questões ({selected.length} selecionadas)</label>
          <div style={{ maxHeight: 200, overflow: "auto", border: "1px solid var(--border)", borderRadius: 8, padding: 8 }}>
            {questions.map(q => (
              <label key={q.id} style={{ display: "block", padding: 4 }}>
                <input type="checkbox" checked={selected.includes(q.id)} onChange={() => toggle(q.id)} />
                {" "}#{q.id} — {q.statement.slice(0, 80)}
              </label>
            ))}
          </div>
        </div>
        <button className="btn" onClick={create} disabled={!title}>Criar prova</button>
      </div>
      <table>
        <thead><tr><th>ID</th><th>Título</th><th></th></tr></thead>
        <tbody>
          {exams.map(e => (
            <tr key={e.id}><td>{e.id}</td><td>{e.title}</td>
              <td><button className="btn btn-danger" onClick={() => del(e.id)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
