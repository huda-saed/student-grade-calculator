import { getClassStats } from "../utils/grades.js";

// Four summary cards at the top of the dashboard
export default function StatCards({ students }) {
  const stats = getClassStats(students);
  const hasStudents = stats.count > 0;

  return (
    <section className="stats" aria-label="Class summary">
      <div className="stat-card">
        <span className="stat-label">Students</span>
        <span className="stat-value">{stats.count}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Class average</span>
        <span className="stat-value">{hasStudents ? stats.classAverage.toFixed(1) : "–"}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Pass rate</span>
        <span className="stat-value">{hasStudents ? `${Math.round(stats.passRate)}%` : "–"}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Top student</span>
        <span className="stat-value stat-name">{hasStudents ? stats.topStudent : "–"}</span>
      </div>
    </section>
  );
}
