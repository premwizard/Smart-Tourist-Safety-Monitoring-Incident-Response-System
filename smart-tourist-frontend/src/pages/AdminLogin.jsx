import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/admin-login',
        formData
      );

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      navigate('/admin');
    } catch (err) {
      const msg = err.response?.data?.error || 'Admin login failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
    },
    container: {
      maxWidth: '400px',
      margin: '20px auto',
      padding: '30px',
      backgroundColor: '#fff3e0',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif',
      border: '2px solid #ff9800',
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '10px',
      color: '#e65100',
    },
    subtitle: {
      fontSize: '12px',
      textAlign: 'center',
      color: '#ff6f00',
      marginBottom: '25px',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
    },
    label: {
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '6px',
      color: '#333',
    },
    input: {
      padding: '12px',
      border: '1px solid #ffb74d',
      borderRadius: '6px',
      fontSize: '14px',
      boxSizing: 'border-box',
      backgroundColor: '#fff',
    },
    button: {
      padding: '12px',
      backgroundColor: '#ff6f00',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '10px',
      transition: 'background-color 0.3s',
    },
    buttonDisabled: {
      backgroundColor: '#ccc',
      cursor: 'not-allowed',
    },
    errorText: {
      color: '#d32f2f',
      fontSize: '13px',
      padding: '10px',
      backgroundColor: '#ffebee',
      borderRadius: '4px',
      marginBottom: '10px',
    },
    linkContainer: {
      textAlign: 'center',
      marginTop: '20px',
      fontSize: '14px',
      color: '#666',
    },
    link: {
      color: '#ff6f00',
      textDecoration: 'none',
      fontWeight: 'bold',
    },
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
      <div style={styles.title}>👨‍💼 Admin Login</div>
      <div style={styles.subtitle}>Management Dashboard Access</div>

      {error && <div style={styles.errorText}>⚠️ {error}</div>}

      <form style={styles.form} onSubmit={handleSubmit}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Admin Email</label>
          <input
            style={styles.input}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="admin@example.com"
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Admin password"
            required
          />
        </div>

        <button
          style={{ ...styles.button, ...(loading ? styles.buttonDisabled : {}) }}
          type="submit"
          disabled={loading}
        >
          {loading ? '⏳ Logging in...' : '✓ Admin Login'}
        </button>
      </form>

      <div style={styles.linkContainer}>
        <Link to="/login" style={styles.link}>← Back to User Login</Link>
      </div>
      </div>
    </div>
  );
};

export default AdminLogin;
