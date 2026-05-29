import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GoogleMap, Marker, Circle, useJsApiLoader } from '@react-google-maps/api';

// Move libraries outside component to prevent re-rendering LoadScript
const GOOGLE_MAPS_LIBRARIES = ['places', 'marker'];

// AdvancedMarker helper: uses native AdvancedMarkerElement when available,
// otherwise falls back to a regular google.maps.Marker.
const AdvancedMarker = ({ map, position, title, fillColor, iconUrl }) => {
  useEffect(() => {
    if (!map || typeof window === 'undefined' || !window.google || !window.google.maps) return;

    const markerLib = window.google.maps.marker;
    if (markerLib && markerLib.AdvancedMarkerElement) {
      const content = document.createElement('div');
      content.style.display = 'inline-block';
      content.style.transform = 'translate(-50%, -100%)';
      if (iconUrl) {
        content.innerHTML = `<img src="${iconUrl}" style="width:24px;height:24px;display:block;"/>`;
      } else {
        content.style.width = '16px';
        content.style.height = '16px';
        content.style.borderRadius = '50%';
        content.style.background = fillColor || '#4285F4';
        content.style.border = '2px solid #fff';
      }

      const adv = new markerLib.AdvancedMarkerElement({ position, content });
      if (title) adv.title = title;
      adv.setMap(map);
      return () => adv.setMap(null);
    }

    // Fallback to classic Marker (guard SymbolPath availability)
    const symbolPath = window.google.maps && window.google.maps.SymbolPath && window.google.maps.SymbolPath.CIRCLE;
    const classicIcon = iconUrl
      ? { url: iconUrl }
      : symbolPath
      ? {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: fillColor || '#4285F4',
          fillOpacity: 1,
          strokeColor: '#fff',
          strokeWeight: 2,
        }
      : undefined;

    const classic = new window.google.maps.Marker({
      position,
      map,
      title,
      icon: classicIcon,
    });
    return () => classic.setMap(null);
  }, [map, position, title, fillColor, iconUrl]);

  return null;
};

const MapView = ({ 
  userLocation, 
  dangerZones = [], 
  incidents = [], 
  center = null,
  zoom = 13 
}) => {
  const mapRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);
  const [mapCenter, setMapCenter] = useState(center || { lat: 40.7128, lng: -74.0060 });
  
  // Call useCallback FIRST - before any conditional returns
  const onMapLoad = useCallback((map) => {
    setMapInstance(map);
  }, []);

  useEffect(() => {
    if (userLocation) {
      setMapCenter({
        lat: userLocation.latitude,
        lng: userLocation.longitude,
      });
    }
  }, [userLocation]);

  const containerStyle = {
    width: '100%',
    height: '600px',
    borderRadius: '8px',
  };

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAP_KEY;

  if (!googleMapsApiKey) {
    return (
      <div style={{ padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>
        <p style={{ color: 'red' }}>
          ⚠️ Google Maps API key not configured. Please set `VITE_GOOGLE_MAP_KEY` in `.env`
        </p>
      </div>
    );
  }

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey,
    libraries: GOOGLE_MAPS_LIBRARIES,
  });

  if (loadError) {
    const msg = String(loadError || '');
    const isBilling = msg.includes('BillingNotEnabledMapError') || msg.includes('Billing') || msg.includes('BillingNotEnabled');
    return (
      <div style={{ padding: '20px', background: '#fff3f3', borderRadius: '8px' }}>
        <p style={{ color: '#b00020' }}>
          ⚠️ Google Maps failed to load. {isBilling ? 'Billing appears to be disabled for your Google Cloud project.' : 'Check your API key and Google Cloud settings.'}
        </p>
        <div style={{ color: '#333' }}>
          <strong>Console message:</strong>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{msg}</pre>
        </div>
        {isBilling && (
          <div style={{ marginTop: 8 }}>
            <a href="https://developers.google.com/maps/documentation/javascript/error-messages#billing-not-enabled-map-error" target="_blank" rel="noreferrer">How to enable billing for Maps</a>
          </div>
        )}
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div style={{ padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>
        <p>Loading map...</p>
      </div>
    );
  }

  const isGoogleReady = typeof window !== 'undefined' && window.google && window.google.maps;

  // feature guards (SymbolPath and Size may not be present in some API load states)
  const symbolAvailable = isGoogleReady && window.google.maps.SymbolPath && window.google.maps.SymbolPath.CIRCLE;
  const sizeAvailable = isGoogleReady && window.google.maps.Size;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={mapCenter}
      zoom={zoom}
      ref={mapRef}
      onLoad={onMapLoad}
      options={{
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
      }}
    >
      {/* User Location Marker (AdvancedMarkerElement if available) */}
      {userLocation && (
        (isGoogleReady && window.google.maps.marker && window.google.maps.marker.AdvancedMarkerElement && mapInstance) ? (
          <AdvancedMarker
            key={`user-${userLocation.latitude}-${userLocation.longitude}`}
            map={mapInstance}
            position={{ lat: userLocation.latitude, lng: userLocation.longitude }}
            title="Your Location"
            fillColor="#4285F4"
          />
        ) : (
          <Marker
            position={{ lat: userLocation.latitude, lng: userLocation.longitude }}
            title="Your Location"
            icon={
              symbolAvailable
                ? {
                    path: window.google.maps.SymbolPath.CIRCLE,
                    scale: 8,
                    fillColor: '#4285F4',
                    fillOpacity: 1,
                    strokeColor: '#fff',
                    strokeWeight: 2,
                  }
                : undefined
            }
          />
        )
      )}

      {/* Danger Zones */}
      {dangerZones.map((zone, idx) => (
        <React.Fragment key={idx}>
          {(isGoogleReady && window.google.maps.marker && window.google.maps.marker.AdvancedMarkerElement && mapInstance) ? (
            <AdvancedMarker
              key={`zone-${idx}`}
              map={mapInstance}
              position={{ lat: zone.location.latitude, lng: zone.location.longitude }}
              title={zone.name}
              fillColor={
                zone.severity === 'critical'
                  ? '#d32f2f'
                  : zone.severity === 'high'
                  ? '#ff6f00'
                  : zone.severity === 'medium'
                  ? '#fbc02d'
                  : '#e3f2fd'
              }
            />
          ) : (
            <Marker
              position={{ lat: zone.location.latitude, lng: zone.location.longitude }}
              title={zone.name}
              icon={
                symbolAvailable
                  ? {
                      path: window.google.maps.SymbolPath.CIRCLE,
                      scale: 8,
                      fillColor:
                        zone.severity === 'critical'
                          ? '#d32f2f'
                          : zone.severity === 'high'
                          ? '#ff6f00'
                          : zone.severity === 'medium'
                          ? '#fbc02d'
                          : '#e3f2fd',
                      fillOpacity: 0.8,
                      strokeColor: '#fff',
                      strokeWeight: 2,
                    }
                  : undefined
              }
            />
          )}

          <Circle
            center={{ lat: zone.location.latitude, lng: zone.location.longitude }}
            radius={zone.radius}
            options={{
              fillColor:
                zone.severity === 'critical'
                  ? '#d32f2f'
                  : zone.severity === 'high'
                  ? '#ff6f00'
                  : zone.severity === 'medium'
                  ? '#fbc02d'
                  : '#2196F3',
              fillOpacity: 0.15,
              strokeColor:
                zone.severity === 'critical'
                  ? '#d32f2f'
                  : zone.severity === 'high'
                  ? '#ff6f00'
                  : zone.severity === 'medium'
                  ? '#fbc02d'
                  : '#2196F3',
              strokeOpacity: 0.8,
              strokeWeight: 2,
            }}
          />
        </React.Fragment>
      ))}

      {/* Incidents */}
      {incidents.map((incident, idx) => (
        (isGoogleReady && window.google.maps.marker && window.google.maps.marker.AdvancedMarkerElement && mapInstance) ? (
          <AdvancedMarker
            key={`incident-${idx}`}
            map={mapInstance}
            position={{ lat: incident.location.latitude, lng: incident.location.longitude }}
            title={`${incident.type}: ${incident.description.substring(0, 30)}`}
            iconUrl={
              'data:image/svg+xml;utf8,' +
              encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="%23ff9800" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>'
              )
            }
          />
        ) : (
          <Marker
            key={idx}
            position={{ lat: incident.location.latitude, lng: incident.location.longitude }}
            title={`${incident.type}: ${incident.description.substring(0, 30)}`}
            icon={{
              url:
                'data:image/svg+xml;utf8,' +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="%23ff9800" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>'
                ),
              scaledSize: sizeAvailable ? new window.google.maps.Size(24, 24) : undefined,
            }}
          />
        )
      ))}
      
      {/* AdvancedMarker helper component - uses native AdvancedMarkerElement when available */}
      
      {/* AdvancedMarker component */}
      
    </GoogleMap>
  );
};

export default MapView;
