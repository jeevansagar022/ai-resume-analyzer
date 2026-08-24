import api from './api';

export const analysisService = {
  createAnalysis: (data) => api.post('/analysis', data),
  getAnalyses: () => api.get('/analysis'),
  getAnalysis: (id) => api.get(`/analysis/${id}`),
  deleteAnalysis: (id) => api.delete(`/analysis/${id}`),
};
