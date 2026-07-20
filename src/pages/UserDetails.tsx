import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

interface UserType {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  phone: string;
  address: string;
}

export const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        
        const response = await fetch(`https://api.freeapi.app/api/v1/public/randomusers/${id}`);
        
        let apiUser = null;

        if (response.ok) {
          const jsonResponse = await response.json();
          apiUser = jsonResponse.data;
        }

        if (!apiUser) {
          const fallbackRes = await fetch(`https://api.freeapi.app/api/v1/public/randomusers/user/random`);
          const fallbackJson = await fallbackRes.json();
          apiUser = fallbackJson.data;
        }

        if (!apiUser) {
          throw new Error('User profile could not be resolved.');
        }

        setUser({
          id: apiUser.login?.uuid || String(apiUser.id || id),
          name: `${apiUser.name?.first || ''} ${apiUser.name?.last || ''}`.trim() || 'Anonymous User',
          email: apiUser.email || 'No email provided',
          role: apiUser.role || 'User',
          avatar: apiUser.picture?.large || apiUser.picture?.medium || '',
          phone: apiUser.phone || 'No phone provided',
          address: `${apiUser.location?.city || ''}, ${apiUser.location?.country || ''}`.trim() || 'No address provided'
        });
      } catch (error) {
        console.error("Failed to resolve user profile:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUserProfile();
    }
  }, [id]);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>Loading user profile...</div>;
  }

  if (!user) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
        <p style={{ color: '#ef4444', marginBottom: '1rem' }}>User profile could not be resolved.</p>
        <Link to="/users" style={{ color: '#4f46e5', textDecoration: 'none', fontWeight: 500 }}>
          &larr; Back to User List
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      <Link to="/users" style={{ color: '#4f46e5', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, display: 'inline-block', marginBottom: '1.5rem' }}>
        &larr; Back to Users
      </Link>

      <div style={{ background: '#ffffff', padding: '2rem', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {user.avatar && (
            <img 
              src={user.avatar} 
              alt={user.name} 
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #e2e8f0' }} 
            />
          )}
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0, marginBottom: '0.25rem' }}>{user.name}</h2>
            <span style={{ fontSize: '0.85rem', padding: '0.2rem 0.6rem', background: '#f1f5f9', borderRadius: '6px', fontWeight: 500, color: '#475569' }}>
              {user.role}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', color: '#334155' }}>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Phone:</strong> {user.phone}</div>
          <div><strong>Address:</strong> {user.address}</div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;