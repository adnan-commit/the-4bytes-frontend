// Fallback Satellite Map - Google Maps Style without API key
// Shows the visual style you want while awaiting API key

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FallbackSatelliteMap = ({ 
  selectedSoldiers = null,
  children,
  className = "",
  showGrid = true,
  showOverlays = true
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Sample tactical units
  const allUnits = [
    { id: '1', type: 'soldier', x: 25, y: 40, label: 'Alpha 1', status: 'safe', callsign: 'ALPHA-1' },
    { id: '2', type: 'soldier', x: 35, y: 50, label: 'Bravo 2', status: 'warning', callsign: 'BRAVO-2' },
    { id: '3', type: 'soldier', x: 30, y: 35, label: 'Charlie 3', status: 'safe', callsign: 'CHARLIE-3' },
    { id: '4', type: 'soldier', x: 28, y: 45, label: 'Delta 4', status: 'safe', callsign: 'DELTA-4' },
    { id: '5', type: 'vehicle', x: 45, y: 60, label: 'Tank 01', status: 'safe', callsign: 'TANK-01' },
    { id: '6', type: 'vehicle', x: 50, y: 70, label: 'Humvee 02', status: 'warning', callsign: 'HUMVEE-02' },
    { id: '7', type: 'threat', x: 60, y: 45, label: 'Enemy Unit', status: 'critical', callsign: 'THREAT-01' },
    { id: '8', type: 'drone', x: 70, y: 55, label: 'Recon Drone', status: 'warning', callsign: 'DRONE-01' }
  ];

  // Filter units based on selected soldiers
  const filteredUnits = selectedSoldiers && selectedSoldiers.length > 0
    ? allUnits.filter(unit => unit.type !== 'soldier' || selectedSoldiers.includes(unit.id))
    : allUnits;

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Get status styling
  const getStatusStyle = (status) => {
    switch (status) {
      case 'safe': return 'bg-status-safe border-status-safe';
      case 'warning': return 'bg-status-warning border-status-warning';
      case 'critical': return 'bg-status-critical border-status-critical';
      default: return 'bg-gray-500 border-gray-500';
    }
  };

  // Get icon character
  const getIconChar = (type) => {
    switch (type) {
      case 'soldier': return '👤';
      case 'vehicle': return '🚛';
      case 'threat': return '⚠️';
      case 'drone': return '🛸';
      default: return '📍';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Satellite Background */}
      <div 
        className="absolute inset-0 w-full h-full rounded-lg overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(135deg, #1a3b2d 0%, #254d3a 50%, #1a3b2d 100%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cdefs%3E%3Cpattern id='satellite' patternUnits='userSpaceOnUse' width='200' height='200'%3E%3Crect width='200' height='200' fill='%231a3b2d'/%3E%3Cpath d='M0,50 Q50,40 100,50 T200,50' stroke='%232a5d45' strokeWidth='0.5' fill='none'/%3E%3Cpath d='M0,100 Q50,90 100,100 T200,100' stroke='%232a5d45' strokeWidth='0.3' fill='none'/%3E%3Cpath d='M0,150 Q50,140 100,150 T200,150' stroke='%232a5d45' strokeWidth='0.4' fill='none'/%3E%3Cellipse cx='50' cy='75' rx='25' ry='15' fill='%23224a36'/%3E%3Cellipse cx='150' cy='125' rx='30' ry='18' fill='%23224a36'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23satellite)'/%3E%3C/svg%3E")
          `,
          backgroundSize: 'cover'
        }}
      />

      {/* Water Features */}
      <svg className="absolute inset-0 w-full h-full">
        {/* River */}
        <path 
          d="M -20 120 Q 80 100, 150 130 Q 250 150, 320 120" 
          stroke="rgba(64, 164, 223, 0.7)" 
          strokeWidth="20" 
          fill="none" 
        />
        {/* Lake */}
        <ellipse 
          cx="250" 
          cy="80" 
          rx="30" 
          ry="20" 
          fill="rgba(64, 164, 223, 0.6)" 
        />
      </svg>

      {/* Terrain Features */}
      <svg className="absolute inset-0 w-full h-full">
        {/* Mountain Range */}
        <path 
          d="M 20 180 L 60 140 L 100 160 L 140 120 L 180 150 L 220 130 L 260 160 L 300 140" 
          stroke="rgba(120, 100, 80, 0.8)" 
          strokeWidth="6" 
          fill="rgba(120, 100, 80, 0.5)"
        />
        {/* Hills */}
        <ellipse cx="80" cy="100" rx="25" ry="15" fill="rgba(100, 80, 60, 0.4)" />
        <ellipse cx="200" cy="90" rx="35" ry="20" fill="rgba(100, 80, 60, 0.4)" />
      </svg>

      {/* Road Network */}
      <svg className="absolute inset-0 w-full h-full">
        {/* Main Road */}
        <path 
          d="M 0 100 L 320 100" 
          stroke="rgba(180, 170, 160, 0.6)" 
          strokeWidth="4" 
          strokeDasharray="8,4"
        />
        {/* Secondary Road */}
        <path 
          d="M 160 0 L 160 200" 
          stroke="rgba(180, 170, 160, 0.5)" 
          strokeWidth="3" 
          strokeDasharray="6,3"
        />
      </svg>

      {/* Tactical Grid */}
      {showGrid && (
        <div 
          className="absolute inset-0 opacity-20"
          style={{ 
            backgroundImage: `
              linear-gradient(rgba(100, 150, 100, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(100, 150, 100, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      )}

      {/* Tactical Overlays */}
      {showOverlays && (
        <>
          {/* Operational Area */}
          <div 
            className="absolute border-2 border-blue-400/40 rounded-lg"
            style={{ 
              left: '15%', 
              top: '20%', 
              width: '70%', 
              height: '60%',
              background: 'radial-gradient(circle, rgba(30, 144, 255, 0.1) 0%, transparent 70%)'
            }}
          />
          
          {/* Geofence */}
          <div 
            className="absolute border border-white/30 rounded"
            style={{ 
              left: '10%', 
              top: '15%', 
              width: '80%', 
              height: '70%'
            }}
          />
        </>
      )}

      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30" />

      {/* Tactical Units */}
      {isLoaded && (
        <div className="absolute inset-0">
          {filteredUnits.map(unit => (
            <motion.div
              key={unit.id}
              className={`absolute w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer border-2 shadow-lg z-10 ${getStatusStyle(unit.status)}`}
              style={{
                left: `${unit.x}%`,
                top: `${unit.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
            >
              {getIconChar(unit.type)}
            </motion.div>
          ))}
        </div>
      )}

      {/* Children */}
      {children}

      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-tactical-900/80 rounded-lg z-20">
          <div className="text-gray-300">Loading Satellite View...</div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50 z-10">
        <button className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold">
          +
        </button>
        <button className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold">
          −
        </button>
      </div>
    </div>
  );
};

export default FallbackSatelliteMap;