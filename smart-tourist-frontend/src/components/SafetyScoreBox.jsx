import React, { useState } from 'react';
import { getAISafetyScore } from '../api';

const SafetyScoreBox = ({ location, dangerZones = [] }) => {
  const [safetyData, setSafetyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculateLocalCrimeData = () => {
    // Mock crime data calculation based on danger zones
    let incidents = 0;
    let theft = 0;
    let harassment = 0;

    dangerZones.forEach((zone) => {
      if (zone.severity === 'critical') {
        incidents += 5;
        theft += 3;
        harassment += 2;
      } else if (zone.severity === 'high') {
        incidents += 3;
        theft += 2;
        harassment += 1;
      } else if (zone.severity === 'medium') {
        incidents += 1;
        theft += 1;
      }
    });

    return { incidents, theft, harassment };
  };

  const handleGetSafetyScore = async () => {
    if (!location) {
      setError('Location data not available');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const crimeData = calculateLocalCrimeData();
      const crowdDensity = crimeData.incidents > 5 ? 'high' : 'medium';

      const response = await getAISafetyScore(location, crimeData, crowdDensity);
      setSafetyData(response);
    } catch (err) {
      // Provide more helpful error messages when possible
      const backendMsg = err?.response?.data?.error || err?.message || String(err);
      setError(`Failed to get safety score: ${backendMsg}`);
      console.error('Safety score error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getSafetyScoreColor = (score) => {
    if (score >= 80) return '#4caf50'; // Green
    if (score >= 60) return '#fbc02d'; // Yellow
    if (score >= 40) return '#ff6f00'; // Orange
    return '#d32f2f'; // Red
  };

  const getRiskLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'low':
        return '#4caf50';
      case 'medium':
        return '#fbc02d';
      case 'high':
        return '#ff6f00';
      case 'critical':
        return '#d32f2f';
      default:
        return '#999';
    }
  };

  const styles = {
    container: {
      padding: '20px',
      backgroundColor: '#e3f2fd',
      borderRadius: '8px',
      marginBottom: '16px',
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: '#333',
    },
    scoreContainer: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '16px',
    },
    scoreCircle: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '20px',
      color: 'white',
      fontSize: '48px',
      fontWeight: 'bold',
    },
    scoreInfo: {
      flex: 1,
    },
    riskLevel: {
      fontSize: '18px',
      fontWeight: 'bold',
      padding: '8px 12px',
      borderRadius: '4px',
      color: 'white',
      marginBottom: '8px',
      display: 'inline-block',
    },
    message: {
      fontSize: '14px',
      color: '#555',
      marginTop: '8px',
      lineHeight: '1.5',
    },
    button: {
      padding: '12px 24px',
      backgroundColor: '#2196f3',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      marginRight: '8px',
    },
    loadingText: {
      fontSize: '14px',
      color: '#666',
    },
    errorText: {
      fontSize: '14px',
      color: '#d32f2f',
      marginTop: '8px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>🛡️ Safety Score</div>

      {safetyData ? (
        <div style={styles.scoreContainer}>
          <div
            style={{
              ...styles.scoreCircle,
              backgroundColor: getSafetyScoreColor(safetyData.safetyScore),
            }}
          >
            {safetyData.safetyScore}
          </div>
          <div style={styles.scoreInfo}>
            <div
              style={{
                ...styles.riskLevel,
                backgroundColor: getRiskLevelColor(safetyData.riskLevel),
              }}
            >
              🚨 {safetyData.riskLevel}
            </div>
            <div style={styles.message}>{safetyData.message}</div>
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: '16px' }}>
          <div style={styles.loadingText}>
            Click the button to analyze your current location
          </div>
        </div>
      )}

      <button style={styles.button} onClick={handleGetSafetyScore} disabled={loading}>
        {loading ? '⏳ Analyzing...' : '🔍 Check Safety Score'}
      </button>

      {error && <div style={styles.errorText}>⚠️ {error}</div>}
    </div>
  );
};

export default SafetyScoreBox;
