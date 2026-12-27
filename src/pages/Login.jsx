import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { errorMessage } from "../api/api";
import { useAuth } from "../auth/AuthContext";
import AccountForm from "../components/AccountForm";

export default function Login() {
  const { status, login } = useAuth();
  const { from, email: knownEmail, notice } = useLocation().state || {};
  const [email, setEmail] = useState(knownEmail || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (status === "signedIn") return <Navigate to={from || "/tasks"} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AccountForm
      kicker="Welcome back"
      title="Log in"
      intro="You stay logged in on this browser, even after closing it."
      notice={!error && notice} error={error} submitting={submitting} action="Log in" onSubmit={handleSubmit}
      footer={<>
        <p>New to AlertMe? <Link to="/register" state={{ from }}>Create an account</Link></p>
        <p><Link to="/forgot-password" state={{ from, email }}>Forgot your password?</Link></p>
      </>}
    >
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="username" placeholder="you@example.com"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
    </AccountForm>
  );
}
