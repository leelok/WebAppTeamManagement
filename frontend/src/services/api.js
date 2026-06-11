import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// User API
export const userAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (credentials) => api.post('/users/login', credentials),
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

// Project API
export const projectAPI = {
  createProject: (projectData) => api.post('/projects', projectData),
  getAllProjects: () => api.get('/projects'),
  getProjectById: (id) => api.get(`/projects/${id}`),
  getProjectsByOwner: (ownerId) => api.get(`/projects/owner/${ownerId}`),
  updateProject: (id, projectData) => api.put(`/projects/${id}`, projectData),
  deleteProject: (id) => api.delete(`/projects/${id}`),
};

// Task API
export const taskAPI = {
  createTask: (taskData) => api.post('/tasks', taskData),
  getAllTasks: () => api.get('/tasks'),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  getTasksByProject: (projectId) => api.get(`/tasks/project/${projectId}`),
  getTasksByUser: (userId) => api.get(`/tasks/user/${userId}`),
  getOverdueTasks: () => api.get('/tasks/overdue'),
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),
  updateTaskStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getOverdueTasks: () => api.get('/dashboard/overdue-tasks'),
  getCompletedTasks: () => api.get('/dashboard/completed-tasks'),
};

export default api;
