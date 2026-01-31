// Google Maps Satellite Integration for SENTINEL TSA
// Professional tactical map with Google Maps satellite imagery

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const GoogleSatelliteMap = ({ 
  center = { lat: 30.2672, lng: -97.7431 }, // Default: Austin, TX
  zoom = 12,
  children,
  className = "",
  showControls = true,
  showOverlays = true
}) => {
  const mapRef = useRef(null);
  const googleMapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load Google Maps API
  useEffect(() => {
    const loadGoogleMaps = () => {
      if (window.google && window.google.maps) {
        initMap();
        return;
      }

      // Check if script is already loading
      if (document.querySelector('#google-maps-script')) {
        const checkInterval = setInterval(() => {
          if (window.google && window.google.maps) {
            clearInterval(checkInterval);
            initMap();
          }
        }, 100);
        return;
      }

      // Load Google Maps script
      const script = document.createElement('script');
      script.id = 'google-maps-script';
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=geometry`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    };

    const initMap = () => {
      if (!mapRef.current) return;

      const googleMap = new window.google.maps.Map(mapRef.current, {
        center: center,
        zoom: zoom,
        mapTypeId: window.google.maps.MapTypeId.SATELLITE,
        streetViewControl: false,
        fullscreenControl: false,
        mapTypeControl: false,
        styles: [
          // Darken satellite imagery for tactical display
          {
            featureType: "all",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "administrative",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "poi",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "road",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "transit",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [
              { color: "#1a3b5d" },
              { lightness: -20 }
            ]
          }
        ]
      });

      // Add tactical styling overlay
      const tacticalOverlay = document.createElement('div');
      tacticalOverlay.className = 'tactical-overlay';
      tacticalOverlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(ellipse at center, transparent 60%, rgba(10, 15, 29, 0.4) 100%);
        pointer-events: none;
        z-index: 10;
      `;
      mapRef.current.appendChild(tacticalOverlay);

      setMap(googleMap);
      setIsLoaded(true);
    };

    loadGoogleMaps();

    return () => {
      if (map) {
        // Cleanup if needed
      }
    };
  }, [center, zoom]);

  // Tactical grid overlay
  const TacticalGrid = () => (
    <div 
      className="absolute inset-0 opacity-20 pointer-events-none"
      style={{ 
        backgroundImage: `
          linear-gradient(rgba(100, 150, 100, 0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(100, 150, 100, 0.3) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        zIndex: 5
      }}
    />
  );

  // Tactical overlays
  const TacticalOverlays = () => (
    <>
      {/* Operational Area Boundary */}
      <div 
        className="absolute border-2 border-blue-400/40 rounded-lg pointer-events-none"
        style={{ 
          left: '15%', 
          top: '20%', 
          width: '70%', 
          height: '60%',
          background: 'radial-gradient(circle, rgba(30, 144, 255, 0.1) 0%, transparent 70%)',
          zIndex: 6
        }}
      />
      
      {/* Geofence Boundaries */}
      <div 
        className="absolute border border-white/30 rounded pointer-events-none"
        style={{ 
          left: '10%', 
          top: '15%', 
          width: '80%', 
          height: '70%',
          zIndex: 6
        }}
      />
    </>
  );

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      {/* Google Maps Container */}
      <div 
        ref={mapRef} 
        className="w-full h-full"
        style={{ background: '#0a0f1d' }}
      />
      
      {/* Tactical Overlays */}
      {isLoaded && showOverlays && (
        <>
          <TacticalGrid />
          <TacticalOverlays />
        </>
      )}
      
      {/* Children (Units, Markers) */}
      {isLoaded && (
        <div className="absolute inset-0 z-20">
          {children}
        </div>
      )}
      
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-tactical-900/80 z-30">
          <div className="text-gray-300">Loading Satellite View...</div>
        </div>
      )}
      
      {/* Controls */}
      {showControls && isLoaded && (
        <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50 z-30">
          <button 
            onClick={() => map && map.setZoom(map.getZoom() + 1)}
            className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
          >
            +
          </button>
          <button 
            onClick={() => map && map.setZoom(map.getZoom() - 1)}
            className="w-8 h-8 flex items-center justify-center bg-tactual-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
          >
            −
          </button>
        </div>
      )}
    </div>
  );
};

// Enhanced Tactical Map with Google Satellite
export const EnhancedTacticalMap = ({ 
  selectedSoldiers = null,
  children,
  className = "",
  showGrid = true,
  showOverlays = true
}) => {
  const [zoom, setZoom] = useState(12);
  const [center, setCenter] = useState({ lat: 30.2672, lng: -97.7431 });
  const [mapInstance, setMapInstance] = useState(null);
  const mapContainerRef = useRef(null);

  // Sample tactical units with realistic coordinates
  const allUnits = [
    { id: '1', type: 'soldier', lat: 30.2700, lng: -97.7400, label: 'Alpha 1', status: 'safe', callsign: 'ALPHA-1' },
    { id: '2', type: 'soldier', lat: 30.2650, lng: -97.7450, label: 'Bravo 2', status: 'warning', callsign: 'BRAVO-2' },
    { id: '3', type: 'soldier', lat: 30.2720, lng: -97.7380, label: 'Charlie 3', status: 'safe', callsign: 'CHARLIE-3' },
    { id: '4', type: 'soldier', lat: 30.2680, lng: -97.7420, label: 'Delta 4', status: 'safe', callsign: 'DELTA-4' },
    { id: '5', type: 'vehicle', lat: 30.2690, lng: -97.7410, label: 'Tank 01', status: 'safe', callsign: 'TANK-01' },
    { id: '6', type: 'vehicle', lat: 30.2710, lng: -97.7390, label: 'Humvee 02', status: 'warning', callsign: 'HUMVEE-02' },
    { id: '7', type: 'threat', lat: 30.2750, lng: -97.7480, label: 'Enemy Unit', status: 'critical', callsign: 'THREAT-01' },
    { id: '8', type: 'drone', lat: 30.2670, lng: -97.7460, label: 'Recon Drone', status: 'warning', callsign: 'DRONE-01' }
  ];

  // Filter units based on selected soldiers
  const filteredUnits = selectedSoldiers && selectedSoldiers.length > 0
    ? allUnits.filter(unit => unit.type !== 'soldier' || selectedSoldiers.includes(unit.id))
    : allUnits;

  // Initialize Google Maps
  useEffect(() => {
    const initMap = () => {
      if (!mapContainerRef.current || window.mapInitialized) return;
      
      const map = new window.google.maps.Map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        mapTypeId: window.google.maps.MapTypeId.SATELLITE,
        streetViewControl: false,
        fullscreenControl: false,
        mapTypeControl: false,
        styles: [
          {
            featureType: "all",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "administrative",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "poi",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "road",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          }
        ]
      });

      setMapInstance(map);
      window.mapInitialized = true;

      // Add tactical markers
      filteredUnits.forEach(unit => {
        const marker = new window.google.maps.Marker({
          position: { lat: unit.lat, lng: unit.lng },
          map: map,
          icon: {
            url: getIconUrl(unit.type, unit.status),
            scaledSize: new window.google.maps.Size(32, 32)
          },
          title: unit.label
        });

        // Add click listener
        marker.addListener('click', () => {
          // Handle unit selection
          console.log('Selected unit:', unit);
        });
      });
    };

    // Load Google Maps API if not already loaded
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY`;
      script.async = true;
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, [center, zoom, filteredUnits]);

  // Get icon URL based on type and status
  const getIconUrl = (type, status) => {
    const baseUrl = 'data:image/svg+xml;base64,';
    const statusColors = {
      safe: '%2300ff41',
      warning: '%23ffcc00',
      critical: '%23ff1a1a',
      inactive: '%23808080'
    };
    
    const color = statusColors[status] || statusColors.inactive;
    
    let iconSvg;
    switch(type) {
      case 'soldier':
        iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${color}" stroke="%23ffffff" stroke-width="2"/><text x="16" y="20" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">👤</text></svg>`;
        break;
      case 'vehicle':
        iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${color}" stroke="%23ffffff" stroke-width="2"/><text x="16" y="20" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">🚛</text></svg>`;
        break;
      case 'threat':
        iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${color}" stroke="%23ffffff" stroke-width="2"/><text x="16" y="20" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">⚠️</text></svg>`;
        break;
      case 'drone':
        iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${color}" stroke="%23ffffff" stroke-width="2"/><text x="16" y="20" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">🛸</text></svg>`;
        break;
      default:
        iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${color}" stroke="%23ffffff" stroke-width="2"/><text x="16" y="20" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">📍</text></svg>`;
    }
    
    return baseUrl + btoa(iconSvg);
  };

  return (
    <div className={`relative ${className}`}>
      <div 
        ref={mapContainerRef}
        className="w-full h-full rounded-lg"
        style={{ minHeight: '400px' }}
      />
      
      {/* Overlay controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50 z-10">
        <button 
          onClick={() => mapInstance && mapInstance.setZoom(mapInstance.getZoom() + 1)}
          className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
        >
          +
        </button>
        <button 
          onClick={() => mapInstance && mapInstance.setZoom(mapInstance.getZoom() - 1)}
          className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
        >
          −
        </button>
      </div>
      
      {/* Loading indicator */}
      {!mapInstance && (
        <div className="absolute inset-0 flex items-center justify-center bg-tactical-900/80 rounded-lg z-20">
          <div className="text-gray-300">Loading Satellite Map...</div>
        </div>
      )}
    </div>
  );
};

export default EnhancedTacticalMap;