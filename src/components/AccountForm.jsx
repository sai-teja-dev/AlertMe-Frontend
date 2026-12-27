import { LockIcon } from "./Icons";

/** The shared layout of the register, login and password reset pages. */
export default function AccountForm({ kicker, title, intro, notice, error, submitting, action, onSubmit, children, footer }) {
  return (
    <main className="task-form-page">
      <section className="form-intro">
        <div className="form-intro__icon"><LockIcon /></div>
        <p className="form-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>

      <form className="form-card" onSubmit={onSubmit}>
        {notice && <div className="notification-bar success" role="status">{notice}</div>}
        {error && <div className="notification-bar error" role="alert">{error}</div>}
        {children}
        <div className="form-actions">
          <button className="btn btn-primary" disabled={submitting}>{submitting ? "Please wait..." : action}</button>
        </div>
      </form>

      <div className="account-links">{footer}</div>
    </main>
  );
}
