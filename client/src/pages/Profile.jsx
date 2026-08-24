import { useAuth } from '../hooks/useAuth';

function Profile() {
  const { user } = useAuth();

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="page-subtitle">Manage your account details</p>
      </div>

      <div className="card" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 800,
            color: 'white'
          }}>
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user?.name}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{user?.role === 'admin' ? 'Administrator' : 'Recruiter / User'}</p>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">Full Name</label>
          <input type="text" className="form-input" value={user?.name || ''} disabled />
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">Email Address</label>
          <input type="email" className="form-input" value={user?.email || ''} disabled />
        </div>
        
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '1.5rem' }}>
          Note: Account updates are disabled in this demo version.
        </p>
      </div>
    </div>
  );
}

export default Profile;
