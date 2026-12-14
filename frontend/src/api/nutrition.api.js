import api from './axios';

export const nutritionApi = {
  list: (params) => api.get('/nutrition', { params }),
  get: (id) => api.get(`/nutrition/${id}`),
  create: (payload) => api.post('/nutrition', payload),
  update: (id, payload) => api.put(`/nutrition/${id}`, payload),
  remove: (id) => api.delete(`/nutrition/${id}`),
};