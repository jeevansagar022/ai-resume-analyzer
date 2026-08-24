import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { useToast } from '../hooks/useToast';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data.data);
      } catch (error) {
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [toast]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
          {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: '120px' }}></div>)}
        </div>
        <div className="skeleton" style={{ height: '400px' }}></div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header page-header-flex">
        <div>
          <h1 className="page-title">Welcome back, {user?.name.split(' ')[0]}</h1>
          <p className="page-subtitle">Here's an overview of your AI recruiting activity</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/resumes/upload" className="btn btn-secondary">Upload Resume</Link>
          <Link to="/analysis" className="btn btn-primary">New Analysis</Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
        <div className="card card-glow" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Total Resumes</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-400)' }}>{stats?.totalResumes || 0}</div>
        </div>
        <div className="card card-glow" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Job Descriptions</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success-500)' }}>{stats?.totalJobs || 0}</div>
        </div>
        <div className="card card-glow" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>AI Analyses Run</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--warning-500)' }}>{stats?.totalAnalyses || 0}</div>
        </div>
        <div className="card card-glow" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Average Score</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white' }}>{stats?.avgScore || 0}%</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Recent Analyses</h2>
          <Link to="/analysis/history" style={{ fontSize: '0.875rem', color: 'var(--primary-400)', fontWeight: 600 }}>View All →</Link>
        </div>

        {stats?.recentAnalyses?.length === 0 ? (
          <div className="empty-state">
            <p>No analyses run yet.</p>
            <Link to="/analysis" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>Run First Analysis</Link>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Match Score</th>
                  <th>Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentAnalyses?.map(analysis => {
                  let recColor = 'var(--danger-500)';
                  if (analysis.finalScore >= 70) recColor = 'var(--success-500)';
                  else if (analysis.finalScore >= 55) recColor = 'var(--warning-500)';

                  return (
                    <tr key={analysis._id}>
                      <td>{new Date(analysis.createdAt).toLocaleDateString()}</td>
                      <td style={{ fontWeight: 600 }}>
                        <Link to={`/resumes/${analysis.resumeId?._id}`} style={{ color: 'inherit' }}>
                          {analysis.resumeId?.fileName || 'Deleted'}
                        </Link>
                      </td>
                      <td>
                        <Link to={`/jobs/${analysis.jobId?._id}`} style={{ color: 'inherit' }}>
                          {analysis.jobId?.title || 'Deleted'}
                        </Link>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div style={{ width: '40px', height: '4px', background: 'var(--bg-glass)', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${analysis.finalScore}%`, background: recColor }}></div>
                          </div>
                          <span style={{ fontWeight: 600, color: recColor }}>{analysis.finalScore}%</span>
                        </div>
                      </td>
                      <td>
                        <Link to={`/analysis/${analysis._id}`} style={{ display: 'inline-flex', padding: '0.25rem 0.5rem', background: 'var(--bg-glass)', borderRadius: '0.25rem', color: recColor, fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>
                          {analysis.recommendation} →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
