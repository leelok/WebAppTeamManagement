import React, { useState, useEffect } from 'react';
import { dashboardAPI, taskAPI, projectAPI, userAPI } from '../services/api';

export default function Dashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [overdueTasks, setOverdueTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, overdueRes] = await Promise.all([
        dashboardAPI.getStats(),
        dashboardAPI.getOverdueTasks(),
      ]);
      setStats(statsRes.data);
      setOverdueTasks(overdueRes.data);
    } catch (err) {
      setError('Failed to fetch dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-4"><div className="spinner"></div></div>;
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Dashboard</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Statistics */}
      <div className="grid">
        <div className="stat-card">
          <div className="stat-label">Total Tasks</div>
          <div className="stat-value">{stats?.totalTasks || 0}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completed Tasks</div>
          <div className="stat-value" style={{ color: '#10b981' }}>
            {stats?.completedTasks || 0}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Progress</div>
          <div className="stat-value" style={{ color: '#f59e0b' }}>
            {stats?.tasksInProgress || 0}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">To Do</div>
          <div className="stat-value" style={{ color: '#3b82f6' }}>
            {stats?.tasksToDo || 0}
          </div>
        </div>
      </div>

      <div className="grid">
        <div className="stat-card">
          <div className="stat-label">Projects</div>
          <div className="stat-value">{stats?.totalProjects || 0}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Team Members</div>
          <div className="stat-value">{stats?.totalUsers || 0}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Overdue Tasks</div>
          <div className="stat-value" style={{ color: '#ef4444' }}>
            {stats?.overdueTasks || 0}
          </div>
        </div>
      </div>

      {/* Overdue Tasks */}
      {overdueTasks.length > 0 && (
        <div className="card mt-4">
          <h2 className="card-title">⚠️ Overdue Tasks</h2>
          <table className="table mt-2">
            <thead>
              <tr>
                <th>Title</th>
                <th>Project</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {overdueTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.project?.name || 'N/A'}</td>
                  <td>{task.dueDate}</td>
                  <td>
                    <span className="badge badge-danger">{task.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
