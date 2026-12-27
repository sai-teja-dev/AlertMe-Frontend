import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API, { errorMessage } from "../api/api";
import TaskLoadError from "../components/TaskLoadError";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    API.get(`/tasks/${id}`).then((res) => setTask(res.data)).catch(setLoadError);
  }, [id]);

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

  function handleChange(e) {
    setTask({ ...task, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    API.put(`tasks/update`, task).then(() => {
      // API.put(`/tasks/update/${id}`, task).then(() => {
      alert("Task updated!");
      navigate("/");
    }).catch((err) => alert(errorMessage(err)));
  }

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2 className="page-title">Edit task</h2>
          <p className="page-subtitle">Update the details and save.</p>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={task.title}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={task.description}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="datetime-local"
            value={task.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button className="btn btn-primary">Save changes</button>
        </div>
      </form>
    </div>
  );
}
