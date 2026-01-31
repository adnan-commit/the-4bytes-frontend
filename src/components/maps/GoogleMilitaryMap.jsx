// Google Maps Military Operational Map
// Integrates Google Maps with tactical overlays and military symbology

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

const GoogleMilitaryMap = ({ 
  selectedSoldiers = null, 
  children,
  className = "",
  showGrid = true,
  showOverlays = true,
  interactive = true
}) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState(null);

  // Sample tactical units with realistic positioning
  const allUnits = [
    { id: '1', type: 'soldier', lat: 30.2700, lng: -97.7400, label: 'Alpha 1', status: 'safe', callsign: 'ALPHA-1', health: 95 },
    { id: '2', type: 'soldier', lat: 30.2650, lng: -97.7450, label: 'Bravo 2', status: 'warning', callsign: 'BRAVO-2', health: 65 },
    { id: '3', type: 'soldier', lat: 30.2720, lng: -97.7380, label: 'Charlie 3', status: 'safe', callsign: 'CHARLIE-3', health: 88 },
    { id: '4', type: 'soldier', lat: 30.2680, lng: -97.7420, label: 'Delta 4', status: 'critical', callsign: 'DELTA-4', health: 25 },
    { id: '5', type: 'tank', lat: 30.2690, lng: -97.7410, label: 'Tank 01', status: 'safe', callsign: 'TANK-01', health: 90 },
    { id: '6', type: 'tank', lat: 30.2710, lng: -97.7390, label: 'Humvee 02', status: 'warning', callsign: 'HUMVEE-02', health: 70 },
    { id: '7', type: 'drone', lat: 30.2750, lng: -97.7480, label: 'Recon Drone', status: 'critical', callsign: 'DRONE-01', health: 100 },
    { id: '8', type: 'drone', lat: 30.2670, lng: -97.7460, label: 'Attack Drone', status: 'warning', callsign: 'DRONE-02', health: 100 },
    { id: '9', type: 'threat', lat: 30.2760, lng: -97.7350, label: 'Enemy Unit', status: 'critical', callsign: 'THREAT-01', health: 100 }
  ];

  // Filter units based on selected soldiers
  const filteredUnits = useMemo(() => {
    if (selectedSoldiers && selectedSoldiers.length > 0) {
      return allUnits.filter(unit => 
        unit.type !== 'soldier' || selectedSoldiers.includes(unit.id)
      );
    }
    return allUnits;
  }, [selectedSoldiers]);

  // Load Google Maps API
  useEffect(() => {
    const loadGoogleMaps = async () => {
      if (window.google && window.google.maps) {
        initMap();
        return;
      }

      // Load Google Maps script
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCkUOdZ5y7hMm0yrcCQoCvLwzdM6M8s5qk&libraries=geometry,places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      script.onerror = () => {
        console.error('Failed to load Google Maps API');
        // Fallback to static map if API fails
        setIsLoaded(true);
      };
      document.head.appendChild(script);
    };

    const initMap = () => {
      if (!mapRef.current) return;

      const googleMap = new window.google.maps.Map(mapRef.current, {
        center: { lat: 30.2672, lng: -97.7431 }, // Austin, TX as default
        zoom: 14,
        mapTypeId: window.google.maps.MapTypeId.SATELLITE,
        streetViewControl: false,
        fullscreenControl: false,
        mapTypeControl: false,
        zoomControl: false,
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
          },
          {
            featureType: "landscape",
            elementType: "geometry",
            stylers: [
              { color: "#2a4d3f" },
              { lightness: -20 }
            ]
          }
        ]
      });

      setMap(googleMap);
      setIsLoaded(true);

      // Add tactical markers
      filteredUnits.forEach(unit => {
        const marker = new window.google.maps.Marker({
          position: { lat: unit.lat, lng: unit.lng },
          map: googleMap,
          icon: {
            url: getMarkerIcon(unit.type, unit.status),
            scaledSize: new window.google.maps.Size(32, 32)
          },
          title: unit.callsign
        });

        // Add click listener
        marker.addListener('click', () => {
          setSelectedUnit(unit);
        });
      });

      // Add tactical overlays
      addTacticalOverlays(googleMap);
    };

    const getMarkerIcon = (type, status) => {
      const statusColors = {
        safe: '00ff41',
        warning: 'ffcc00',
        critical: 'ff1a1a',
        inactive: '808080'
      };

      const color = statusColors[status] || statusColors.inactive;
      
      let iconSvg;
      switch(type) {
        case 'soldier':
          iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14" fill="%23${color}" stroke="%23ffffff" stroke-width="2"/>
            <text x="16" y="21" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">👤</text>
          </svg>`;
          break;
        case 'tank':
          iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14" fill="%23${color}" stroke="%23ffffff" stroke-width="2"/>
            <text x="16" y="21" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">🚛</text>
          </svg>`;
          break;
        case 'drone':
          iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14" fill="%23${color}" stroke="%23ffffff" stroke-width="2"/>
            <text x="16" y="21" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">🛸</text>
          </svg>`;
          break;
        case 'threat':
          iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14" fill="%23${color}" stroke="%23ffffff" stroke-width="2"/>
            <text x="16" y="21" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">⚠️</text>
          </svg>`;
          break;
        default:
          iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14" fill="%23${color}" stroke="%23ffffff" stroke-width="2"/>
            <text x="16" y="21" font-family="Arial" font-size="16" text-anchor="middle" fill="%23ffffff">📍</text>
          </svg>`;
      }

      return `data:image/svg+xml;base64,${btoa(iconSvg)}`;
    };

    const addTacticalOverlays = (map) => {
      // Mission area boundary
      const missionArea = new window.google.maps.Circle({
        strokeColor: "#ffffff",
        strokeOpacity: 0.3,
        strokeWeight: 2,
        fillColor: "#1e90ff",
        fillOpacity: 0.05,
        map: map,
        center: { lat: 30.2672, lng: -97.7431 },
        radius: 2000, // meters
      });

      // Radar zones
      const radarZone = new window.google.maps.Circle({
        strokeColor: "#00c8ff",
        strokeOpacity: 0.2,
        strokeWeight: 1,
        fillColor: "#00c8ff",
        fillOpacity: 0.1,
        map: map,
        center: { lat: 30.2672, lng: -97.7431 },
        radius: 1500,
      });

      // Animate radar zone
      let opacity = 0.1;
      let direction = 1;
      setInterval(() => {
        opacity += 0.02 * direction;
        if (opacity >= 0.3) direction = -1;
        if (opacity <= 0.1) direction = 1;
        radarZone.setOptions({ fillOpacity: opacity, strokeOpacity: opacity * 1.5 });
      }, 1000);
    };

    loadGoogleMaps();
  }, []);

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'safe': return 'bg-status-safe border-status-safe';
      case 'warning': return 'bg-status-warning border-status-warning';
      case 'critical': return 'bg-status-critical border-status-critical';
      default: return 'bg-gray-500 border-gray-500';
    }
  };

  return (
    <div className={`relative rounded-lg ${className}`}>
      {/* Google Maps Container */}
      <div 
        ref={mapRef} 
        className="w-full h-full rounded-lg"
        style={{ minHeight: '400px', background: '#0a0f1d' }}
      />
      
      {/* Tactical Overlays (if map isn't loaded) */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-tactical-900/80 rounded-lg z-10">
          <div className="text-gray-300">Loading Google Maps...</div>
        </div>
      )}

      {/* Tactical Grid Overlay */}
      {showGrid && isLoaded && (
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{ 
            backgroundImage: `
              linear-gradient(rgba(100, 150, 100, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(100, 150, 100, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            zIndex: 10
          }}
        />
      )}

      {/* Mission Area Boundary (Overlay for demo) */}
      {showOverlays && isLoaded && (
        <div 
          className="absolute border-2 border-white/30 rounded-full pointer-events-none"
          style={{ 
            left: '20%', 
            top: '25%', 
            width: '60%', 
            height: '50%',
            background: 'radial-gradient(circle, rgba(30, 144, 255, 0.05) 0%, transparent 70%)',
            zIndex: 11
          }}
        >
          <div className="w-full h-full border border-white/20 rounded-full animate-pulse" />
        </div>
      )}

      {/* Children (Additional overlays) */}
      {children}

      {/* Zoom Controls */}
      {interactive && isLoaded && (
        <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50 z-20">
          <button 
            onClick={() => map && map.setZoom(map.getZoom() + 1)}
            className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
          >
            +
          </button>
          <button 
            onClick={() => map && map.setZoom(map.getZoom() - 1)}
            className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
          >
            −
          </button>
          <div className="text-xs text-gray-400 text-center mt-1">
            {isLoaded && map ? `${map.getZoom()}x` : 'Loading...'}
          </div>
        </div>
      )}

      {/* Unit Detail Panel */}
      {selectedUnit && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-tactical-800/95 backdrop-blur-sm rounded-lg p-4 border border-tactical-600/50 min-w-[300px] z-20"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-100">Unit Details</h3>
            <button 
              onClick={() => setSelectedUnit(null)}
              className="text-tactical-200 hover:text-gray-100"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-tactical-200 mb-1">Callsign</p>
              <p className="text-gray-100 font-medium">{selectedUnit.callsign}</p>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Type</p>
              <p className="text-gray-100 font-medium capitalize">{selectedUnit.type}</p>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Status</p>
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                selectedUnit.status === 'safe' ? 'bg-status-safe/20 text-status-safe' :
                selectedUnit.status === 'warning' ? 'bg-status-warning/20 text-status-warning' :
                'bg-status-critical/20 text-status-critical'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  selectedUnit.status === 'safe' ? 'bg-status-safe' :
                  selectedUnit.status === 'warning' ? 'bg-status-warning' :
                  'bg-status-critical'
                }`}></div>
                {selectedUnit.status.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Health</p>
              <p className="text-gray-100 font-medium">{selectedUnit.health}%</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GoogleMilitaryMap;