import api from './axios';

export const workoutApi = {
  list: (params) => api.get('/workouts', { params }),
  get: (id) => api.get(`/workouts/${id}`),
  create: (payload) => api.post('/workouts', payload),
  update: (id, payload) => api.put(`/workouts/${id}`, payload),
  remove: (id) => api.delete(`/workouts/${id}`),
};