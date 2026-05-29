import React, { useState } from 'react';
import { reportIncident } from '../api';

const IncidentForm = ({ userLocation, userId = 'user123' }) => {
  const [formData, setFormData] = useState({
    type: 'theft',
    description: '',
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userLocation) {
      setError('Location data not available');
      return;
    }

    if (!formData.description.trim()) {
      setError('Please provide a description');
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await reportIncident(
        userId,
        formData.type,
        formData.description,
        {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
        },
        formData.imageUrl || null
      );

      setMessage(`✓ Incident reported successfully! ID: ${response.incidentId}`);
      setFormData({
        type: 'theft',
        description: '',
        imageUrl: '',
      });

      // Clear message after 5 seconds
      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      setError('Failed to report incident. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      padding: '20px',
      backgroundColor: '#fff9c4',
      borderRadius: '8px',
      marginBottom: '16px',
    },
    title: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: '#333',
    },
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      marginBottom: '6px',
      fontWeight: 'bold',
      fontSize: '14px',
      color: '#333',
    },
    input: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px',
      boxSizing: 'border-box',
      fontFamily: 'inherit',
    },
    select: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px',
      boxSizing: 'border-box',
      fontFamily: 'inherit',
    },
    textarea: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px',
      boxSizing: 'border-box',
      fontFamily: 'inherit',
      minHeight: '80px',
      resize: 'vertical',
    },
    button: {
      padding: '12px 24px',
      backgroundColor: '#ff9800',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
    },
    disabledButton: {
      opacity: 0.6,
      cursor: 'not-allowed',
    },
    successMessage: {
      backgroundColor: '#c8e6c9',
      color: '#2e7d32',
      padding: '12px',
      borderRadius: '4px',
      marginTop: '12px',
      fontSize: '14px',
    },
    errorMessage: {
      backgroundColor: '#ffcdd2',
      color: '#c62828',
      padding: '12px',
      borderRadius: '4px',
      marginTop: '12px',
      fontSize: '14px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>📢 Report Incident</div>

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Incident Type</label>
          <select
            name="type"
            style={styles.select}
            value={formData.type}
            onChange={handleChange}
          >
            <option value="theft">Theft</option>
            <option value="accident">Accident</option>
            <option value="harassment">Harassment</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description *</label>
          <textarea
            name="description"
            style={styles.textarea}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe what happened in detail..."
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Image URL (optional)</label>
          <input
            type="url"
            name="imageUrl"
            style={styles.input}
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <button
          type="submit"
          style={{
            ...styles.button,
            ...(loading ? styles.disabledButton : {}),
          }}
          disabled={loading}
        >
          {loading ? '⏳ Submitting...' : '📤 Report Incident'}
        </button>
      </form>

      {message && <div style={styles.successMessage}>{message}</div>}
      {error && <div style={styles.errorMessage}>⚠️ {error}</div>}
    </div>
  );
};

export default IncidentForm;
