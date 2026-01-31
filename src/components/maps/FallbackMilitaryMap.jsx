// Fallback Military Map with Google Maps Style
// Robust implementation that works without external API dependencies

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

const FallbackMilitaryMap = ({ 
  selectedSoldiers = null, 
  children,
  className = "",
  showGrid = true,
  showOverlays = true,
  interactive = true
}) => {
  const mapRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState(null);

  // Sample tactical units with realistic positioning
  const allUnits = [
    { id: '1', type: 'soldier', x: 25, y: 40, label: 'Alpha 1', status: 'safe', callsign: 'ALPHA-1', health: 95 },
    { id: '2', type: 'soldier', x: 35, y: 50, label: 'Bravo 2', status: 'warning', callsign: 'BRAVO-2', health: 65 },
    { id: '3', type: 'soldier', x: 30, y: 35, label: 'Charlie 3', status: 'safe', callsign: 'CHARLIE-3', health: 88 },
    { id: '4', type: 'soldier', x: 28, y: 45, label: 'Delta 4', status: 'critical', callsign: 'DELTA-4', health: 25 },
    { id: '5', type: 'tank', x: 45, y: 60, label: 'Tank 01', status: 'safe', callsign: 'TANK-01', health: 90 },
    { id: '6', type: 'tank', x: 50, y: 70, label: 'Humvee 02', status: 'warning', callsign: 'HUMVEE-02', health: 70 },
    { id: '7', type: 'drone', x: 60, y: 45, label: 'Recon Drone', status: 'critical', callsign: 'DRONE-01', health: 100 },
    { id: '8', type: 'drone', x: 70, y: 55, label: 'Attack Drone', status: 'warning', callsign: 'DRONE-02', health: 100 },
    { id: '9', type: 'threat', x: 75, y: 40, label: 'Enemy Unit', status: 'critical', callsign: 'THREAT-01', health: 100 }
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

  // Handle mouse events for panning
  const handleMouseDown = (e) => {
    if (!interactive) return;
    setIsDragging(true);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (isDragging && interactive) {
      const deltaX = e.movementX;
      const deltaY = e.movementY;
      
      setPosition(prev => ({
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle zoom
  const handleZoom = (direction) => {
    setZoom(prev => Math.max(0.5, Math.min(2, prev + (direction * 0.1))));
  };

  // Handle wheel zoom
  const handleWheel = (e) => {
    if (interactive) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoom(prev => Math.max(0.5, Math.min(2, prev + delta)));
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'safe': return 'bg-status-safe border-status-safe';
      case 'warning': return 'bg-status-warning border-status-warning';
      case 'critical': return 'bg-status-critical border-status-critical';
      default: return 'bg-gray-500 border-gray-500';
    }
  };

  // Get unit icon based on type
  const getUnitIcon = (type, status) => {
    switch (type) {
      case 'soldier':
        return status === 'critical' ? '👤⚠️' : status === 'warning' ? '👤+' : '👤';
      case 'tank':
        return status === 'critical' ? '🚛⚠️' : status === 'warning' ? '🚛!' : '🚛';
      case 'drone':
        return status === 'critical' ? '🛸⚠️' : status === 'warning' ? '🛸!' : '🛸';
      case 'threat':
        return '⚠️';
      default:
        return '📍';
    }
  };

  return (
    <div 
      ref={mapRef}
      className={`relative overflow-hidden rounded-lg ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      style={{ cursor: interactive && isDragging ? 'grabbing' : 'grab' }}
    >
      {/* Google Maps Style Satellite Terrain Base */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at center, #2a4d3f 0%, #1a3b2d 70%, #0c1a12 100%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1000' height='1000'%3E%3Cdefs%3E%3Cpattern id='satellite' patternUnits='userSpaceOnUse' width='1000' height='1000'%3E%3Crect width='1000' height='1000' fill='%231a3b2d'/%3E%3Cpath d='M0,200 Q250,150 500,220 Q750,280 1000,200' stroke='%232a4d3f' strokeWidth='2' fill='none'/%3E%3Cpath d='M0,400 Q300,350 600,420 Q800,450 1000,400' stroke='%232a4d3f' strokeWidth='1.5' fill='none'/%3E%3Cpath d='M0,600 Q200,550 400,620 Q700,680 1000,600' stroke='%232a4d3f' strokeWidth='1.8' fill='none'/%3E%3Cpath d='M0,800 Q350,750 700,820 Q850,850 1000,800' stroke='%232a4d3f' strokeWidth='1.2' fill='none'/%3E%3Ccircle cx='150' cy='180' r='60' fill='%23223f2d'/%3E%3Ccircle cx='750' cy='250' r='45' fill='%23223f2d'/%3E%3Ccircle cx='400' cy='380' r='70' fill='%23223f2d'/%3E%3Ccircle cx='850' cy='550' r='55' fill='%23223f2d'/%3E%3Ccircle cx='200' cy='720' r='65' fill='%23223f2d'/%3E%3Ccircle cx='600' cy='850' r='50' fill='%23223f2d'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='1000' height='1000' fill='url(%23satellite)'/%3E%3C/svg%3E"),
            linear-gradient(45deg, #2a4d3f 25%, transparent 25%), 
            linear-gradient(-45deg, #2a4d3f 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #2a4d3f 75%), 
            linear-gradient(-45deg, transparent 75%, #2a4d3f 75%)
          `,
          backgroundSize: 'cover, 40px 40px, 40px 40px, 40px 40px, 40px 40px',
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
          transition: isDragging ? 'none' : 'transform 0.1s ease-out'
        }}
      />

      {/* Water Features (Google Maps style) */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {/* River System */}
        <path 
          d="M -50 650 Q 150 600, 300 680 Q 500 720, 700 650 Q 850 620, 1050 680" 
          stroke="rgba(64, 164, 223, 0.4)" 
          strokeWidth="25" 
          fill="none" 
          strokeLinecap="round"
        />
        {/* Stream */}
        <path 
          d="M 200 400 Q 350 500, 450 520" 
          stroke="rgba(64, 164, 223, 0.3)" 
          strokeWidth="15" 
          fill="none" 
          strokeLinecap="round"
        />
        {/* Lake */}
        <ellipse cx="750" cy="300" rx="80" ry="40" fill="rgba(64, 164, 223, 0.5)" />
      </svg>

      {/* Terrain Elevation (Google Maps style) */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {/* Mountain Range */}
        <path 
          d="M 50 250 L 150 180 L 250 220 L 350 150 L 450 190 L 550 160 L 650 200 L 750 170 L 850 210 L 950 180" 
          stroke="rgba(160, 140, 120, 0.6)" 
          strokeWidth="8" 
          fill="rgba(160, 140, 120, 0.3)"
        />
        {/* Hills */}
        <ellipse cx="200" cy="500" rx="80" ry="40" fill="rgba(140, 120, 100, 0.3)" />
        <ellipse cx="700" cy="450" rx="60" ry="30" fill="rgba(140, 120, 100, 0.3)" />
        <ellipse cx="400" cy="750" rx="90" ry="45" fill="rgba(140, 120, 100, 0.3)" />
      </svg>

      {/* Agricultural Fields (Google Maps style) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ 
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
          maskImage: `
            radial-gradient(ellipse at 15% 30%, black 0%, transparent 70%),
            radial-gradient(ellipse at 85% 60%, black 0%, transparent 65%),
            radial-gradient(ellipse at 45% 20%, black 0%, transparent 60%),
            radial-gradient(ellipse at 25% 75%, black 0%, transparent 65%),
            radial-gradient(ellipse at 70% 40%, black 0%, transparent 55%)
          `,
          maskComposite: 'add'
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-amber-800/30 via-green-900/20 to-olive-700/25" />
      </div>

      {/* Road Network (Google Maps style) */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {/* Main Highway */}
        <path 
          d="M 50 500 L 950 500" 
          stroke="rgba(180, 170, 160, 0.5)" 
          strokeWidth="4" 
          strokeDasharray="8,4"
        />
        {/* Secondary Roads */}
        <path 
          d="M 300 200 L 300 800" 
          stroke="rgba(180, 170, 160, 0.4)" 
          strokeWidth="2" 
          strokeDasharray="6,3"
        />
        <path 
          d="M 100 350 Q 400 400, 700 350" 
          stroke="rgba(180, 170, 160, 0.4)" 
          strokeWidth="2" 
          strokeDasharray="4,2"
        />
      </svg>

      {/* Urban Areas (Google Maps style) */}
      <div 
        className="absolute pointer-events-none"
        style={{ 
          left: '65%', 
          top: '30%', 
          width: '12%', 
          height: '8%',
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`
        }}
      >
        <div className="w-full h-full bg-gray-700/40 border border-gray-500/50" />
      </div>

      <div 
        className="absolute pointer-events-none"
        style={{ 
          left: '25%', 
          top: '65%', 
          width: '8%', 
          height: '6%',
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`
        }}
      >
        <div className="w-full h-full bg-gray-700/40 border border-gray-500/50" />
      </div>

      {/* Tactical Grid Overlay */}
      {showGrid && (
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{ 
            backgroundImage: `
              linear-gradient(rgba(100, 150, 100, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(100, 150, 100, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: `${40 * zoom}px ${40 * zoom}px`,
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`
          }}
        />
      )}

      {/* Operational Overlays */}
      {showOverlays && (
        <>
          {/* Mission Area Boundary */}
          <div 
            className="absolute border-2 border-white/30 rounded-full pointer-events-none"
            style={{ 
              left: '20%', 
              top: '25%', 
              width: '60%', 
              height: '50%',
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
              background: 'radial-gradient(circle, rgba(30, 144, 255, 0.05) 0%, transparent 70%)'
            }}
          >
            <div className="w-full h-full border border-white/20 rounded-full animate-pulse" />
          </div>

          {/* Geofence Boundaries */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
          >
            {/* Perimeter Fence */}
            <rect 
              x="10%" 
              y="15%" 
              width="80%" 
              height="70%" 
              fill="none" 
              stroke="rgba(255, 255, 255, 0.2)" 
              strokeWidth="2" 
              strokeDasharray="10,5"
            />
            {/* Inner Security Zone */}
            <rect 
              x="25%" 
              y="30%" 
              width="50%" 
              height="40%" 
              fill="none" 
              stroke="rgba(255, 255, 200, 0.1)" 
              strokeWidth="1" 
              strokeDasharray="8,4"
            />
          </svg>

          {/* Radar Coverage Zones */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
          >
            {/* Primary Radar */}
            <circle 
              cx="30%" 
              cy="40%" 
              r="25%" 
              fill="none" 
              stroke="rgba(0, 200, 255, 0.1)" 
              strokeWidth="2"
            >
              <animate attributeName="stroke-opacity" values="0.1;0.3;0.1" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Secondary Radar */}
            <circle 
              cx="70%" 
              cy="60%" 
              r="20%" 
              fill="none" 
              stroke="rgba(0, 200, 255, 0.08)" 
              strokeWidth="1.5"
            >
              <animate attributeName="stroke-opacity" values="0.08;0.2;0.08" dur="4s" repeatCount="indefinite" />
            </circle>
          </svg>
        </>
      )}

      {/* Tactical Symbols */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {filteredUnits.map(unit => (
          <motion.div
            key={unit.id}
            className={`absolute w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer border-2 shadow-lg z-10 ${getStatusColor(unit.status)}`}
            style={{
              left: `${unit.x}%`,
              top: `${unit.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            whileHover={{ scale: 1.2, zIndex: 20 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedUnit(unit)}
          >
            <span className="text-sm">{getUnitIcon(unit.type, unit.status)}</span>
          </motion.div>
        ))}
      </div>

      {/* Connection Lines */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {filteredUnits.filter(u => u.type === 'soldier').slice(0, -1).map((unit, index) => {
          const nextUnit = filteredUnits.filter(u => u.type === 'soldier')[index + 1];
          if (nextUnit) {
            return (
              <line 
                key={`${unit.id}-${nextUnit.id}`}
                x1={`${unit.x}%`} 
                y1={`${unit.y}%`} 
                x2={`${nextUnit.x}%`} 
                y2={`${nextUnit.y}%`} 
                stroke="rgba(100, 200, 255, 0.3)" 
                strokeWidth="1" 
                strokeDasharray="5,5"
              />
            );
          }
          return null;
        })}
      </svg>

      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30 pointer-events-none" />

      {/* Children (Additional overlays) */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {children}
      </div>

      {/* Zoom Controls */}
      {interactive && (
        <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50 z-20">
          <button 
            onClick={() => handleZoom(0.1)}
            className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
          >
            +
          </button>
          <button 
            onClick={() => handleZoom(-0.1)}
            className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
          >
            −
          </button>
          <div className="text-xs text-gray-400 text-center mt-1">
            {Math.round(zoom * 100)}%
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

export default FallbackMilitaryMap;