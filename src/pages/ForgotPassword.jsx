import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API, { errorMessage } from "../api/api";
import AccountForm from "../components/AccountForm";
import NewPasswordFields from "../components/NewPasswordFields";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { from, email: knownEmail } = useLocation().state || {};
  const [email, setEmail] = useState(knownEmail || "");
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(work) {
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      await work();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  const sendCode = () => submit(async () => {
    const res = await API.post("/auth/forgot-password", { email });
    setCodeSent(true);
    setNotice(`${res.data.message}. If it doesn't arrive in a minute, check your spam folder.`);
  });

  function changePassword() {
    if (password !== confirmation) return setError("The two passwords are different.");
    return submit(async () => {
      await API.post("/auth/reset-password", { email, code, newPassword: password });
      navigate("/login", { state: { from, email, notice: "Your password was changed. Log in with the new one." } });
    });
  }

  return (
    <AccountForm
      kicker="It happens"
      title="Reset your password"
      intro={codeSent ? `Enter the 6-digit code sent to ${email}.` : "We'll email you a 6-digit code."}
      notice={notice} error={error} submitting={submitting}
      action={codeSent ? "Change password" : "Send code"}
      onSubmit={(e) => {
        e.preventDefault();
        if (codeSent) changePassword();
        else sendCode();
      }}
      footer={<>
        {codeSent && (
          <p>No code? <button type="button" className="link-button" disabled={submitting} onClick={sendCode}>Send a new one</button></p>
        )}
        <p><Link to="/login" state={{ from, email }}>Back to log in</Link></p>
      </>}
    >
      {codeSent ? (
        <>
          <div className="field">
            <label htmlFor="code">Code</label>
            <input id="code" inputMode="numeric" autoComplete="one-time-code" maxLength={10}
              value={code} onChange={(e) => setCode(e.target.value)} required />
          </div>
          <NewPasswordFields label="New password" password={password} confirmation={confirmation}
            onPassword={setPassword} onConfirmation={setConfirmation} />
        </>
      ) : (
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="username" placeholder="you@example.com"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
      )}
    </AccountForm>
  );
}
