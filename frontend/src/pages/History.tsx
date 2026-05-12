import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

type Attempt = {
  id: number; score: number; total: number;
  finished_at: string | null; started_at: string;
  exam: { id: number; title: string };
};

export default function History() {
  const [items, setItems] = useState<Attempt[]>([]);
  useEffect(() => { api<{ data: Attempt[] }>("/attempts").then(r => setItems(r.data)); }, []);
  return (
    <div>
      <h1>Meu histórico</h1>
      <table>
        <thead><tr><th>Prova</th><th>Iniciada</th><th>Resultado</th><th></th></tr></thead>
        <tbody>
          {items.map(a => (
            <tr key={a.id}>
              <td>{a.exam.title}</td>
              <td>{new Date(a.started_at).toLocaleString()}</td>
              <td>{a.finished_at ? `${a.score} / ${a.total}` : <span className="muted">em andamento</span>}</td>
              <td><Link to={`/attempts/${a.id}`}>Ver</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
