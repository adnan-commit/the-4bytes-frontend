import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import io from 'socket.io-client';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './RealTimeTacticalMap.css';
import { User, Shield, Heart, Zap } from 'lucide-react';

const RealTimeTacticalMap = ({ 
  missionCode = 'default',
  missionData = null,
  onSoldierSelect = null,
  showControls = true 
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const socketRef = useRef(null);
  const markersRef = useRef(new Map());
  const [soldiers, setSoldiers] = useState([]);
  const [selectedSoldier, setSelectedSoldier] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Mapbox access token
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || 'pk.eyJ1IjoiamFzb25jaGVuMTk5OSIsImEiOiJjbTNsdjRtZzAwMG1zMmpxdGZkb3Nrd2JkIn0.aCUPcQo2y8y1D1fkWdIA5g';

  // Initialize map and socket connection
  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    console.log('Initializing map with token:', MAPBOX_TOKEN);
    console.log('Map container:', mapContainer.current);

    // Initialize Mapbox
    mapboxgl.accessToken = MAPBOX_TOKEN;
    
    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/satellite-streets-v12',
        center: [-121.4037, 40.5911],
        zoom: 12,
        pitch: 45,
        bearing: 0,
        attributionControl: false
      });

      // Add controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
      map.current.addControl(new mapboxgl.FullscreenControl(), 'top-right');

      // Handle map load
      map.current.on('load', () => {
        console.log('Map loaded successfully');
        setMapLoaded(true);
        applyMilitaryTheme();
      });

      // Handle map errors
      map.current.on('error', (e) => {
        console.error('Map error:', e);
      });

    } catch (error) {
      console.error('Map initialization error:', error);
    }

    // Initialize Socket.IO connection
    socketRef.current = io('http://localhost:3000');
    
    socketRef.current.on('connect', () => {
      console.log('Connected to server');
      socketRef.current.emit('join-mission', missionCode);
    });

    // Handle initial soldier positions
    socketRef.current.on('soldier-positions', (soldierData) => {
      // If mission data is provided, use it to initialize soldiers
      let processedSoldiers = soldierData;
      if (missionData && missionData.soldiers) {
        processedSoldiers = missionData.soldiers.map(soldier => ({
          id: soldier.id || `S-${Math.random().toString(36).substr(2, 5)}`,
          lat: soldier.lat || 40.59 + (Math.random() - 0.5) * 0.02,
          lng: soldier.lng || -121.41 + (Math.random() - 0.5) * 0.02,
          status: soldier.status || 'normal',
          lastUpdate: new Date().toISOString()
        }));
      }
      setSoldiers(processedSoldiers);
      updateMapMarkers(processedSoldiers);
    });

    // Handle real-time soldier movement
    socketRef.current.on('soldier-moved', (data) => {
      setSoldiers(prev => prev.map(soldier => 
        soldier.id === data.soldierId 
          ? { ...soldier, lat: data.lat, lng: data.lng, status: data.status }
          : soldier
      ));
      
      updateSoldierMarker(data.soldierId, data.lat, data.lng, data.status);
    });

    // Handle soldier status changes
    socketRef.current.on('soldier-status-changed', (data) => {
      setSoldiers(prev => prev.map(soldier => 
        soldier.id === data.soldierId 
          ? { ...soldier, status: data.status }
          : soldier
      ));
      
      updateSoldierMarkerStatus(data.soldierId, data.status);
    });

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
      if (map.current) {
        map.current.remove();
      }
      markersRef.current.forEach(marker => marker.remove());
      markersRef.current.clear();
    };
  }, [missionCode]);

  // Apply military theme to map
  const applyMilitaryTheme = () => {
    if (!map.current) return;

    map.current.addLayer({
      id: 'dark-overlay',
      type: 'fill',
      source: {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [{
            type: 'Feature',
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [-180, -90],
                [180, -90],
                [180, 90],
                [-180, 90],
                [-180, -90]
              ]]
            }
          }]
        }
      },
      paint: {
        'fill-color': '#000000',
        'fill-opacity': 0.15
      }
    }, 'water');
  };

  // Update all map markers
  const updateMapMarkers = (soldierData) => {
    if (!map.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current.clear();

    // Add new markers
    soldierData.forEach(soldier => {
      createSoldierMarker(soldier);
    });
  };

  // Create a soldier marker
  const createSoldierMarker = (soldier) => {
    const el = document.createElement('div');
    el.className = 'soldier-marker';
    el.innerHTML = getSolderMarkerHTML(soldier.status);
    
    const marker = new mapboxgl.Marker({
      element: el,
      anchor: 'center'
    })
      .setLngLat([soldier.lng, soldier.lat])
      .addTo(map.current);

    // Add click handler
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      setSelectedSoldier(soldier);
      if (onSoldierSelect) {
        onSoldierSelect(soldier);
      }
    });

    markersRef.current.set(soldier.id, marker);
  };

  // Update soldier marker position
  const updateSoldierMarker = (soldierId, lat, lng, status) => {
    const marker = markersRef.current.get(soldierId);
    if (marker) {
      marker.setLngLat([lng, lat]);
      
      // Update marker appearance based on status
      const el = marker.getElement();
      el.innerHTML = getSolderMarkerHTML(status);
    }
  };

  // Update soldier marker status
  const updateSoldierMarkerStatus = (soldierId, status) => {
    const marker = markersRef.current.get(soldierId);
    if (marker) {
      const el = marker.getElement();
      el.innerHTML = getSolderMarkerHTML(status);
    }
  };

  // Get marker HTML based on status
  const getSolderMarkerHTML = (status) => {
    const statusConfig = getStatusConfig(status);
    return `
      <div class="relative">
        <div class="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg border-2 ${statusConfig.bgClass} ${statusConfig.borderClass}">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
          </svg>
        </div>
        ${status !== 'normal' ? `
          <div class="absolute -top-1 -right-1 w-3 h-3 rounded-full ${statusConfig.pulseClass} animate-ping"></div>
          <div class="absolute -top-1 -right-1 w-3 h-3 rounded-full ${statusConfig.bgClass}"></div>
        ` : ''}
      </div>
    `;
  };

  // Get status configuration
  const getStatusConfig = (status) => {
    switch (status) {
      case 'normal':
        return {
          bgClass: 'bg-green-500',
          borderClass: 'border-green-300',
          pulseClass: 'bg-green-400',
          label: 'NORMAL'
        };
      case 'injured':
        return {
          bgClass: 'bg-yellow-500',
          borderClass: 'border-yellow-300',
          pulseClass: 'bg-yellow-400',
          label: 'INJURED'
        };
      case 'critical':
        return {
          bgClass: 'bg-red-500',
          borderClass: 'border-red-300',
          pulseClass: 'bg-red-400',
          label: 'CRITICAL'
        };
      default:
        return {
          bgClass: 'bg-gray-500',
          borderClass: 'border-gray-300',
          pulseClass: 'bg-gray-400',
          label: 'UNKNOWN'
        };
    }
  };

  // Handle manual position update (for testing)
  const updateSoldierPosition = (soldierId, lat, lng) => {
    if (socketRef.current) {
      socketRef.current.emit('update-soldier-position', {
        soldierId,
        lat,
        lng,
        status: 'normal',
        missionCode
      });
    }
  };

  // Handle status update
  const updateSoldierStatus = (soldierId, status) => {
    if (socketRef.current) {
      socketRef.current.emit('update-soldier-status', {
        soldierId,
        status,
        missionCode
      });
    }
  };

  return (
    <div className="relative h-full w-full bg-tactical-900 rounded-lg overflow-hidden border border-panel-border">
      {/* Map Container */}
      <div 
        ref={mapContainer} 
        className="w-full h-full"
        style={{ 
          minHeight: '500px',
          height: '100%',
          width: '100%'
        }}
      />
      
      {/* Loading indicator */}
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-tactical-900/80 z-10">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-accent-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-100 font-medium">Loading tactical map...</p>
          </div>
        </div>
      )}

      {/* Map Controls */}
      {showControls && (
        <div className="absolute top-4 left-4 z-10 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-3 border border-panel-border">
          <h3 className="text-sm font-bold text-gray-100 mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-accent-cyan" />
            TACTICAL CONTROLS
          </h3>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-200">Normal</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-200">Injured</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-200">Critical</span>
            </div>
          </div>
        </div>
      )}

      {/* Soldier Info Panel */}
      {selectedSoldier && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 right-4 z-10 bg-tactical-800/95 backdrop-blur-sm rounded-lg p-4 border border-panel-border w-64"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-100">SOLDIER INFO</h3>
            <button 
              onClick={() => setSelectedSoldier(null)}
              className="text-tactical-400 hover:text-gray-100"
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-xs text-tactical-300">ID</p>
              <p className="text-sm font-medium text-gray-100">{selectedSoldier.id}</p>
            </div>
            
            <div>
              <p className="text-xs text-tactical-300">Position</p>
              <p className="text-sm font-mono text-gray-100">
                {selectedSoldier.lat.toFixed(6)}, {selectedSoldier.lng.toFixed(6)}
              </p>
            </div>
            
            <div>
              <p className="text-xs text-tactical-300">Status</p>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${getStatusConfig(selectedSoldier.status).bgClass}`}></div>
                <span className={`text-sm font-medium ${getStatusConfig(selectedSoldier.status).bgClass.replace('bg-', 'text-')}`}>
                  {getStatusConfig(selectedSoldier.status).label}
                </span>
              </div>
            </div>
            
            <div className="pt-2 border-t border-panel-border">
              <p className="text-xs text-tactical-300">Last Update</p>
              <p className="text-xs text-gray-100">
                {selectedSoldier.lastUpdate ? new Date(selectedSoldier.lastUpdate).toLocaleTimeString() : 'N/A'}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Status Legend */}
      <div className="absolute bottom-4 left-4 z-10 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-3 border border-panel-border">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-4 h-4 text-red-400" />
          <span className="text-xs font-bold text-gray-100">STATUS LEGEND</span>
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-gray-200">OK</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <span className="text-gray-200">Injured</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <span className="text-gray-200">Critical</span>
          </div>
        </div>
      </div>

      {/* Connection Status */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
          socketRef.current?.connected 
            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
            : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          <div className={`w-2 h-2 rounded-full ${socketRef.current?.connected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          {socketRef.current?.connected ? 'CONNECTED' : 'DISCONNECTED'}
        </div>
      </div>
    </div>
  );
};

export default RealTimeTacticalMap;