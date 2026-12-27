import { Link } from "react-router-dom";

export default function TaskLoadError({ error }) {
  const missing = error.response?.status === 404;
  return (
    <div className="container">
      <div className="state-block">
        <h3>{missing ? "Task not found" : "This task couldn't be loaded"}</h3>
        <p>{missing ? "It may have been deleted." : "Please try again in a moment."}</p>
        <Link to="/tasks" className="btn btn-primary">Back to tasks</Link>
      </div>
    </div>
  );
}
