import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://winter-internship-4fwc.vercel.app',
});

export default api;