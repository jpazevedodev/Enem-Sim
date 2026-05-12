import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { api } from "../lib/api";

export type User = { id: number; name: string; email: string; role: "admin" | "aluno" };

type Ctx = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<Ctx>(null!);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { setLoading(false); return; }
    api<User>("/me").then(setUser).catch(() => localStorage.removeItem("token")).finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const data = await api<{ user: User; token: string }>("/login", {
      method: "POST", body: JSON.stringify({ email, password }),
    });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }

  async function register(name: string, email: string, password: string) {
    const data = await api<{ user: User; token: string }>("/register", {
      method: "POST", body: JSON.stringify({ name, email, password }),
    });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }

  async function logout() {
    try { await api("/logout", { method: "POST" }); } catch {}
    localStorage.removeItem("token");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
