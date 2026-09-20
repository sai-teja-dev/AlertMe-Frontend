import { useEffect, useState } from "react";
import API from "../api/api";
import TaskList from "../components/TaskList";

export default function TaskListPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadTasks() {
    API.get("/tasks/list")
      .then((res) => setTasks(res.data))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function deleteTask(id) {
    API.delete(`/tasks/delete/${id}`).then(loadTasks);
  }

  function completeTask(id) {
    API.put(`/tasks/complete/${id}`).then(loadTasks);
  }

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2 className="page-title">All tasks</h2>
          <p className="page-subtitle">Everything you're tracking, in one place.</p>
        </div>
      </div>

      {loading ? (
        <div className="state-block">
          <span className="spinner" /> &nbsp;Loading tasks…
        </div>
      ) : (
        <TaskList tasks={tasks} onDelete={deleteTask} onComplete={completeTask} />
      )}
    </div>
  );
}
