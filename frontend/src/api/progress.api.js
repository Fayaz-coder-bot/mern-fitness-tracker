import api from './axios';

export const progressApi = {
  list: (params) => api.get('/progress', { params }),
  get: (id) => api.get(`/progress/${id}`),
  create: (payload) => api.post('/progress', payload),
  update: (id, payload) => api.put(`/progress/${id}`, payload),
  remove: (id) => api.delete(`/progress/${id}`),
};