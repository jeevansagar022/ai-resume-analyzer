import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resumeService } from '../services/resumeService';
import { useToast } from '../hooks/useToast';

function Resumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await resumeService.getResumes();
      setResumes(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch resumes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    
    try {
      await resumeService.deleteResume(id);
      setResumes(resumes.filter(r => r._id !== id));
      toast.success('Resume deleted');
    } catch (error) {
      toast.error('Failed to delete resume');
    }
  };

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '200px' }}></div></div>;
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header page-header-flex">
        <div>
          <h1 className="page-title">My Resumes</h1>
          <p className="page-subtitle">Manage your uploaded resumes</p>
        </div>
        <Link to="/resumes/upload" className="btn btn-primary">
          + Upload Resume
        </Link>
      </div>

      {resumes.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-state-icon">📄</div>
          <h3 className="empty-state-title">No resumes found</h3>
          <p className="empty-state-text">Upload a resume to start analyzing candidates.</p>
          <Link to="/resumes/upload" className="btn btn-primary">Upload Resume</Link>
        </div>
      ) : (
        <div className="grid grid-3">
          {resumes.map(resume => (
            <div key={resume._id} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2rem' }}>📄</div>
                <div style={{ overflow: 'hidden' }}>
                  <h3 style={{ fontWeight: 600, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                    {resume.fileName}
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(resume.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <Link to={`/resumes/${resume._id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                  View
                </Link>
                <button 
                  onClick={() => handleDelete(resume._id)}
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

export default Resumes;
