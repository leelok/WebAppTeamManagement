import React, { useState, useEffect } from 'react';
import { projectAPI } from '../services/api';

export default function Projects({ user }) {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectAPI.getAllProjects();
      setProjects(response.data);
    } catch (err) {
      setError('Failed to fetch projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const projectData = {
        ...formData,
        ownerId: user.id,
      };

      if (editingId) {
        await projectAPI.updateProject(editingId, formData);
      } else {
        await projectAPI.createProject(projectData);
      }

      setFormData({ name: '', description: '' });
      setShowForm(false);
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save project');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await projectAPI.deleteProject(id);
        fetchProjects();
      } catch (err) {
        setError('Failed to delete project');
      }
    }
  };

  const handleEdit = (project) => {
    setFormData({ name: project.name, description: project.description });
    setEditingId(project.id);
    setShowForm(true);
  };

  if (loading) {
    return <div className="text-center mt-4"><div className="spinner"></div></div>;
  }

  return (
    <div className="container mt-4">
      <div className="flex-between mb-4">
        <h1>Projects</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({ name: '', description: '' });
          }}
        >
          {showForm ? '✕ Cancel' : '+ New Project'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card mb-4">
          <h2 className="card-title">{editingId ? 'Edit' : 'Create New'} Project</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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

            <button type="submit" className="btn btn-secondary">
              {editingId ? 'Update Project' : 'Create Project'}
            </button>
          </form>
        </div>
      )}

      <div className="grid">
        {projects.map((project) => (
          <div className="card" key={project.id}>
            <h3 className="card-title">{project.name}</h3>
            <p>{project.description}</p>
            <small>Created by: {project.owner?.username}</small>
            <div className="flex mt-3">
              <button
                className="btn btn-small btn-outline"
                onClick={() => handleEdit(project)}
              >
                Edit
              </button>
              <button
                className="btn btn-small btn-danger"
                onClick={() => handleDelete(project.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !showForm && (
        <div className="card text-center mt-4">
          <p>No projects yet. Create one to get started!</p>
        </div>
      )}
    </div>
  );
}
