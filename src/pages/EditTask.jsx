import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../api/api";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);

  useEffect(() => {
    API.get(`/tasks/${id}`).then((res) => setTask(res.data));
  }, [id]);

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
    });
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
