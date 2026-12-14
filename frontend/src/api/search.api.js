import api from './axios';

export const searchApi = {
  search: (q, type = 'all') => api.get('/search', { params: { q, type } }),
};