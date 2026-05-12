import { useEffect, useState } from "react";
import { api } from "../../lib/api";

type U = { id: number; name: string; email: string; role: "admin" | "aluno" };

export default function AdminUsers() {
  const [items, setItems] = useState<U[]>([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "aluno" as const });

  function load() { api<{ data: U[] }>("/users").then(r => setItems(r.data)); }
  useEffect(load, []);

  async function create() {
    await api("/users", { method: "POST", body: JSON.stringify(form) });
    setForm({ name: "", email: "", password: "", role: "aluno" }); load();
  }
  async function setRole(u: U, role: "admin" | "aluno") {
    await api(`/users/${u.id}`, { method: "PUT", body: JSON.stringify({ role }) }); load();
  }
  async function del(id: number) {
    if (!confirm("Excluir?")) return;
    await api(`/users/${id}`, { method: "DELETE" }); load();
  }

  return (
    <div>
      <h1>Usuários</h1>
      <div className="card">
        <h2>Novo usuário</h2>
        <div className="field"><input className="input" placeholder="Nome" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
        <div className="field"><input className="input" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
        <div className="field"><input className="input" placeholder="Senha" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
        <div className="field">
          <select className="select" value={form.role} onChange={e => setForm({ ...form, role: e.target.value as any })}>
            <option value="aluno">Aluno</option><option value="admin">Admin</option>
          </select>
        </div>
        <button className="btn" onClick={create}>Criar</button>
      </div>
      <table>
        <thead><tr><th>ID</th><th>Nome</th><th>Email</th><th>Papel</th><th></th></tr></thead>
        <tbody>
          {items.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td>
              <td>
                <select value={u.role} onChange={e => setRole(u, e.target.value as any)}>
                  <option value="aluno">aluno</option><option value="admin">admin</option>
                </select>
              </td>
              <td><button className="btn btn-danger" onClick={() => del(u.id)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
