import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const login = (data) => api.post('/api/auth/login', data);
export const register = (data) => api.post('/api/auth/register', data);

// Reports
export const getReports = () => api.get('/api/reports');
export const getReport = (id) => api.get(`/api/reports/${id}`);
export const createReport = (data) => api.post('/api/reports', data);
export const updateReport = (id, data) => api.put(`/api/reports/${id}`, data);

// Misc
export const getRooms = (type) => api.get(`/api/rooms${type ? `?type=${type}` : ''}`);
export const getBuildings = () => api.get('/api/buildings');
export const getStats = () => api.get('/api/stats');
export const getUsers = () => api.get('/api/users');
export const getNotifications = () => api.get('/api/notifications');

export default api;