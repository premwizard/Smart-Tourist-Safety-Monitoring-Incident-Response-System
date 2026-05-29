import React, { useState, useEffect } from 'react';

const DangerZones = ({ userLocation, onDangerZonesUpdate }) => {
  const [dangerZones, setDangerZones] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    latitude: '',
    longitude: '',
    radius: '500',
    severity: 'medium',
    description: '',
  });

  // Mock danger zones data (in production, fetch from backend)
  useEffect(() => {
    const mockDangerZones = [
      {
        _id: '1',
        name: 'High Crime Area Downtown',
        location: { latitude: 40.7128, longitude: -74.006 },
        radius: 800,
        severity: 'high',
        description: 'Reports of theft and pickpocketing',
      },
      {
        _id: '2',
        name: 'Unsafe Park After Dark',
        location: { latitude: 40.785, longitude: -73.9739 },
        radius: 500,
        severity: 'medium',
        description: 'Limited lighting and patrols',
      },
    ];
    setDangerZones(mockDangerZones);
    if (onDangerZonesUpdate) {
      onDangerZonesUpdate(mockDangerZones);
    }
  }, [onDangerZonesUpdate]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddDangerZone = (e) => {
    e.preventDefault();
    const newZone = {
      _id: Math.random().toString(36).substr(2, 9),
      ...formData,
      latitude: parseFloat(formData.latitude),
      longitude: parseFloat(formData.longitude),
      radius: parseInt(formData.radius),
      location: {
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
      },
    };
    setDangerZones((prev) => [...prev, newZone]);
    setFormData({
      name: '',
      latitude: '',
      longitude: '',
      radius: '500',
      severity: 'medium',
      description: '',
    });
    setShowForm(false);
    if (onDangerZonesUpdate) {
      onDangerZonesUpdate([...dangerZones, newZone]);
    }
  };

  const styles = {
    container: {
      padding: '16px',
      backgroundColor: '#fff3e0',
      borderRadius: '8px',
      marginBottom: '16px',
    },
    title: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '12px',
      color: '#333',
    },
    list: {
      maxHeight: '300px',
      overflowY: 'auto',
    },
    item: {
      padding: '12px',
      backgroundColor: 'white',
      marginBottom: '8px',
      borderRadius: '4px',
      borderLeft: '4px solid #ff6f00',
    },
    itemTitle: {
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '4px',
    },
    itemText: {
      fontSize: '12px',
      color: '#666',
      margin: '2px 0',
    },
    severity: {
      display: 'inline-block',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: 'bold',
      marginTop: '6px',
    },
    button: {
      padding: '10px 16px',
      marginTop: '12px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
    },
    addButton: {
      backgroundColor: '#ff6f00',
      color: 'white',
    },
    cancelButton: {
      backgroundColor: '#999',
      color: 'white',
      marginRight: '8px',
    },
    submitButton: {
      backgroundColor: '#4caf50',
      color: 'white',
    },
    form: {
      backgroundColor: 'white',
      padding: '16px',
      borderRadius: '8px',
      marginTop: '12px',
    },
    formGroup: {
      marginBottom: '12px',
    },
    label: {
      display: 'block',
      marginBottom: '4px',
      fontWeight: 'bold',
      fontSize: '12px',
    },
    input: {
      width: '100%',
      padding: '8px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '12px',
      boxSizing: 'border-box',
    },
    select: {
      width: '100%',
      padding: '8px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '12px',
      boxSizing: 'border-box',
    },
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return '#d32f2f';
      case 'high':
        return '#ff6f00';
      case 'medium':
        return '#fbc02d';
      default:
        return '#4caf50';
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>⚠️ Danger Zones</div>
      <div style={styles.list}>
        {dangerZones.length === 0 ? (
          <div style={styles.itemText}>No danger zones reported</div>
        ) : (
          dangerZones.map((zone) => (
            <div key={zone._id} style={styles.item}>
              <div style={styles.itemTitle}>{zone.name}</div>
              <div style={styles.itemText}>
                📍 Lat: {zone.location.latitude.toFixed(4)}, Lng:{' '}
                {zone.location.longitude.toFixed(4)}
              </div>
              <div style={styles.itemText}>📏 Radius: {zone.radius}m</div>
              <div style={styles.itemText}>{zone.description}</div>
              <div
                style={{
                  ...styles.severity,
                  backgroundColor: getSeverityColor(zone.severity),
                  color: 'white',
                }}
              >
                {zone.severity.toUpperCase()}
              </div>
            </div>
          ))
        )}
      </div>

      {!showForm && (
        <button
          style={{ ...styles.button, ...styles.addButton }}
          onClick={() => setShowForm(true)}
        >
          + Add Danger Zone
        </button>
      )}

      {showForm && (
        <form style={styles.form} onSubmit={handleAddDangerZone}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Zone Name</label>
            <input
              type="text"
              name="name"
              style={styles.input}
              value={formData.name}
              onChange={handleFormChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Latitude</label>
            <input
              type="number"
              step="0.0001"
              name="latitude"
              style={styles.input}
              value={formData.latitude}
              onChange={handleFormChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Longitude</label>
            <input
              type="number"
              step="0.0001"
              name="longitude"
              style={styles.input}
              value={formData.longitude}
              onChange={handleFormChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Radius (meters)</label>
            <input
              type="number"
              name="radius"
              style={styles.input}
              value={formData.radius}
              onChange={handleFormChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Severity</label>
            <select
              name="severity"
              style={styles.select}
              value={formData.severity}
              onChange={handleFormChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <input
              type="text"
              name="description"
              style={styles.input}
              value={formData.description}
              onChange={handleFormChange}
              placeholder="Why is this area dangerous?"
              required
            />
          </div>
          <button
            type="button"
            style={{ ...styles.button, ...styles.cancelButton }}
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
          <button type="submit" style={{ ...styles.button, ...styles.submitButton }}>
            Add Zone
          </button>
        </form>
      )}
    </div>
  );
};

export default DangerZones;
