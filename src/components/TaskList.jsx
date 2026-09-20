import { Link } from "react-router-dom";
import { scheduleReminder } from "../api/api";

export default function TaskList({ tasks, onDelete, onComplete }) {
  async function handleSchedule(id) {
    try {
      const res = await scheduleReminder(id);
      alert(res.data);
    } catch (e) {
      alert("Failed to schedule reminder");
    }
  }

  if (tasks.length === 0) {
    return (
      <div className="state-block">
        <h3>No tasks yet</h3>
        <p>Tasks you add will show up here with their status and due date.</p>
        <Link to="/add" className="btn btn-primary">
          Add your first task
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Due</th>
            <th>Status</th>
            <th>Actions</th>
            <th>Reminder</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.title}</td>
              <td>{t.dueDate}</td>
              <td>
                <span
                  className={`badge ${
                    t.completed ? "badge-success" : "badge-pending"
                  }`}
                >
                  {t.completed ? "Completed" : "Pending"}
                </span>
              </td>

              <td>
                <div className="row-actions">
                  <Link to={`/task/${t.id}`} className="btn btn-sm btn-secondary">
                    View
                  </Link>
                  <Link to={`/edit/${t.id}`} className="btn btn-sm btn-warning">
                    Edit
                  </Link>

                  {!t.completed && (
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => onComplete(t.id)}
                    >
                      Complete
                    </button>
                  )}

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(t.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>

              <td>
                <button
                  className="btn btn-sm btn-info"
                  onClick={() => handleSchedule(t.id)}
                >
                  Schedule
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
