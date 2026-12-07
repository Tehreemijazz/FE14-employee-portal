import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@company.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    result.ok ? navigate("/") : setError(result.error);
  };

  return (
    <form className="card form narrow" onSubmit={submit}>
      <h2>Log in</h2>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      {error && <p className="error">{error}</p>}
      <button type="submit">Log in</button>
      <p className="muted">Demo: admin@company.com / admin123 or user@company.com / user123</p>
    </form>
  );
}
