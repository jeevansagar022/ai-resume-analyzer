import { useState, useRef } from 'react';
import './FileUpload.css';

function FileUpload({ onFileSelect, accept, maxMb = 10 }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const validateFile = (file) => {
    setError('');
    if (!file) return false;

    // Check size
    if (file.size > maxMb * 1024 * 1024) {
      setError(`File size must be less than ${maxMb}MB`);
      return false;
    }

    // Check type if accept is provided (e.g. '.pdf')
    if (accept && !file.name.toLowerCase().endsWith(accept.replace('.', ''))) {
      setError(`Only ${accept} files are allowed`);
      return false;
    }

    return true;
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        onFileSelect(file);
      }
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        onFileSelect(file);
      }
    }
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-upload-zone ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <div className="file-upload-icon">📄</div>
        <p className="file-upload-text">
          Drag &amp; drop your resume here, or <span>browse</span>
        </p>
        <p className="file-upload-hint">
          Supported format: {accept ? accept.toUpperCase() : 'Any'} (Max {maxMb}MB)
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="file-upload-input"
        />
      </div>
      {error && <div className="file-upload-error">{error}</div>}
    </div>
  );
}

export default FileUpload;
