import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import "./styles.css";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ExamsList = lazy(() => import("./pages/ExamsList"));
const TakeExam = lazy(() => import("./pages/TakeExam"));
const History = lazy(() => import("./pages/History"));
const AttemptDetail = lazy(() => import("./pages/AttemptDetail"));
const AdminQuestions = lazy(() => import("./pages/admin/AdminQuestions"));
const AdminExams = lazy(() => import("./pages/admin/AdminExams"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const AdminAttempts = lazy(() => import("./pages/admin/AdminAttempts"));

function Protected({ children, admin = false }: { children: JSX.Element; admin?: boolean }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="center">Carregando...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== "admin") return <Navigate to="/exams" replace />;
  return children;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<div className="center">Carregando...</div>}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<Layout />}>
              <Route path="/exams" element={<Protected><ExamsList /></Protected>} />
              <Route path="/exams/:id/take" element={<Protected><TakeExam /></Protected>} />
              <Route path="/history" element={<Protected><History /></Protected>} />
              <Route path="/attempts/:id" element={<Protected><AttemptDetail /></Protected>} />
              <Route path="/admin/questions" element={<Protected admin><AdminQuestions /></Protected>} />
              <Route path="/admin/exams" element={<Protected admin><AdminExams /></Protected>} />
              <Route path="/admin/users" element={<Protected admin><AdminUsers /></Protected>} />
              <Route path="/admin/attempts" element={<Protected admin><AdminAttempts /></Protected>} />
            </Route>
            <Route path="*" element={<Navigate to="/exams" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
