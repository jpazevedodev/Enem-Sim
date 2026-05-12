import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <>
      <nav className="nav">
        <span className="brand">📘 Simulado ENEM</span>
        <NavLink to="/exams">Provas</NavLink>
        <NavLink to="/history">Histórico</NavLink>
        {isAdmin && <>
          <NavLink to="/admin/questions">Questões</NavLink>
          <NavLink to="/admin/exams">Provas (admin)</NavLink>
          <NavLink to="/admin/users">Usuários</NavLink>
          <NavLink to="/admin/attempts">Tentativas</NavLink>
        </>}
        {user && <>
          <span className="muted">{user.name} ({user.role})</span>
          <button onClick={handleLogout}>Sair</button>
        </>}
      </nav>
      <div className="container">
        <Outlet />
      </div>
    </>
  );
}
