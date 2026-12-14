import api from './axios';

const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};

export const exportApi = {
  workoutsCSV: async () => {
    const { data } = await api.get('/export/workouts.csv', { responseType: 'blob' });
    downloadBlob(data, 'workouts.csv');
  },
  nutritionCSV: async () => {
    const { data } = await api.get('/export/nutrition.csv', { responseType: 'blob' });
    downloadBlob(data, 'nutrition.csv');
  },
  progressCSV: async () => {
    const { data } = await api.get('/export/progress.csv', { responseType: 'blob' });
    downloadBlob(data, 'progress.csv');
  },
  reportPDF: async () => {
    const { data } = await api.get('/export/report.pdf', { responseType: 'blob' });
    downloadBlob(data, 'fitness-report.pdf');
  },
};