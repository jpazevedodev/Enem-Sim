import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";

type A = {
  id: number; score: number; total: number; finished_at: string | null;
  exam: { id: number; title: string }; user: { id: number; name: string; email: string };
};

export default function AdminAttempts() {
  const [items, setItems] = useState<A[]>([]);
  useEffect(() => { api<{ data: A[] }>("/attempts").then(r => setItems(r.data)); }, []);
  return (
    <div>
      <h1>Todas as tentativas</h1>
      <table>
        <thead><tr><th>Aluno</th><th>Prova</th><th>Resultado</th><th></th></tr></thead>
        <tbody>
          {items.map(a => (
            <tr key={a.id}>
              <td>{a.user.name} <span className="muted">({a.user.email})</span></td>
              <td>{a.exam.title}</td>
              <td>{a.finished_at ? `${a.score}/${a.total}` : "—"}</td>
              <td><Link to={`/attempts/${a.id}`}>Ver</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
