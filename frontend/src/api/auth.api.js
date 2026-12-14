import api from './axios';

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  googleLogin: (payload) => api.post('/auth/google', payload),
  me: () => api.get('/auth/me'),
};