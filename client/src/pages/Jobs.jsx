import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { useToast } from '../hooks/useToast';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await jobService.getJobs();
      setJobs(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    
    try {
      await jobService.deleteJob(id);
      setJobs(jobs.filter(j => j._id !== id));
      toast.success('Job deleted');
    } catch (error) {
      toast.error('Failed to delete job');
    }
  };

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '200px' }}></div></div>;
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header page-header-flex">
        <div>
          <h1 className="page-title">Jobs</h1>
          <p className="page-subtitle">Manage your job descriptions</p>
        </div>
        <Link to="/jobs/create" className="btn btn-primary">
          + Create Job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-state-icon">💼</div>
          <h3 className="empty-state-title">No jobs found</h3>
          <p className="empty-state-text">Create a job description to start matching against resumes.</p>
          <Link to="/jobs/create" className="btn btn-primary">Create Job</Link>
        </div>
      ) : (
        <div className="grid grid-3">
          {jobs.map(job => (
            <div key={job._id} className="card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{job.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                {job.company} {job.location && `• ${job.location}`}
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <span className="badge badge-primary">{job.employmentType}</span>
                {job.requiredExperience && (
                  <span className="badge badge-secondary">{job.requiredExperience}</span>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/jobs/${job._id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                  View
                </Link>
                <button 
                  onClick={() => handleDelete(job._id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Jobs;
