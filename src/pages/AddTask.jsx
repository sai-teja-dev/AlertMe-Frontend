import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API, { errorMessage } from "../api/api";
import { useAuth } from "../auth/AuthContext";
import { BellIcon, CalendarIcon, CheckIcon, MailIcon, PlusIcon } from "../components/Icons";

export default function AddTask() {
  const navigate = useNavigate();
  const { email } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [task, setTask] = useState({
    title: "", description: "", dueDate: "", reminderEmail: email || "", reminderMinutesBefore: 30,
  });

  function handleChange(e) {
    setTask({ ...task, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    API.post("/tasks/add", task)
      .then(() => {
        setShowSuccess(true);
        setTimeout(() => navigate("/"), 2600);
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setSubmitting(false));
  }

  return (
    <main className="task-form-page">
      {showSuccess && (
        <div className="task-success-toast" role="status" aria-live="polite">
          <div className="task-success-toast__icon" aria-hidden="true"><CheckIcon width={18} height={18} /></div>
          <div><strong>Your task is created!</strong><span>We will send a reminder to your email.</span></div>
        </div>
      )}

      <section className="form-intro">
        <div className="form-intro__icon"><PlusIcon /></div>
        <p className="form-kicker">Make space for what matters</p>
        <h1>Add a new task</h1>
        <p>Set the details once, then let AlertMe remember the deadline for you.</p>
      </section>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="notification-bar error" role="alert">{error}</div>}
        <div className="field">
          <label htmlFor="title">Task title</label>
          <input id="title" name="title" placeholder="e.g. Submit assignment" onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="description">Description <span>(optional)</span></label>
          <textarea id="description" name="description" placeholder="Add any helpful context about this task" onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="dueDate"><CalendarIcon width={15} height={15} /> Due date</label>
          <input id="dueDate" name="dueDate" type="datetime-local" onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="reminderEmail"><MailIcon width={15} height={15} /> Reminder email</label>
          <input id="reminderEmail" name="reminderEmail" type="email" placeholder="you@example.com" value={task.reminderEmail} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="reminderMinutesBefore"><BellIcon width={15} height={15} /> Remind me before</label>
          <div className="reminder-input"><input id="reminderMinutesBefore" name="reminderMinutesBefore" type="number" min="1" value={task.reminderMinutesBefore} onChange={handleChange} /><span>minutes</span></div>
          <div className="field-hint">Choose when the email reminder should arrive.</div>
        </div>
        <div className="form-actions"><button className="btn btn-primary" disabled={submitting}><CheckIcon width={16} height={16} /> {submitting ? "Saving..." : "Save task"}</button></div>
      </form>
    </main>
  );
}
