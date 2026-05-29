# Smart Tourist Frontend

React + Vite-based frontend for the Smart Tourist Safety Monitoring System.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create `.env` file:
```
VITE_GOOGLE_MAP_KEY=your_google_maps_api_key
VITE_BACKEND_URL=http://localhost:5000
```

### 3. Run Development Server
```bash
npm run dev
```

Application will open at `http://localhost:3000`

## Project Structure

- **index.html** - HTML entry point
- **vite.config.js** - Vite configuration
- **src/**
  - **main.jsx** - React app entry
  - **App.jsx** - Main app component with routing
  - **api.js** - API client and utility functions
  - **index.css** - Global styles
  - **components/** - Reusable React components
    - MapView.jsx - Google Maps integration
    - LiveLocation.jsx - Location tracking
    - SafetyScoreBox.jsx - AI safety assessment
    - DangerZones.jsx - Danger zone manager
    - IncidentForm.jsx - Incident reporting
  - **pages/** - Full page components
    - Home.jsx - Main home page
    - Admin.jsx - Admin dashboard

## Component Overview

### MapView
Displays interactive Google Map with:
- User location marker (blue circle)
- Danger zone circles (color-coded by severity)
- Incident markers (orange)

**Props:**
- `userLocation` - Current location {latitude, longitude}
- `dangerZones` - Array of danger zone objects
- `incidents` - Array of incident objects
- `zoom` - Map zoom level (default: 13)

### LiveLocation
Real-time location tracker using browser geolocation API.

**Features:**
- Auto-updates every 5 seconds
- Shows accuracy
- Start/stop tracking
- Handles errors gracefully

### SafetyScoreBox
AI-powered safety assessment using Google Gemini API.

**Features:**
- Analyzes local crime data
- Provides safety score (0-100)
- Risk level classification
- Personalized recommendations

### DangerZones
Manage and visualize dangerous areas.

**Features:**
- View all danger zones
- Add new danger zones
- Set severity levels
- Radius management

### IncidentForm
Report safety incidents.

**Features:**
- Multiple incident types
- Description and image support
- Location auto-capture
- Status confirmation

### Admin Dashboard
Centralized management interface.

**Features:**
- User management
- Incident tracking
- Statistics and analytics
- Real-time data

## API Client (api.js)

Provides functions to interact with backend:

```javascript
// AI
getAISafetyScore(location, crimeData, crowdDensity)

// Users
registerUser(name, email, phone, location)
getAllUsers()
getUserById(userId)
updateUserLocation(userId, latitude, longitude)

// Incidents
reportIncident(userId, type, description, location, imageUrl)
getAllIncidents()
getIncidentById(incidentId)
getIncidentsByType(type)
getIncidentsNearLocation(latitude, longitude, radius)
updateIncidentStatus(incidentId, status)

// Utilities
checkGeofence(userLocation, dangerZones)
calculateDistance(lat1, lon1, lat2, lon2)
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_GOOGLE_MAP_KEY | Google Maps API key | AIza... |
| VITE_BACKEND_URL | Backend API URL | http://localhost:5000 |

## Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

✅ **Live Location Tracking** - Real-time GPS with 5-second updates  
✅ **Interactive Maps** - Google Maps with markers and geofencing  
✅ **Safety Scoring** - AI-powered analysis using Gemini  
✅ **Incident Reporting** - Report crimes and safety concerns  
✅ **Geofence Alerts** - Automatic warnings when entering danger zones  
✅ **SOS Button** - One-click emergency alert  
✅ **Admin Panel** - Manage users and incidents  
✅ **Responsive Design** - Works on desktop and mobile  

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note:** Geolocation requires HTTPS or localhost

## Building for Production

```bash
npm run build
```

Output in `dist/` folder ready for deployment.

## Troubleshooting

### Google Maps Not Loading
- Check VITE_GOOGLE_MAP_KEY in .env
- Verify API is enabled in Google Cloud Console
- Check browser console for errors

### Backend Connection Failed
- Verify VITE_BACKEND_URL points to running backend
- Check backend is running on port 5000
- Check for CORS errors in console

### Geolocation Not Working
- Must be on HTTPS or localhost
- Browser may require permission
- Some browsers block geolocation in incognito mode

### Missing Modules
```bash
npm install
```

## Development Tips

- Components use inline CSS for flexibility
- All API calls go through api.js for consistency
- Uses React Hooks for state management
- Google Maps requires valid API key with Maps JavaScript API enabled

## Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Traditional Server
```bash
npm run build
# Upload dist/ folder to your server
```

## Dependencies

- **react** - UI framework
- **react-dom** - React DOM rendering
- **axios** - HTTP client
- **@react-google-maps/api** - Google Maps integration
- **vite** - Build tool

## License

MIT License - See LICENSE file for details
