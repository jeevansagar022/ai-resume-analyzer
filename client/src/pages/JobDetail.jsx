import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { useToast } from '../hooks/useToast';

function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await jobService.getJob(id);
        setJob(res.data.data);
      } catch (error) {
        toast.error('Failed to load job details');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, toast]);

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '400px' }}></div></div>;
  }

  if (!job) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h2>Job not found</h2>
          <Link to="/jobs" className="btn btn-primary mt-4">Back to Jobs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/jobs" className="btn btn-secondary">← Back</Link>
        <div>
          <h1 className="page-title" style={{ marginBottom: 0 }}>{job.title}</h1>
          <p className="page-subtitle">
            {job.company} {job.location && `• ${job.location}`} • Added on {new Date(job.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <span className="badge badge-primary">{job.employmentType}</span>
          {job.requiredExperience && (
            <span className="badge badge-secondary">Experience: {job.requiredExperience}</span>
          )}
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Job Description</h2>
        <div style={{ 
          background: 'var(--bg-glass)', 
          padding: '1.5rem', 
          borderRadius: '0.75rem',
          fontSize: '0.95rem',
          lineHeight: 1.7,
          whiteSpace: 'pre-wrap',
          color: 'var(--text-secondary)'
        }}>
          {job.description}
        </div>
      </div>
    </div>
  );
}

export default JobDetail;
