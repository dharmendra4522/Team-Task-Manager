import axios from 'axios';

const apiUrl = (import.meta.env.VITE_API_URL || 'https://team-task-manager-api-s74b.onrender.com')
  .trim()
  .replace(/\/+$/, '');
const baseURL = /\/api$/i.test(apiUrl) ? apiUrl : `${apiUrl}/api`;

const api = axios.create({
  baseURL
});

// Add a request interceptor to include JWT token
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
