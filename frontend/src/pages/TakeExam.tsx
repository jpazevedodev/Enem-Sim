import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";

type Question = { id: number; statement: string; alternatives: { letter: string; text: string }[]; position: number };
type Page<T> = { data: T[]; current_page: number; last_page: number; total: number };

export default function TakeExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [attemptId, setAttemptId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [chosen, setChosen] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Inicia tentativa
  useEffect(() => {
    api<{ id: number; total: number }>(`/exams/${id}/start`, { method: "POST" })
      .then(att => { setAttemptId(att.id); setTotal(att.total); });
  }, [id]);

  // LAZY LOAD: busca somente a questão da página atual
  useEffect(() => {
    if (!attemptId) return;
    setLoading(true);
    setChosen("");
    api<Page<Question>>(`/exams/${id}/questions?page=${page}&per_page=1`)
      .then(p => { setQuestion(p.data[0] ?? null); })
      .finally(() => setLoading(false));
  }, [attemptId, page, id]);

  async function next() {
    if (!attemptId || !question || !chosen) return;
    setSubmitting(true);
    try {
      await api(`/attempts/${attemptId}/answer`, {
        method: "POST",
        body: JSON.stringify({ question_id: question.id, chosen_alternative: chosen }),
      });
      if (page >= total) {
        const result = await api<{ id: number; score: number; total: number }>(`/attempts/${attemptId}/finish`, { method: "POST" });
        navigate(`/attempts/${result.id}`);
      } else {
        setPage(p => p + 1);
      }
    } finally { setSubmitting(false); }
  }

  if (loading || !question) return <div className="center">Carregando questão...</div>;

  const progress = total > 0 ? (page / total) * 100 : 0;

  return (
    <div className="card">
      <div className="muted" style={{ marginBottom: 8 }}>Questão {page} de {total}</div>
      <div className="progress"><div style={{ width: `${progress}%` }} /></div>
      <h2 style={{ whiteSpace: "pre-wrap" }}>{question.statement}</h2>
      <div style={{ marginTop: 16 }}>
        {question.alternatives.map(alt => (
          <div
            key={alt.letter}
            className={`alt ${chosen === alt.letter ? "selected" : ""}`}
            onClick={() => setChosen(alt.letter)}
          >
            <strong>{alt.letter})</strong> <span>{alt.text}</span>
          </div>
        ))}
      </div>
      <button className="btn" disabled={!chosen || submitting} onClick={next} style={{ marginTop: 16 }}>
        {submitting ? "Salvando..." : page >= total ? "Finalizar prova" : "Próxima questão"}
      </button>
    </div>
  );
}
