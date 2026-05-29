import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const Profile = () => {
  const [user, setUser] = useState({ name: '', email: '', phone: '' });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSave = (e) => {
    e.preventDefault();
    // Persist locally (backend sync could be added later)
    localStorage.setItem('user', JSON.stringify(user));
    setMessage('Profile saved locally.');
    setTimeout(() => setMessage(null), 3000);
  };

  const styles = {
    page: { minHeight: '100vh', background: '#f8fafc', paddingBottom: 40 },
    container: { maxWidth: 700, margin: '0 auto', padding: '40px 20px' },
    header: { marginBottom: 40 },
    title: { fontSize: 32, fontWeight: 700, margin: '0 0 8px 0', color: '#1e293b' },
    subtitle: { fontSize: 14, color: '#64748b', margin: 0 },
    card: { padding: 32, borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', background: 'white', borderTop: '4px solid #667eea' },
    row: { display: 'grid', gap: 20 },
    fieldGroup: { display: 'grid', gap: 8 },
    label: { fontSize: 14, fontWeight: 600, color: '#1e293b' },
    input: { padding: '12px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, fontFamily: 'inherit', transition: 'all 0.2s ease' },
    btn: { marginTop: 12, padding: '12px 24px', borderRadius: 8, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, transition: 'all 0.2s ease' },
    message: { marginTop: 16, padding: 12, borderRadius: 8, background: '#e0f2fe', color: '#0369a1', fontSize: 14, fontWeight: 500 }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>👤 Your Profile</h1>
          <p style={styles.subtitle}>Manage your personal information and settings</p>
        </div>
        <div style={styles.card}>
          <form onSubmit={handleSave} style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Full Name</label>
              <input 
                name="name" 
                value={user.name || ''} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="Enter your full name"
                onFocus={(e) => { e.target.style.borderColor = '#667eea'; e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email Address</label>
              <input 
                name="email" 
                type="email"
                value={user.email || ''} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="Enter your email address"
                onFocus={(e) => { e.target.style.borderColor = '#667eea'; e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Phone Number</label>
              <input 
                name="phone" 
                value={user.phone || ''} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="Enter your phone number"
                onFocus={(e) => { e.target.style.borderColor = '#667eea'; e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            <button 
              style={styles.btn} 
              type="submit"
              onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 16px rgba(102,126,234,0.3)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}
            >
              💾 Save Profile
            </button>
            {message && <div style={styles.message}>✓ {message}</div>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
