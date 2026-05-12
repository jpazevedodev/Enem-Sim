import { useEffect, useState } from "react";
import { api } from "../../lib/api";

type Q = { id: number; statement: string; area: string; correct_alternative: string; year: number | null };

export default function AdminQuestions() {
  const [items, setItems] = useState<Q[]>([]);
  const [form, setForm] = useState({ statement: "", area: "matematica", correct_alternative: "A", year: 2023 });

  function load() { api<{ data: Q[] }>("/questions").then(r => setItems(r.data)); }
  useEffect(load, []);

  async function create() {
    const alternatives = ["A", "B", "C", "D", "E"].map(l => ({ letter: l, text: `Alternativa ${l}` }));
    await api("/questions", { method: "POST", body: JSON.stringify({ ...form, alternatives }) });
    setForm({ statement: "", area: "matematica", correct_alternative: "A", year: 2023 });
    load();
  }

  async function del(id: number) {
    if (!confirm("Excluir?")) return;
    await api(`/questions/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1>Questões</h1>
      <div className="card">
        <h2>Nova questão</h2>
        <div className="field"><label>Enunciado</label><textarea className="textarea" rows={3} value={form.statement} onChange={e => setForm({ ...form, statement: e.target.value })} /></div>
        <div className="field"><label>Área</label>
          <select className="select" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })}>
            <option value="matematica">Matemática</option><option value="linguagens">Linguagens</option>
            <option value="humanas">Humanas</option><option value="natureza">Natureza</option>
          </select>
        </div>
        <div className="field"><label>Alternativa correta</label>
          <select className="select" value={form.correct_alternative} onChange={e => setForm({ ...form, correct_alternative: e.target.value })}>
            {["A","B","C","D","E"].map(l => <option key={l}>{l}</option>)}
          </select>
        </div>
        <button className="btn" onClick={create}>Criar (alternativas A-E genéricas)</button>
        <p className="muted" style={{ marginTop: 8 }}>Para edição completa de alternativas, expanda este formulário conforme sua necessidade.</p>
      </div>
      <table>
        <thead><tr><th>ID</th><th>Enunciado</th><th>Área</th><th>Correta</th><th></th></tr></thead>
        <tbody>
          {items.map(q => (
            <tr key={q.id}>
              <td>{q.id}</td><td>{q.statement.slice(0, 60)}...</td><td>{q.area}</td><td>{q.correct_alternative}</td>
              <td><button className="btn btn-danger" onClick={() => del(q.id)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
