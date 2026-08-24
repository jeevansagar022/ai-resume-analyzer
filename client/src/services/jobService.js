import api from './api';

export const jobService = {
  createJob: (data) => api.post('/jobs', data),
  getJobs: () => api.get('/jobs'),
  getJob: (id) => api.get(`/jobs/${id}`),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
};
