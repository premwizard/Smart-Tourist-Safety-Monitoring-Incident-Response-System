import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <main style={{ fontFamily: 'Inter, Arial, sans-serif', minHeight: 'calc(100vh - 72px)', background: '#f8fafc' }}>
        {/* Hero Section */}
        <section style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 20px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '500px'
        }}>
          <div style={{ maxWidth: 1000, width: '100%', textAlign: 'center', color: 'white' }}>
            <h1 style={{ margin: '0 0 20px 0', fontSize: '48px', fontWeight: 800, letterSpacing: '-1px' }}>
              🛡️ Smart Tourist
            </h1>
            <p style={{ fontSize: '20px', marginBottom: 40, opacity: 0.95, lineHeight: 1.6 }}>
              Explore safely. Report incidents, view danger zones, and stay informed with AI-powered safety scoring.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                onClick={() => navigate('/dashboard')}
                style={{ 
                  padding: '14px 32px', 
                  fontSize: '16px', 
                  fontWeight: 600,
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '2px solid white',
                  borderRadius: 8,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                GET STARTED
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section style={{ padding: '80px 20px', background: '#f8fafc' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 700, marginBottom: 50, color: '#1e293b' }}>
              Why Smart Tourist?
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
              <div style={{ 
                padding: 32, 
                background: 'white', 
                borderRadius: 12, 
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📍</div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: 20, fontWeight: 700, color: '#1e293b' }}>
                  Live Location Tracking
                </h3>
                <p style={{ margin: 0, color: '#64748b', lineHeight: 1.6, fontSize: 14 }}>
                  Monitor your real-time location and stay aware of nearby danger zones with intelligent geofencing alerts.
                </p>
              </div>

              <div style={{ 
                padding: 32, 
                background: 'white', 
                borderRadius: 12, 
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: 20, fontWeight: 700, color: '#1e293b' }}>
                  Community Reports
                </h3>
                <p style={{ margin: 0, color: '#64748b', lineHeight: 1.6, fontSize: 14 }}>
                  Browse and contribute to community-reported danger zones. Get real-time safety ratings for different areas.
                </p>
              </div>

              <div style={{ 
                padding: 32, 
                background: 'white', 
                borderRadius: 12, 
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: 20, fontWeight: 700, color: '#1e293b' }}>
                  AI Safety Scoring
                </h3>
                <p style={{ margin: 0, color: '#64748b', lineHeight: 1.6, fontSize: 14 }}>
                  Get intelligent safety assessments powered by AI for personalized travel recommendations and alerts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions Section */}
        <section style={{ padding: '80px 20px', background: 'white' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 700, marginBottom: 50, color: '#1e293b' }}>
              Get Started Now
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
              <button 
                onClick={() => navigate('/report-incident')}
                style={{
                  padding: '24px 20px',
                  background: '#e3f2fd',
                  border: 'none',
                  borderRadius: 12,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#1976d2',
                  transition: 'all 0.2s ease',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#bbdefb';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#e3f2fd';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                📢 Report Incident
              </button>
              <button 
                onClick={() => navigate('/danger-zones')}
                style={{
                  padding: '24px 20px',
                  background: '#fff3e0',
                  border: 'none',
                  borderRadius: 12,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#e65100',
                  transition: 'all 0.2s ease',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#ffe0b2';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#fff3e0';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                ⚠️ Danger Zones
              </button>
              <button 
                onClick={() => navigate('/profile')}
                style={{
                  padding: '24px 20px',
                  background: '#f3e5f5',
                  border: 'none',
                  borderRadius: 12,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#6a1b9a',
                  transition: 'all 0.2s ease',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#e1bee7';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#f3e5f5';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                👤 Your Profile
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                style={{
                  padding: '24px 20px',
                  background: '#e8f5e9',
                  border: 'none',
                  borderRadius: 12,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#2e7d32',
                  transition: 'all 0.2s ease',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#c8e6c9';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#e8f5e9';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                📍 Dashboard
              </button>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <section style={{ padding: '40px 20px', background: '#1e293b', color: 'white', textAlign: 'center' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <p style={{ margin: '0 0 8px 0', fontSize: 14 }}>© 2025 Smart Tourist. Stay safe, explore more.</p>
            <p style={{ margin: 0, fontSize: 13, opacity: 0.7 }}>Travel Smarter. Report Faster. Stay Safer.</p>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;