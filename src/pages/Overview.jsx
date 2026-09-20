import { useEffect, useState } from "react";
import API from "../api/api";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import "../css/Overview.css";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Overview() {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/reports/overview")
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  function downloadCsv() {
    API.post("/reports/export", {}, { responseType: "blob" }).then((res) => {
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = "tasks_report.csv";
      link.click();
    });
  }

  const barData = {
    labels: ["Total", "Completed", "Pending"],
    datasets: [
      {
        label: "Tasks",
        data: [stats.total, stats.completed, stats.pending],
        backgroundColor: ["#2b5797", "#2f7d4f", "#a3620f"],
        borderRadius: 3,
      },
    ],
  };

  const pieData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [stats.completed, stats.pending],
        backgroundColor: ["#2f7d4f", "#a3620f"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { boxWidth: 12, font: { size: 12 } } } },
  };

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2 className="page-title">Overview</h2>
          <p className="page-subtitle">A summary of all your tasks.</p>
        </div>
        <button className="btn btn-secondary" onClick={downloadCsv}>
          Download CSV
        </button>
      </div>

      {loading ? (
        <div className="state-block">
          <span className="spinner" /> &nbsp;Loading overview…
        </div>
      ) : (
        <>
          <div className="overview-cards">
            <div className="stat-card total">
              <h3>Total tasks</h3>
              <span>{stats.total}</span>
            </div>
            <div className="stat-card completed">
              <h3>Completed</h3>
              <span>{stats.completed}</span>
            </div>
            <div className="stat-card pending">
              <h3>Pending</h3>
              <span>{stats.pending}</span>
            </div>
          </div>

          <div className="charts">
            <div className="chart-box">
              <h3>Tasks by status</h3>
              <div className="chart-canvas-wrap">
                <Bar data={barData} options={chartOptions} />
              </div>
            </div>

            <div className="chart-box">
              <h3>Completion split</h3>
              <div className="chart-canvas-wrap">
                <Pie data={pieData} options={chartOptions} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
