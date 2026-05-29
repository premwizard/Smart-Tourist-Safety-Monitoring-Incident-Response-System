import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject JWT token on every request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth Routes
export const registerUser = async (data) => {
  try {
    const response = await apiClient.post('/api/auth/register', data);
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
};

export const loginUser = async (email, password) => {
  try {
    const response = await apiClient.post('/api/auth/login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const adminLogin = async (email, password) => {
  try {
    const response = await apiClient.post('/api/auth/admin-login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.error('Error admin login:', error);
    throw error;
  }
};

export const verifyToken = async () => {
  try {
    const response = await apiClient.get('/api/auth/verify-token');
    return response.data;
  } catch (error) {
    console.error('Error verifying token:', error);
    throw error;
  }
};

// AI Routes
export const getAISafetyScore = async (location, crimeData, crowdDensity) => {
  try {
    const response = await apiClient.post('/api/ai/safety-score', {
      location,
      crimeData,
      crowdDensity,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching safety score:', error);
    throw error;
  }
};

// User Routes
export const getAllUsers = async () => {
  try {
    const response = await apiClient.get('/api/user/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const getUserById = async (userId) => {
  try {
    const response = await apiClient.get(`/api/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

export const updateUserLocation = async (userId, latitude, longitude) => {
  try {
    const response = await apiClient.put(`/api/user/${userId}/location`, {
      latitude,
      longitude,
    });
    return response.data;
  } catch (error) {
    console.error('Error updating user location:', error);
    throw error;
  }
};

// Incident Routes
export const reportIncident = async (userId, type, description, location, imageUrl = null) => {
  try {
    const response = await apiClient.post('/api/incident/report', {
      user_id: userId,
      type,
      description,
      location,
      image_url: imageUrl,
    });
    return response.data;
  } catch (error) {
    console.error('Error reporting incident:', error);
    throw error;
  }
};

export const getAllIncidents = async () => {
  try {
    const response = await apiClient.get('/api/incident/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching incidents:', error);
    throw error;
  }
};

export const getIncidentById = async (incidentId) => {
  try {
    const response = await apiClient.get(`/api/incident/${incidentId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching incident:', error);
    throw error;
  }
};

export const getIncidentsByType = async (type) => {
  try {
    const response = await apiClient.get(`/api/incident/type/${type}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching incidents by type:', error);
    throw error;
  }
};

export const getIncidentsNearLocation = async (latitude, longitude, radius = 5000) => {
  try {
    const response = await apiClient.get(`/api/incident/location/${latitude}/${longitude}`, {
      params: { radius },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching nearby incidents:', error);
    throw error;
  }
};

export const updateIncidentStatus = async (incidentId, status) => {
  try {
    const response = await apiClient.put(`/api/incident/${incidentId}/status`, {
      status,
    });
    return response.data;
  } catch (error) {
    console.error('Error updating incident status:', error);
    throw error;
  }
};

// Danger Zones Routes
export const getAllDangerZones = async () => {
  try {
    const response = await apiClient.get('/api/danger/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching danger zones:', error);
    throw error;
  }
};

export const createDangerZone = async (zoneData) => {
  try {
    const response = await apiClient.post('/api/danger/create', zoneData);
    return response.data;
  } catch (error) {
    console.error('Error creating danger zone:', error);
    throw error;
  }
};

export const updateDangerZone = async (zoneId, updateData) => {
  try {
    const response = await apiClient.put(`/api/danger/${zoneId}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating danger zone:', error);
    throw error;
  }
};

export const deleteDangerZone = async (zoneId) => {
  try {
    const response = await apiClient.delete(`/api/danger/${zoneId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting danger zone:', error);
    throw error;
  }
};

// Geofencing utility
export const checkGeofence = (userLocation, dangerZones) => {
  const enteredZones = [];
  
  dangerZones.forEach((zone) => {
    const distance = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      zone.location.latitude,
      zone.location.longitude
    );
    
    if (distance <= zone.radius) {
      enteredZones.push(zone);
    }
  });
  
  return enteredZones;
};

// Haversine formula for distance calculation
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distance in meters
};

export default apiClient;
