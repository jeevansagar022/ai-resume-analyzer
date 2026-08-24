import { Outlet, Link } from 'react-router-dom';
import { FiZap } from 'react-icons/fi';
import './AuthLayout.css';

function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-bg-effects">
        <div className="auth-bg-orb auth-bg-orb-1"></div>
        <div className="auth-bg-orb auth-bg-orb-2"></div>
        <div className="auth-bg-orb auth-bg-orb-3"></div>
      </div>
      <div className="auth-container">
        <div className="auth-brand">
          <Link to="/" className="auth-logo">
            <span className="auth-logo-icon" style={{ color: 'var(--primary-400)', display: 'flex' }}><FiZap /></span>
            <span className="auth-logo-text">ResumeAI</span>
          </Link>
        </div>
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
