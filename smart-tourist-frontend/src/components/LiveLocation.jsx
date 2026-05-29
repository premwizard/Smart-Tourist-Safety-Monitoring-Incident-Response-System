import React, { useEffect, useState } from 'react';

const LiveLocation = ({ onLocationUpdate }) => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const watchIdRef = React.useRef(null);

  const startTracking = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setIsTracking(true);
    setError(null);

    const handleSuccess = (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const locationData = {
        latitude,
        longitude,
        accuracy,
        timestamp: new Date(),
      };
      setLocation(locationData);
      if (onLocationUpdate) {
        onLocationUpdate(locationData);
      }
    };

    const handleError = (error) => {
      setError(`Error: ${error.message}`);
    };

    // Update location every 5 seconds
    watchIdRef.current = navigator.geolocation.watchPosition(
      handleSuccess,
      handleError,
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  };

  const stopTracking = () => {
    if (watchIdRef.current) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
  };

  useEffect(() => {
    startTracking();
    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const styles = {
    container: {
      padding: '16px',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      marginBottom: '16px',
    },
    title: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '12px',
      color: '#333',
    },
    content: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '8px',
    },
    status: {
      padding: '8px 12px',
      borderRadius: '4px',
      marginTop: '12px',
      fontSize: '12px',
      fontWeight: 'bold',
    },
    activeStatus: {
      backgroundColor: '#4caf50',
      color: 'white',
    },
    inactiveStatus: {
      backgroundColor: '#f44336',
      color: 'white',
    },
    error: {
      backgroundColor: '#fff3cd',
      color: '#856404',
      padding: '12px',
      borderRadius: '4px',
      marginTop: '8px',
      fontSize: '12px',
    },
    button: {
      padding: '8px 16px',
      marginRight: '8px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: 'bold',
      marginTop: '12px',
    },
    startButton: {
      backgroundColor: '#4caf50',
      color: 'white',
    },
    stopButton: {
      backgroundColor: '#f44336',
      color: 'white',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>📍 Live Location</div>
      {location ? (
        <>
          <div style={styles.content}>
            <strong>Latitude:</strong> {location.latitude.toFixed(6)}
          </div>
          <div style={styles.content}>
            <strong>Longitude:</strong> {location.longitude.toFixed(6)}
          </div>
          <div style={styles.content}>
            <strong>Accuracy:</strong> ±{location.accuracy.toFixed(1)}m
          </div>
          <div style={styles.content}>
            <strong>Last Updated:</strong> {location.timestamp.toLocaleTimeString()}
          </div>
        </>
      ) : (
        <div style={styles.content}>Waiting for location...</div>
      )}

      <div>
        {isTracking ? (
          <button
            style={{ ...styles.button, ...styles.stopButton }}
            onClick={stopTracking}
          >
            Stop Tracking
          </button>
        ) : (
          <button
            style={{ ...styles.button, ...styles.startButton }}
            onClick={startTracking}
          >
            Start Tracking
          </button>
        )}
      </div>

      <div
        style={{
          ...styles.status,
          ...(isTracking ? styles.activeStatus : styles.inactiveStatus),
        }}
      >
        {isTracking ? '🟢 Tracking Active' : '🔴 Tracking Inactive'}
      </div>

      {error && <div style={styles.error}>⚠️ {error}</div>}
    </div>
  );
};

export default LiveLocation;
