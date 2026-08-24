import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analysisService } from '../services/analysisService';
import { useToast } from '../hooks/useToast';

function AnalysisHistory() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetchAnalyses();
  }, []);

  const fetchAnalyses = async () => {
    try {
      const res = await analysisService.getAnalyses();
      setAnalyses(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch analyses');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) return;
    
    try {
      await analysisService.deleteAnalysis(id);
      setAnalyses(analyses.filter(a => a._id !== id));
      toast.success('Analysis deleted');
    } catch (error) {
      toast.error('Failed to delete analysis');
    }
  };

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '200px' }}></div></div>;
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header page-header-flex">
        <div>
          <h1 className="page-title">Analysis History</h1>
          <p className="page-subtitle">View past AI resume matching results</p>
        </div>
        <Link to="/analysis" className="btn btn-primary">
          + New Analysis
        </Link>
      </div>

      {analyses.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-state-icon">📋</div>
          <h3 className="empty-state-title">No analyses found</h3>
          <p className="empty-state-text">Run your first AI resume analysis against a job description.</p>
          <Link to="/analysis" className="btn btn-primary">New Analysis</Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Candidate (Resume)</th>
                <th>Job Description</th>
                <th>Match Score</th>
                <th>Recommendation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {analyses.map(analysis => {
                let recColor = 'var(--danger-500)';
                if (analysis.finalScore >= 70) recColor = 'var(--success-500)';
                else if (analysis.finalScore >= 55) recColor = 'var(--warning-500)';

                return (
                  <tr key={analysis._id}>
                    <td>{new Date(analysis.createdAt).toLocaleDateString()}</td>
                    <td style={{ fontWeight: 600 }}>{analysis.resumeId?.fileName || 'Deleted'}</td>
                    <td>{analysis.jobId?.title || 'Deleted'}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '40px', height: '4px', background: 'var(--bg-glass)', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${analysis.finalScore}%`, background: recColor }}></div>
                        </div>
                        <span style={{ fontWeight: 600, color: recColor }}>{analysis.finalScore}%</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ color: recColor, fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                        {analysis.recommendation}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link to={`/analysis/${analysis._id}`} className="btn btn-secondary btn-sm">
                          View
                        </Link>
                        <button 
                          onClick={() => handleDelete(analysis._id)}
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--danger-500)' }}
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AnalysisHistory;
