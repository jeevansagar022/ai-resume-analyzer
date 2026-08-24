import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeService } from '../services/resumeService';
import { useToast } from '../hooks/useToast';
import FileUpload from '../components/FileUpload';

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const navigate = useNavigate();
  const toast = useToast();

  const handleUpload = async () => {
    if (!file) return;
    
    const formData = new FormData();
    formData.append('resume', file);
    
    setUploading(true);
    setProgress(0);
    
    try {
      await resumeService.uploadResume(formData, (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        setProgress(percentCompleted);
      });
      
      toast.success('Resume uploaded and parsed successfully!');
      navigate('/resumes');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload resume');
      setFile(null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Upload Resume</h1>
        <p className="page-subtitle">
          Upload a PDF resume to extract text and analyze skills.
        </p>
      </div>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        {!file ? (
          <FileUpload onFileSelect={setFile} accept=".pdf" maxMb={10} />
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-lg font-bold mb-2">{file.name}</h3>
            <p className="text-sm text-gray-400 mb-6">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
            
            {uploading ? (
              <div style={{ marginTop: '1rem' }}>
                <div style={{ 
                  width: '100%', 
                  height: '8px', 
                  background: 'var(--bg-glass)', 
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${progress}%`,
                    background: 'var(--primary-500)',
                    transition: 'width 0.3s ease'
                  }}></div>
                </div>
                <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  Uploading... {progress}%
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setFile(null)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleUpload}
                >
                  Upload & Parse
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeUpload;
