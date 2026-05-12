import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault(); setErr("");
    try { await register(name, email, password); navigate("/exams"); }
    catch (e: any) { setErr(e.message); }
  }

  return (
    <div className="auth-wrap">
      <h1>Cadastro</h1>
      <form onSubmit={onSubmit}>
        <div className="field"><label>Nome</label><input className="input" value={name} onChange={e => setName(e.target.value)} /></div>
        <div className="field"><label>Email</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="field"><label>Senha</label><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
        {err && <div className="error">{err}</div>}
        <button className="btn" style={{ width: "100%", marginTop: 8 }}>Cadastrar</button>
      </form>
      <p className="muted" style={{ textAlign: "center", marginTop: 16 }}>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </div>
  );
}
