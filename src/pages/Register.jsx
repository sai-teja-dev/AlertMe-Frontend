import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import API, { errorMessage } from "../api/api";
import { useAuth } from "../auth/AuthContext";
import AccountForm from "../components/AccountForm";
import NewPasswordFields from "../components/NewPasswordFields";

export default function Register() {
  const { status } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (status === "signedIn") return <Navigate to="/tasks" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== confirmation) return setError("The two passwords are different.");
    setError("");
    setSubmitting(true);
    try {
      const res = await API.post("/auth/register", { email, password });
      navigate("/login", { state: { from, email: res.data.email, notice: "Your account is ready. Log in to continue." } });
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <AccountForm
      kicker="Your own private space"
      title="Create your account"
      intro="Only you can see your tasks, and you can open them on any device."
      error={error} submitting={submitting} action="Create account" onSubmit={handleSubmit}
      footer={<p>Already have an account? <Link to="/login" state={{ from }}>Log in</Link></p>}
    >
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="username" placeholder="you@example.com"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <div className="field-hint">Check it carefully. We send a code here if you forget your password.</div>
      </div>
      <NewPasswordFields label="Password" password={password} confirmation={confirmation}
        onPassword={setPassword} onConfirmation={setConfirmation} />
    </AccountForm>
  );
}
