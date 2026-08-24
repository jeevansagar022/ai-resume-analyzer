import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeService } from '../services/resumeService';
import { jobService } from '../services/jobService';
import { analysisService } from '../services/analysisService';
import { useToast } from '../hooks/useToast';

function NewAnalysis() {
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  
  const [selectedResume, setSelectedResume] = useState('');
  const [selectedJob, setSelectedJob] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumesRes, jobsRes] = await Promise.all([
          resumeService.getResumes(),
          jobService.getJobs()
        ]);
        
        setResumes(resumesRes.data.data);
        setJobs(jobsRes.data.data);
      } catch (error) {
        toast.error('Failed to load data for analysis');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [toast]);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!selectedResume || !selectedJob) return;
    
    setAnalyzing(true);
    
    try {
      const res = await analysisService.createAnalysis({
        resumeId: selectedResume,
        jobId: selectedJob
      });
      
      toast.success('Analysis completed successfully!');
      navigate(`/analysis/${res.data.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '300px' }}></div></div>;
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">New AI Analysis</h1>
        <p className="page-subtitle">Match a candidate's resume against a job description</p>
      </div>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="form-group">
            <label className="form-label" htmlFor="resume">Select Resume</label>
            <select
              id="resume"
              className="form-input"
              value={selectedResume}
              onChange={(e) => setSelectedResume(e.target.value)}
              required
            >
              <option value="" disabled>-- Select a candidate resume --</option>
              {resumes.map(r => (
                <option key={r._id} value={r._id}>
                  {r.fileName} ({new Date(r.createdAt).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="job">Select Job Description</label>
            <select
              id="job"
              className="form-input"
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              required
            >
              <option value="" disabled>-- Select a job description --</option>
              {jobs.map(j => (
                <option key={j._id} value={j._id}>
                  {j.title} at {j.company}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <button 
              type="submit" 
              className="btn btn-primary btn-lg" 
              style={{ width: '100%' }}
              disabled={analyzing || !selectedResume || !selectedJob}
            >
              {analyzing ? (
                <>
                  <div className="spinner spinner-sm"></div>
                  Analyzing with AI... (This may take 10-30s)
                </>
              ) : (
                'Run AI Analysis'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default NewAnalysis;
