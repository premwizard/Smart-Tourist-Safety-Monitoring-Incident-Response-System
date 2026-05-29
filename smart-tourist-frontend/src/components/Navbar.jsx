import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ transparent = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const styles = {
    navbar: {
      background: 'linear-gradient(90deg, rgba(25,118,210,1) 0%, rgba(13,71,161,1) 100%)',
      color: 'white',
      padding: '0 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '72px',
      boxShadow: '0 6px 24px rgba(16,24,40,0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      fontFamily: 'Inter, Arial, sans-serif',
    },
    left: {
      display: 'flex',
      alignItems: 'center',
      gap: '40px',
    },
    logo: {
      fontSize: '20px',
      fontWeight: '800',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      letterSpacing: '0.2px',
    },
    navLinks: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      padding: '8px 12px',
      borderRadius: '8px',
      background: 'transparent',
      transition: 'all 0.18s ease',
    },
    navLinkActive: {
      background: 'rgba(255,255,255,0.12)',
      boxShadow: 'inset 0 -4px 0 rgba(255,255,255,0.06)',
      fontWeight: '700',
    },
    right: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'rgba(255,255,255,0.06)',
      padding: '6px 10px',
      borderRadius: 10,
    },
    userName: {
      fontSize: '13px',
      fontWeight: 700,
    },
    userRole: {
      fontSize: '11px',
      opacity: 0.95,
      textTransform: 'uppercase',
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
      padding: '4px 8px',
      borderRadius: '6px',
      marginTop: 4,
    },
    logoutBtn: {
      padding: '8px 12px',
      backgroundColor: '#ff6f00',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '700',
      fontSize: '13px',
      transition: 'transform 0.12s ease',
    },
    logoutBtnHover: {
      transform: 'translateY(-1px)'
    },
    authLinks: {
      display: 'flex',
      gap: '15px',
    },
    authLink: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '13px',
      fontWeight: 'bold',
      padding: '8px 16px',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
    },
  };

  return (
    <nav style={styles.navbar}>
      {/* Left Section - Logo & Nav Links */}
      <div style={styles.left}>
        <div
          style={styles.logo}
          onClick={() => navigate('/')}
        >
          🛡️ <span>Smart Tourist</span>
        </div>

        {/* Nav Links */}
        <div style={styles.navLinks}>
          <a
            href="#home"
            onClick={() => navigate('/')}
            style={{ ...styles.navLink, ...(isActive('/') || isActive('/home') ? styles.navLinkActive : {}) }}
          >
            🏠 Home
          </a>

          {token && (
            <>
              <a
                href="#dashboard"
                onClick={() => navigate('/dashboard')}
                style={{ ...styles.navLink, ...(isActive('/dashboard') ? styles.navLinkActive : {}) }}
              >
                📍 Dashboard
              </a>
              <a
                href="#danger"
                onClick={() => navigate('/danger-zones')}
                style={{ ...styles.navLink, ...(isActive('/danger-zones') ? styles.navLinkActive : {}) }}
              >
                ⚠️ Danger Zones
              </a>
              <a
                href="#report"
                onClick={() => navigate('/report-incident')}
                style={{ ...styles.navLink, ...(isActive('/report-incident') ? styles.navLinkActive : {}) }}
              >
                📢 Report
              </a>
            </>
          )}

          {user?.role === 'admin' && (
            <a
              href="#admin"
              onClick={() => navigate('/admin')}
              style={{ ...styles.navLink, ...(isActive('/admin') ? styles.navLinkActive : {}) }}
            >
              👨‍💼 Admin
            </a>
          )}
        </div>
      </div>

      {/* Right Section - User Info & Auth */}
      <div style={styles.right}>
        {token && user ? (
          <div style={styles.userInfo}>
            <div style={styles.userName}>
              👤 {user.name}
              <div style={styles.userRole}>{user.role}</div>
            </div>
            <button
              style={styles.logoutBtn}
              onMouseEnter={(e) => (e.target.style.backgroundColor = styles.logoutBtnHover.backgroundColor)}
              onMouseLeave={(e) => (e.target.style.backgroundColor = styles.logoutBtn.backgroundColor)}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <div style={styles.authLinks}>
            <a
              href="#login"
              onClick={() => navigate('/login')}
              style={styles.authLink}
              onMouseEnter={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)')}
            >
              🔓 Login
            </a>
            <a
              href="#register"
              onClick={() => navigate('/register')}
              style={{
                ...styles.authLink,
                backgroundColor: '#ff6f00',
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = '#e65100')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = '#ff6f00')}
            >
              🔐 Register
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
