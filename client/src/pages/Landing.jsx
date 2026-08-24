import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FiZap, FiFileText, FiTarget, FiPieChart, FiStar, FiLock, FiList } from 'react-icons/fi';
import './Landing.css';

function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing">
      {/* Background Effects */}
      <div className="landing-bg">
        <div className="landing-orb landing-orb-1"></div>
        <div className="landing-orb landing-orb-2"></div>
        <div className="landing-orb landing-orb-3"></div>
        <div className="landing-grid"></div>
      </div>

      {/* Navbar */}
      <nav className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand">
            <span className="landing-brand-icon" style={{ color: 'var(--primary-400)', display: 'flex' }}><FiZap /></span>
            <span className="landing-brand-text">ResumeAI</span>
          </Link>
          <div className="landing-nav-links">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-hero-content">
          <div className="landing-badge">
            <span className="landing-badge-dot"></span>
            AI-Powered Resume Analysis
          </div>
          <h1 className="landing-title">
            Match Resumes to Jobs
            <br />
            <span className="landing-title-gradient">with AI Intelligence</span>
          </h1>
          <p className="landing-subtitle">
            Upload resumes, paste job descriptions, and get instant AI-powered analysis
            with match scores, skill gaps, and hiring recommendations.
          </p>
          <div className="landing-actions">
            <Link to="/register" className="btn btn-primary btn-lg">
              Start Analyzing →
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              Sign In
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="landing-stats">
          <div className="landing-stat">
            <span className="landing-stat-value">AI</span>
            <span className="landing-stat-label">Gemini Powered</span>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat">
            <span className="landing-stat-value">5</span>
            <span className="landing-stat-label">Score Dimensions</span>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat">
            <span className="landing-stat-value">100%</span>
            <span className="landing-stat-label">Transparent</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <div className="landing-features-grid">
          <div className="landing-feature card">
            <div className="landing-feature-icon"><FiFileText style={{ color: 'var(--primary-400)' }} /></div>
            <h3 className="landing-feature-title">Smart Resume Parsing</h3>
            <p className="landing-feature-desc">
              Upload PDF resumes and let AI extract skills, experience, education,
              projects, and more into structured data.
            </p>
          </div>
          <div className="landing-feature card">
            <div className="landing-feature-icon"><FiTarget style={{ color: 'var(--success-500)' }} /></div>
            <h3 className="landing-feature-title">Intelligent Matching</h3>
            <p className="landing-feature-desc">
              Compare resumes against job descriptions with AI that understands
              semantic skill equivalence and relevance.
            </p>
          </div>
          <div className="landing-feature card">
            <div className="landing-feature-icon"><FiPieChart style={{ color: 'var(--warning-500)' }} /></div>
            <h3 className="landing-feature-title">Transparent Scoring</h3>
            <p className="landing-feature-desc">
              Get weighted scores across skills, experience, education, projects,
              and job relevance — never a black box.
            </p>
          </div>
          <div className="landing-feature card">
            <div className="landing-feature-icon"><FiStar style={{ color: 'var(--warning-500)' }} /></div>
            <h3 className="landing-feature-title">Actionable Insights</h3>
            <p className="landing-feature-desc">
              See matched skills, gaps, strengths, weaknesses, and AI-generated
              improvement suggestions for every candidate.
            </p>
          </div>
          <div className="landing-feature card">
            <div className="landing-feature-icon"><FiLock style={{ color: 'var(--primary-400)' }} /></div>
            <h3 className="landing-feature-title">Secure & Private</h3>
            <p className="landing-feature-desc">
              All data is stored securely. API keys never reach the browser.
              Your resumes and analyses are yours alone.
            </p>
          </div>
          <div className="landing-feature card">
            <div className="landing-feature-icon"><FiList style={{ color: 'var(--success-500)' }} /></div>
            <h3 className="landing-feature-title">Analysis History</h3>
            <p className="landing-feature-desc">
              All analyses are saved and searchable. Compare candidates,
              revisit results, and track your hiring pipeline.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>
          Built with MERN Stack + Google Gemini AI •{' '}
          AI Resume Analyzer &amp; Intelligent Job Matching System
        </p>
      </footer>
    </div>
  );
}

export default Landing;
