import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MapView from '../components/MapView';
import LiveLocation from '../components/LiveLocation';
import SafetyScoreBox from '../components/SafetyScoreBox';
import IncidentForm from '../components/IncidentForm';
import DangerZones from '../components/DangerZones';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [dangerZones, setDangerZones] = useState([
    {
      name: 'High Crime Area - Downtown',
      severity: 'critical',
      location: { latitude: 40.7128, longitude: -74.006 },
      radius: 800,
    },
    {
      name: 'Park Safety Alert',
      severity: 'high',
      location: { latitude: 40.758, longitude: -73.9855 },
      radius: 500,
    },
  ]);
  const [incidents, setIncidents] = useState([
    {
      type: 'robbery',
      description: 'Suspected robbery near intersection',
      location: { latitude: 40.72, longitude: -74.0 },
    },
  ]);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      navigate('/login');
      return;
    }

    setUser(JSON.parse(storedUser));
  }, [navigate]);


  const handleSOS = () => {
    alert('🚨 SOS Alert Sent! Emergency services notified of your location.');
  };

  const handleReportIncident = async (incidentData) => {
    // In production, this would call the backend API
    setIncidents([...incidents, incidentData]);
    alert('✓ Incident reported successfully');
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif',
    },
    content: {
      maxWidth: '1400px',
      margin: '20px auto',
      padding: '0 20px',
      display: 'grid',
      gridTemplateColumns: '1fr 350px',
      gap: '20px',
    },
    sidebar: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    quickActions: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    },
    actionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333',
    },
    actionButtons: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    actionBtn: {
      padding: '12px',
      border: 'none',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'transform 0.2s',
    },
    sosBtn: {
      backgroundColor: '#d32f2f',
      color: 'white',
    },
    reportBtn: {
      backgroundColor: '#ff9800',
      color: 'white',
    },
    adminBtn: {
      backgroundColor: '#9c27b0',
      color: 'white',
    },
    mainContent: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    section: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333',
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      marginBottom: '20px',
    },
    statBox: {
      padding: '15px',
      backgroundColor: '#f9f9f9',
      borderRadius: '6px',
      textAlign: 'center',
      borderLeft: '4px solid #2196F3',
    },
    statNumber: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#2196F3',
    },
    statLabel: {
      fontSize: '12px',
      color: '#999',
      marginTop: '5px',
    },
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div style={styles.content}>
        <div style={styles.mainContent}>
          {/* Stats */}
          <div style={styles.stats}>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>{incidents.length}</div>
              <div style={styles.statLabel}>Incidents Nearby</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>{dangerZones.length}</div>
              <div style={styles.statLabel}>Danger Zones</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>24/7</div>
              <div style={styles.statLabel}>Monitoring</div>
            </div>
          </div>

          {/* Map Section */}
          <div style={styles.section}>
            <div style={styles.sectionTitle}>📍 Live Location Map</div>
            <MapView
              userLocation={userLocation}
              dangerZones={dangerZones}
              incidents={incidents}
              center={userLocation ? { lat: userLocation.latitude, lng: userLocation.longitude } : null}
            />
          </div>


          {/* Safety Score (kept here as summary card) */}
          <div style={styles.section}>
            <div style={styles.sectionTitle}>🔒 Safety Score (Summary)</div>
            <SafetyScoreBox location={userLocation} dangerZones={dangerZones} />
          </div>
        </div>

        {/* Sidebar */}
        <div style={styles.sidebar}>
          {/* Quick Actions */}
          <div style={styles.quickActions}>
            <div style={styles.actionTitle}>⚡ Quick Actions</div>
            <div style={styles.actionButtons}>
              <button
                style={{ ...styles.actionBtn, ...styles.sosBtn }}
                onClick={handleSOS}
              >
                🚨 Send SOS Alert
              </button>
              <button
                style={{ ...styles.actionBtn, ...styles.reportBtn }}
                onClick={() => document.querySelector('form')?.scrollIntoView()}
              >
                🚩 Report Incident
              </button>
              <button
                style={{ ...styles.actionBtn, ...styles.adminBtn }}
                onClick={() => navigate('/admin')}
              >
                👨‍💼 Admin Panel
              </button>
            </div>
          </div>

          {/* Danger Zones */}
          <div style={styles.quickActions}>
            <div style={styles.actionTitle}>⚠️ Nearby Zones</div>
            <DangerZones zones={dangerZones} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
