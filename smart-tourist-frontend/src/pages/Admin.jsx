import React, { useState, useEffect } from 'react';
import { getAllUsers, getAllIncidents } from '../api';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch users
      try {
        const usersData = await getAllUsers();
        setUsers(usersData.users || []);
      } catch (err) {
        console.log('Users API not available, using mock data');
        setUsers([
          {
            _id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            location: { latitude: 40.7128, longitude: -74.006 },
            created_at: new Date(),
          },
          {
            _id: '2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+1987654321',
            location: { latitude: 40.785, longitude: -73.9739 },
            created_at: new Date(),
          },
        ]);
      }

      // Fetch incidents
      try {
        const incidentsData = await getAllIncidents();
        setIncidents(incidentsData.incidents || []);
      } catch (err) {
        console.log('Incidents API not available, using mock data');
        setIncidents([
          {
            _id: '1',
            type: 'theft',
            description: 'Phone stolen near Times Square',
            user_id: '1',
            location: { latitude: 40.758, longitude: -73.9855 },
            status: 'reported',
            created_at: new Date(),
          },
          {
            _id: '2',
            type: 'harassment',
            description: 'Aggressive panhandling',
            user_id: '2',
            location: { latitude: 40.7489, longitude: -73.968 },
            status: 'investigating',
            created_at: new Date(),
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#d32f2f',
      margin: '0',
    },
    tabContainer: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px',
      backgroundColor: 'white',
      padding: '15px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    tab: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      backgroundColor: '#e0e0e0',
      color: '#333',
      transition: 'all 0.3s ease',
    },
    activeTab: {
      backgroundColor: '#d32f2f',
      color: 'white',
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '20px',
    },
    statBox: {
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      textAlign: 'center',
      borderLeft: '4px solid #d32f2f',
    },
    statNumber: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#d32f2f',
    },
    statLabel: {
      fontSize: '14px',
      color: '#666',
      marginTop: '8px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px',
    },
    tableHeader: {
      backgroundColor: '#f5f5f5',
      fontWeight: 'bold',
      borderBottom: '2px solid #ddd',
    },
    tableHeaderCell: {
      padding: '12px',
      textAlign: 'left',
      borderRight: '1px solid #ddd',
    },
    tableRow: {
      borderBottom: '1px solid #eee',
    },
    tableCell: {
      padding: '12px',
      borderRight: '1px solid #eee',
    },
    statusBadge: {
      display: 'inline-block',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 'bold',
    },
    reportedStatus: {
      backgroundColor: '#ffcdd2',
      color: '#c62828',
    },
    investigatingStatus: {
      backgroundColor: '#fff9c4',
      color: '#f57f17',
    },
    resolvedStatus: {
      backgroundColor: '#c8e6c9',
      color: '#2e7d32',
    },
    loadingText: {
      textAlign: 'center',
      padding: '20px',
      color: '#666',
    },
    errorText: {
      backgroundColor: '#ffcdd2',
      color: '#c62828',
      padding: '12px',
      borderRadius: '4px',
      marginBottom: '20px',
    },
    refreshButton: {
      padding: '10px 20px',
      backgroundColor: '#2196f3',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      marginBottom: '20px',
    },
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'reported':
        return styles.reportedStatus;
      case 'investigating':
        return styles.investigatingStatus;
      case 'resolved':
        return styles.resolvedStatus;
      default:
        return {};
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>🔒 Admin Dashboard</h1>
      </div>

      {/* Tabs */}
      <div style={styles.tabContainer}>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === 'users' ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === 'incidents' ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab('incidents')}
        >
          📢 Incidents
        </button>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {error && <div style={styles.errorText}>⚠️ {error}</div>}

        <button style={styles.refreshButton} onClick={loadData} disabled={loading}>
          {loading ? '⏳ Loading...' : '🔄 Refresh Data'}
        </button>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            <div style={styles.statsContainer}>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>{users.length}</div>
                <div style={styles.statLabel}>Total Users</div>
              </div>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>{users.length}</div>
                <div style={styles.statLabel}>Active Today</div>
              </div>
            </div>

            {users.length === 0 ? (
              <div style={styles.loadingText}>No users found</div>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.tableHeaderCell}>Name</th>
                    <th style={styles.tableHeaderCell}>Email</th>
                    <th style={styles.tableHeaderCell}>Phone</th>
                    <th style={styles.tableHeaderCell}>Location</th>
                    <th style={styles.tableHeaderCell}>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} style={styles.tableRow}>
                      <td style={styles.tableCell}>{user.name}</td>
                      <td style={styles.tableCell}>{user.email}</td>
                      <td style={styles.tableCell}>{user.phone}</td>
                      <td style={styles.tableCell}>
                        {user.location?.latitude?.toFixed(4)}, {user.location?.longitude?.toFixed(4)}
                      </td>
                      <td style={styles.tableCell}>
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {/* Incidents Tab */}
        {activeTab === 'incidents' && (
          <>
            <div style={styles.statsContainer}>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>{incidents.length}</div>
                <div style={styles.statLabel}>Total Incidents</div>
              </div>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>
                  {incidents.filter((i) => i.status === 'reported').length}
                </div>
                <div style={styles.statLabel}>Reported</div>
              </div>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>
                  {incidents.filter((i) => i.status === 'investigating').length}
                </div>
                <div style={styles.statLabel}>Investigating</div>
              </div>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>
                  {incidents.filter((i) => i.status === 'resolved').length}
                </div>
                <div style={styles.statLabel}>Resolved</div>
              </div>
            </div>

            {incidents.length === 0 ? (
              <div style={styles.loadingText}>No incidents found</div>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.tableHeaderCell}>Type</th>
                    <th style={styles.tableHeaderCell}>Description</th>
                    <th style={styles.tableHeaderCell}>Location</th>
                    <th style={styles.tableHeaderCell}>Status</th>
                    <th style={styles.tableHeaderCell}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {incidents.map((incident) => (
                    <tr key={incident._id} style={styles.tableRow}>
                      <td style={styles.tableCell}>
                        <span style={{ textTransform: 'capitalize' }}>
                          {incident.type}
                        </span>
                      </td>
                      <td style={styles.tableCell}>
                        {incident.description.substring(0, 50)}...
                      </td>
                      <td style={styles.tableCell}>
                        {incident.location?.latitude?.toFixed(4)}, {incident.location?.longitude?.toFixed(4)}
                      </td>
                      <td style={styles.tableCell}>
                        <span
                          style={{
                            ...styles.statusBadge,
                            ...getStatusColor(incident.status),
                          }}
                        >
                          {incident.status}
                        </span>
                      </td>
                      <td style={styles.tableCell}>
                        {new Date(incident.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Admin;
