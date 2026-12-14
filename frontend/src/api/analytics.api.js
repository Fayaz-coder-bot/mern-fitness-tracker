import api from './axios';

export const analyticsApi = {
  workouts: (params) => api.get('/analytics/workouts', { params }),
  nutrition: (params) => api.get('/analytics/nutrition', { params }),
};