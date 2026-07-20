import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
  setUser: React.Dispatch<React.SetStateAction<any>>;
}

export const Login: React.FC<LoginProps> = ({ setUser }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation Check
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all standard validation parameters.');
      return;
    }

    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 800));

      const cleanEmail = email.trim();
      const rawPrefix = cleanEmail.split('@')[0];
      const capitalizedName = rawPrefix.charAt(0).toUpperCase() + rawPrefix.slice(1);

      localStorage.setItem('userEmail', cleanEmail);
      localStorage.setItem('userName', capitalizedName);
      localStorage.setItem('isAuthenticated', 'true');

      navigate('/dashboard');
      
      window.location.reload();

    } catch (err) {
      setError('Invalid system credentials. Please check your login configurations.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div className="login-card" style={{
        background: '#ffffff',
        padding: '2.5rem',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h2 style={{ 
          fontSize: '1.75rem', 
          fontWeight: 700, 
          color: '#0f172a', 
          margin: '0 0 0.5rem 0',
          letterSpacing: '-0.025em'
        }}>
          System Authentication
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.95rem', margin: '0 0 2rem 0' }}>
          Enter your login details to access.
        </p>

        {error && (
          <div style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fee2e2',
            color: '#dc2626',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            fontSize: '0.875rem',
            marginBottom: '1.25rem',
            fontWeight: 500
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              style={{
                padding: '0.65rem 0.875rem',
                fontSize: '0.95rem',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                outline: 'none',
                backgroundColor: '#f8fafc'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                padding: '0.65rem 0.875rem',
                fontSize: '0.95rem',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                outline: 'none',
                backgroundColor: '#f8fafc'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#4f46e5',
              color: '#ffffff',
              border: 'none',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'background-color 0.2s ease',
              marginTop: '0.5rem'
            }}
          >
            {loading ? 'Authenticating Profile...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;