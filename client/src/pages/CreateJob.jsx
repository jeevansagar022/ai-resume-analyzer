import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { useToast } from '../hooks/useToast';

function CreateJob() {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    requiredExperience: '',
    location: '',
    employmentType: 'Full-time',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await jobService.createJob(formData);
      toast.success('Job description created successfully!');
      navigate('/jobs');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/jobs" className="btn btn-secondary">← Back</Link>
        <div>
          <h1 className="page-title" style={{ marginBottom: 0 }}>Create Job Description</h1>
          <p className="page-subtitle">Add a new job to match against resumes</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Job Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                className="form-input"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                className="form-input"
                value={formData.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="requiredExperience">Required Exp.</label>
              <input
                type="text"
                id="requiredExperience"
                name="requiredExperience"
                className="form-input"
                placeholder="e.g. 2 years"
                value={formData.requiredExperience}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                className="form-input"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="employmentType">Type</label>
              <select
                id="employmentType"
                name="employmentType"
                className="form-input"
                value={formData.employmentType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Job Description *</label>
            <textarea
              id="description"
              name="description"
              className="form-input form-textarea"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Paste the full job description here..."
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <Link to="/jobs" className="btn btn-secondary">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Job'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateJob;
