import React, { useEffect, useState } from 'react';
import { getAllDangerZones, createDangerZone, updateDangerZone, deleteDangerZone } from '../api';
import Navbar from '../components/Navbar';

const DangerZonesPage = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', latitude: '', longitude: '', radius: 500, severity: 'medium', description: '' });

  const fetchZones = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllDangerZones();
      setZones(res.zones || []);
    } catch (e) {
      setError('Failed to load danger zones');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchZones(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateDangerZone(editing, { name: form.name, radius: parseInt(form.radius, 10), severity: form.severity, description: form.description });
        setEditing(null);
      } else {
        await createDangerZone({ name: form.name, location: { latitude: parseFloat(form.latitude), longitude: parseFloat(form.longitude) }, radius: parseInt(form.radius, 10), severity: form.severity, description: form.description });
      }
      setForm({ name: '', latitude: '', longitude: '', radius: 500, severity: 'medium', description: '' });
      fetchZones();
    } catch (err) {
      setError('Save failed');
    }
  };

  const handleEdit = (zone) => {
    setEditing(zone._id);
    setForm({ name: zone.name || '', latitude: zone.location?.latitude ?? '', longitude: zone.location?.longitude ?? '', radius: zone.radius ?? 500, severity: zone.severity ?? 'medium', description: zone.description || '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this danger zone?')) return;
    try { await deleteDangerZone(id); fetchZones(); } catch (e) { setError('Delete failed'); }
  };

  const getSeverityColor = (severity) => ({ low: '#10b981', medium: '#f59e0b', high: '#ef4444', critical: '#7c3aed' }[severity] || '#999');

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', paddingBottom: 40 }}>
      <Navbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '20px' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1e293b' }}> Danger Zones</h1>
        {error && <div style={{ padding: 12, background: '#fee2e2', color: '#991b1b', borderRadius: 8, marginBottom: 16 }}>{error}</div>}
        <div style={{ background: 'white', borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <h2 style={{ marginTop: 0 }}>{editing ? ' Edit Zone' : ' Add Zone'}</h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <input name='name' placeholder='Zone Name' value={form.name} onChange={handleChange} required style={{ padding: 8, border: '1px solid #e2e8f0', borderRadius: 6 }} />
            <select name='severity' value={form.severity} onChange={handleChange} style={{ padding: 8, border: '1px solid #e2e8f0', borderRadius: 6 }}>
              <option value='low'>Low</option><option value='medium'>Medium</option><option value='high'>High</option><option value='critical'>Critical</option>
            </select>
            <input type='number' step='0.00001' name='latitude' placeholder='Latitude' value={form.latitude} onChange={handleChange} required style={{ padding: 8, border: '1px solid #e2e8f0', borderRadius: 6 }} />
            <input type='number' step='0.00001' name='longitude' placeholder='Longitude' value={form.longitude} onChange={handleChange} required style={{ padding: 8, border: '1px solid #e2e8f0', borderRadius: 6 }} />
            <input type='number' name='radius' placeholder='Radius (m)' value={form.radius} onChange={handleChange} style={{ padding: 8, border: '1px solid #e2e8f0', borderRadius: 6 }} />
            <input name='description' placeholder='Description' value={form.description} onChange={handleChange} style={{ padding: 8, border: '1px solid #e2e8f0', borderRadius: 6 }} />
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8 }}>
              <button type='submit' style={{ background: '#10b981', color: 'white', padding: '10px 16px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>{editing ? 'Save' : 'Add'}</button>
              {editing && <button type='button' onClick={() => { setEditing(null); setForm({ name: '', latitude: '', longitude: '', radius: 500, severity: 'medium', description: '' }); }} style={{ background: '#e2e8f0', color: '#1e293b', padding: '10px 16px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Cancel</button>}
            </div>
          </form>
        </div>
        <div>
          {loading && <p>Loading...</p>}
          {!loading && zones.length === 0 && <p>No zones yet</p>}
          {zones.map(z => (
            <div key={z._id} style={{ background: 'white', padding: 12, marginBottom: 12, borderRadius: 8, display: 'flex', justifyContent: 'space-between', borderLeft: '4px solid ' + getSeverityColor(z.severity) }}>
              <div><strong>{z.name}</strong><br />{z.location.latitude.toFixed(4)}, {z.location.longitude.toFixed(4)}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => handleEdit(z)} style={{ background: '#3b82f6', color: 'white', padding: '6px 12px', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Edit</button>
                <button onClick={() => handleDelete(z._id)} style={{ background: '#ef4444', color: 'white', padding: '6px 12px', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DangerZonesPage;
