import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API, { reminderStatus } from "../api/api";
import TaskLoadError from "../components/TaskLoadError";

export default function TaskView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [status, setStatus] = useState("");
  const [checkingStatus, setCheckingStatus] = useState(false);

  useEffect(() => {
    API.get(`/tasks/${id}`).then((res) => setTask(res.data)).catch(setLoadError);
  }, [id]);

  async function checkStatus() {
    setCheckingStatus(true);
    try {
      const res = await reminderStatus(id);
      setStatus(res.data);
    } finally {
      setCheckingStatus(false);
    }
  }

  if (loadError) return <TaskLoadError error={loadError} />;

  if (!task) {
    return (
      <div className="container">
        <div className="state-block">
          <span className="spinner" /> &nbsp;Loading task…
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2 className="page-title">Task details</h2>
        </div>
      </div>

      <div className="table-wrap">
        <table className="task-view-table">
          <tbody>
            <tr>
              <th>Title</th>
              <td>{task.title}</td>
            </tr>
            <tr>
              <th>Description</th>
              <td>{task.description || "—"}</td>
            </tr>
            <tr>
              <th>Due date</th>
              <td>{task.dueDate}</td>
            </tr>
            <tr>
              <th>Status</th>
              <td>
                <span
                  className={`badge ${
                    task.completed ? "badge-success" : "badge-pending"
                  }`}
                >
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="row-actions" style={{ marginTop: "20px" }}>
        <button className="btn btn-secondary" onClick={checkStatus} disabled={checkingStatus}>
          {checkingStatus ? "Checking…" : "Check reminder status"}
        </button>

        <button className="btn btn-secondary" onClick={() => navigate("/tasks")}>
          Back to tasks
        </button>
      </div>

      {status && (
        <div className="notification-bar info" style={{ marginTop: "20px" }}>
          <strong>Reminder status:</strong> {status}
        </div>
      )}
    </div>
  );
}
