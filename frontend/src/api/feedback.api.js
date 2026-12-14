import api from './axios';

export const feedbackApi = {
  submit: (payload) => api.post('/feedback', payload),
};