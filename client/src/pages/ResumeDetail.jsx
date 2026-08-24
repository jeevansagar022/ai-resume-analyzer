import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resumeService } from '../services/resumeService';
import { useToast } from '../hooks/useToast';

function ResumeDetail() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await resumeService.getResume(id);
        setResume(res.data.data);
      } catch (error) {
        toast.error('Failed to load resume details');
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, [id, toast]);

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '400px' }}></div></div>;
  }

  if (!resume) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h2>Resume not found</h2>
          <Link to="/resumes" className="btn btn-primary mt-4">Back to Resumes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/resumes" className="btn btn-secondary">← Back</Link>
        <div>
          <h1 className="page-title" style={{ marginBottom: 0 }}>{resume.fileName}</h1>
          <p className="page-subtitle">Uploaded on {new Date(resume.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Extracted Text</h2>
          <div style={{ 
            background: 'var(--bg-glass)', 
            padding: '1rem', 
            borderRadius: '0.5rem',
            maxHeight: '500px',
            overflowY: 'auto',
            fontSize: '0.875rem',
            whiteSpace: 'pre-wrap',
            color: 'var(--text-secondary)'
          }}>
            {resume.originalText}
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>AI Parsed Data</h2>
          {resume.parsedData ? (
             <pre style={{
                background: 'var(--bg-glass)',
                padding: '1rem',
                borderRadius: '0.5rem',
                overflowX: 'auto',
                fontSize: '0.875rem'
             }}>
               {JSON.stringify(resume.parsedData, null, 2)}
             </pre>
          ) : (
            <div className="empty-state" style={{ padding: '2rem' }}>
              <p>Not parsed by AI yet.</p>
              <p className="text-sm text-gray-400 mt-2">AI parsing will be implemented in Phase 4.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResumeDetail;
