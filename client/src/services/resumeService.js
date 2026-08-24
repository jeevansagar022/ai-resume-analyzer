import api from './api';

export const resumeService = {
  uploadResume: (formData, onUploadProgress) => 
    api.post('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    }),
  
  getResumes: () => api.get('/resumes'),
  
  getResume: (id) => api.get(`/resumes/${id}`),
  
  deleteResume: (id) => api.delete(`/resumes/${id}`),
};
