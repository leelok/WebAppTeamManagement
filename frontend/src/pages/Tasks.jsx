import React, { useState, useEffect } from 'react';
import { taskAPI, projectAPI, userAPI } from '../services/api';

export default function Tasks({ user }) {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [filterProject, setFilterProject] = useState('all');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    projectId: '',
    dueDate: '',
    assignedUserId: '',
    status: 'TO_DO',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksRes, projectsRes, usersRes] = await Promise.all([
        taskAPI.getAllTasks(),
        projectAPI.getAllProjects(),
        userAPI.getAllUsers(),
      ]);
      setTasks(tasksRes.data);
      setProjects(projectsRes.data);
      setUsers(usersRes.data);
      if (projectsRes.data.length > 0) {
        setFormData((prev) => ({ ...prev, projectId: projectsRes.data[0].id }));
      }
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const taskData = {
        ...formData,
        projectId: parseInt(formData.projectId),
        assignedUserId: formData.assignedUserId ? parseInt(formData.assignedUserId) : null,
      };

      if (editingId) {
        await taskAPI.updateTask(editingId, taskData);
      } else {
        await taskAPI.createTask(taskData);
      }

      setFormData({
        title: '',
        description: '',
        projectId: projects[0]?.id || '',
        dueDate: '',
        assignedUserId: '',
        status: 'TO_DO',
      });
      setShowForm(false);
      setEditingId(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save task');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await taskAPI.deleteTask(id);
        fetchData();
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await taskAPI.updateTaskStatus(id, status);
      fetchData();
    } catch (err) {
      setError('Failed to update task status');
    }
  };

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description || '',
      projectId: task.project?.id || '',
      dueDate: task.dueDate,
      assignedUserId: task.assignedUser?.id || '',
      status: task.status,
    });
    setEditingId(task.id);
    setShowForm(true);
  };

  const filteredTasks =
    filterProject === 'all'
      ? tasks
      : tasks.filter((task) => task.project?.id === parseInt(filterProject));

  if (loading) {
    return <div className="text-center mt-4"><div className="spinner"></div></div>;
  }

  return (
    <div className="container mt-4">
      <div className="flex-between mb-4">
        <h1>Tasks</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
          }}
        >
          {showForm ? '✕ Cancel' : '+ New Task'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card mb-4">
          <h2 className="card-title">{editingId ? 'Edit' : 'Create'} Task</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Task Title</label>
              <input
                type="text"
                className="form-control"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                className="form-control"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>

            <div className="grid">
              <div className="form-group">
                <label>Project</label>
                <select
                  className="form-control"
                  value={formData.projectId}
                  onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                  required
                >
                  <option value="">Select a project</option>
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id}>
                      {proj.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Assign To</label>
                <select
                  className="form-control"
                  value={formData.assignedUserId}
                  onChange={(e) => setFormData({ ...formData, assignedUserId: e.target.value })}
                >
                  <option value="">Unassigned</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.username}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid">
              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  className="form-control"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="TO_DO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-secondary">
              {editingId ? 'Update Task' : 'Create Task'}
            </button>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="card mb-4">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Filter by Project</label>
          <select
            className="form-control"
            value={filterProject}
            onChange={(e) => setFilterProject(e.target.value)}
          >
            <option value="all">All Projects</option>
            {projects.map((proj) => (
              <option key={proj.id} value={proj.id}>
                {proj.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tasks Table */}
      {filteredTasks.length > 0 ? (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Project</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.project?.name}</td>
                  <td>{task.assignedUser?.username || 'Unassigned'}</td>
                  <td>
                    {task.dueDate}
                    {task.isOverdue && <span style={{ color: '#ef4444', marginLeft: '0.5rem' }}>⚠️ Overdue</span>}
                  </td>
                  <td>
                    <select
                      className="form-control"
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      style={{ width: '120px' }}
                    >
                      <option value="TO_DO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn btn-small btn-outline"
                      onClick={() => handleEdit(task)}
                      style={{ marginRight: '0.5rem' }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(task.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card text-center mt-4">
          <p>No tasks yet. Create one to get started!</p>
        </div>
      )}
    </div>
  );
}
