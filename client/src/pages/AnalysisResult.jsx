import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { analysisService } from '../services/analysisService';
import { useToast } from '../hooks/useToast';

// Component for circular progress score
function ScoreCircle({ score, size = 120, strokeWidth = 10, label = "Match" }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  
  let color = 'var(--danger-500)';
  if (score >= 70) color = 'var(--success-500)';
  else if (score >= 55) color = 'var(--warning-500)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--bg-glass)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', 
          justifyContent: 'center', fontSize: size * 0.25, fontWeight: 'bold'
        }}>
          {score}%
        </div>
      </div>
      <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</div>
    </div>
  );
}

function ScoreBar({ score, label }) {
  let color = 'var(--danger-500)';
  if (score >= 70) color = 'var(--success-500)';
  else if (score >= 55) color = 'var(--warning-500)';

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
        <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{score}%</span>
      </div>
      <div style={{ width: '100%', height: '8px', background: 'var(--bg-glass)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${score}%`, background: color, transition: 'width 1s ease-in-out' }}></div>
      </div>
    </div>
  );
}

function AnalysisResult() {
  const { id } = useParams();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await analysisService.getAnalysis(id);
        setAnalysis(res.data.data);
      } catch (error) {
        toast.error('Failed to load analysis results');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id, toast]);

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '600px' }}></div></div>;
  }

  if (!analysis) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h2>Analysis not found</h2>
          <Link to="/analysis/history" className="btn btn-primary mt-4">Back to History</Link>
        </div>
      </div>
    );
  }

  let recColor = 'var(--danger-500)';
  if (analysis.finalScore >= 70) recColor = 'var(--success-500)';
  else if (analysis.finalScore >= 55) recColor = 'var(--warning-500)';

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header page-header-flex">
        <div>
          <h1 className="page-title">Analysis Result</h1>
          <p className="page-subtitle">
            Resume: <span style={{ color: 'var(--text-primary)' }}>{analysis.resumeId?.fileName || 'Unknown'}</span> <br/>
            Job: <span style={{ color: 'var(--text-primary)' }}>{analysis.jobId?.title || 'Unknown'}</span>
          </p>
        </div>
        <Link to="/analysis/history" className="btn btn-secondary">All Analyses</Link>
      </div>

      <div className="grid grid-3" style={{ marginBottom: '2rem', alignItems: 'start' }}>
        {/* Main Score Card */}
        <div className="card card-glow" style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <ScoreCircle score={analysis.finalScore} size={160} strokeWidth={12} label="Overall Match" />
          
          <div style={{ marginTop: '2rem' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>AI Recommendation</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: recColor, textTransform: 'uppercase' }}>
              {analysis.recommendation}
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.5 }}>
              {analysis.recommendationReason}
            </p>
          </div>
        </div>

        {/* Score Breakdown Card */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Score Breakdown</h2>
          
          <ScoreBar score={analysis.skillScore} label="Technical Skills (40%)" />
          <ScoreBar score={analysis.experienceScore} label="Experience Match (25%)" />
          <ScoreBar score={analysis.educationScore} label="Education Match (10%)" />
          <ScoreBar score={analysis.projectScore} label="Project Relevance (15%)" />
          <ScoreBar score={analysis.jobRelevanceScore} label="Overall Job Relevance (10%)" />
          
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Experience Required vs Resume</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {analysis.experienceMatch ? '✅' : '❌'} {analysis.experienceReason || 'No reason provided'}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Education Match</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {analysis.educationMatch ? '✅' : '❌'} {analysis.educationReason || 'No reason provided'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        {/* Skills Analysis */}
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Skill Analysis</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--success-500)', marginBottom: '0.5rem' }}>Matched Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {analysis.matchedSkills?.length > 0 ? (
                analysis.matchedSkills.map((s, i) => <span key={i} className="badge badge-success">{s}</span>)
              ) : <span className="text-sm text-gray-500">None found</span>}
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--warning-500)', marginBottom: '0.5rem' }}>Partial / Related Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {analysis.partialSkills?.length > 0 ? (
                analysis.partialSkills.map((s, i) => <span key={i} className="badge badge-warning">{s}</span>)
              ) : <span className="text-sm text-gray-500">None found</span>}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--danger-500)', marginBottom: '0.5rem' }}>Missing Skills (Required by Job)</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {analysis.missingSkills?.length > 0 ? (
                analysis.missingSkills.map((s, i) => <span key={i} className="badge badge-danger">{s}</span>)
              ) : <span className="text-sm text-gray-500">None missing</span>}
            </div>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--success-500)' }}>Candidate Strengths</h2>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {analysis.strengths?.length > 0 ? (
                analysis.strengths.map((s, i) => <li key={i}>{s}</li>)
              ) : <li>No particular strengths identified.</li>}
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--danger-500)' }}>Candidate Weaknesses / Gaps</h2>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {analysis.weaknesses?.length > 0 ? (
                analysis.weaknesses.map((s, i) => <li key={i}>{s}</li>)
              ) : <li>No particular weaknesses identified.</li>}
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--primary-400)' }}>Improvement Suggestions</h2>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {analysis.improvementSuggestions?.length > 0 ? (
                analysis.improvementSuggestions.map((s, i) => <li key={i}>{s}</li>)
              ) : <li>None provided.</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalysisResult;
