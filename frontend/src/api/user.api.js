import api from './axios';

export const userApi = {
  updateProfile: (payload) => api.put('/users/profile', payload),
  updateProfileWithPic: (formData) =>
    api.put('/users/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateSettings: (payload) => api.put('/users/settings', payload),
  deleteAccount: () => api.delete('/users/account'),
};