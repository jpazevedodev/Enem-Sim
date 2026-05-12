import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";

type Detail = {
  id: number; score: number; total: number; finished_at: string | null;
  exam: { id: number; title: string };
  answers: { id: number; chosen_alternative: string; is_correct: boolean; question: { id: number; statement: string; correct_alternative: string } }[];
};

export default function AttemptDetail() {
  const { id } = useParams();
  const [data, setData] = useState<Detail | null>(null);
  useEffect(() => { api<Detail>(`/attempts/${id}`).then(setData); }, [id]);
  if (!data) return <div className="center">Carregando...</div>;

  const pct = data.total > 0 ? Math.round((data.score / data.total) * 100) : 0;
  return (
    <div>
      <div className="card">
        <h1>{data.exam.title}</h1>
        <p>Resultado: <strong>{data.score} / {data.total}</strong> ({pct}%)</p>
      </div>
      {data.answers.map((a, i) => (
        <div className="card" key={a.id}>
          <div className="muted">Questão {i + 1}</div>
          <p>{a.question.statement}</p>
          <p>
            Sua resposta: <strong>{a.chosen_alternative}</strong> —{" "}
            {a.is_correct
              ? <span style={{ color: "var(--success)" }}>✓ Correta</span>
              : <span style={{ color: "var(--danger)" }}>✗ Errada (correta: {a.question.correct_alternative})</span>}
          </p>
        </div>
      ))}
    </div>
  );
}
