/** A new password, typed twice. */
export default function NewPasswordFields({ label, password, confirmation, onPassword, onConfirmation }) {
  return (
    <>
      <div className="field">
        <label htmlFor="password">{label}</label>
        <input id="password" type="password" autoComplete="new-password" minLength={10} maxLength={128}
          value={password} onChange={(e) => onPassword(e.target.value)} required />
        <div className="field-hint">At least 10 characters.</div>
      </div>
      <div className="field">
        <label htmlFor="confirmation">Re-enter password</label>
        <input id="confirmation" type="password" autoComplete="new-password"
          value={confirmation} onChange={(e) => onConfirmation(e.target.value)} required />
      </div>
    </>
  );
}
