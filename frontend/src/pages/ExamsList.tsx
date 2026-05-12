import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

type Exam = { id: number; title: string; description: string | null; questions_count: number };

export default function ExamsList() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Exam[]>("/exams").then(setExams).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="center">Carregando provas...</div>;

  return (
    <div>
      <h1>Provas disponíveis</h1>
      <div className="list">
        {exams.map(e => (
          <div className="row" key={e.id}>
            <div>
              <strong>{e.title}</strong>
              <div className="muted">{e.questions_count} questões</div>
            </div>
            <Link to={`/exams/${e.id}/take`} className="btn">Iniciar</Link>
          </div>
        ))}
        {exams.length === 0 && <p className="muted">Nenhuma prova cadastrada ainda.</p>}
      </div>
    </div>
  );
}
