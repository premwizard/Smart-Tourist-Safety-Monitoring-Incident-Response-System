import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import LiveLocation from '../components/LiveLocation';
import IncidentForm from '../components/IncidentForm';

const ReportIncidentPage = () => {
  const [location, setLocation] = useState(null);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '20px auto', padding: 16 }}>
        <h2>Report Incident</h2>
        <LiveLocation onLocationUpdate={(loc) => setLocation(loc)} />
        <IncidentForm userLocation={location} userId={localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))._id : 'guest'} />
      </div>
    </div>
  );
};

export default ReportIncidentPage;
