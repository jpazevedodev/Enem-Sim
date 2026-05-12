import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("aluno@enem.com");
  const [password, setPassword] = useState("password123");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try { await login(email, password); navigate("/exams"); }
    catch (e: any) { setErr(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-wrap">
      <h1>Entrar</h1>
      <form onSubmit={onSubmit}>
        <div className="field"><label>Email</label><input className="input" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="field"><label>Senha</label><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
        {err && <div className="error">{err}</div>}
        <button className="btn" disabled={loading} style={{ width: "100%", marginTop: 8 }}>
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <p className="muted" style={{ textAlign: "center", marginTop: 16 }}>
        Não tem conta? <Link to="/register">Cadastre-se</Link>
      </p>
    </div>
  );
}
