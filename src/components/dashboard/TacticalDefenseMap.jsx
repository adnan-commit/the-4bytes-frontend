// Tactical Defense Map Component
import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RestoredIconFactory } from '../icons/RestoredTacticalIcons';

const TacticalDefenseMap = ({ 
  children, 
  className = "", 
  showGrid = true, 
  showOverlays = true,
  zoom = 1,
  onZoomChange,
  selectedSoldiers = null
}) => {
  const mapRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [selectedUnit, setSelectedUnit] = useState(null);

  // Sample tactical units data
  const allUnits = [
    { id: '1', type: 'soldier', x: 25, y: 40, label: 'Alpha 1', status: 'safe', callsign: 'ALPHA-1' },
    { id: '2', type: 'soldier', x: 35, y: 50, label: 'Bravo 2', status: 'warning', callsign: 'BRAVO-2' },
    { id: '3', type: 'soldier', x: 30, y: 35, label: 'Charlie 3', status: 'safe', callsign: 'CHARLIE-3' },
    { id: '4', type: 'soldier', x: 28, y: 45, label: 'Delta 4', status: 'safe', callsign: 'DELTA-4' },
    { id: '5', type: 'vehicle', x: 45, y: 60, label: 'Tank 01', status: 'safe', callsign: 'TANK-01' },
    { id: '6', type: 'vehicle', x: 50, y: 70, label: 'Humvee 02', status: 'safe', callsign: 'HUMVEE-02' },
    { id: '7', type: 'threat', x: 60, y: 45, label: 'Enemy Unit', status: 'critical', callsign: 'THREAT-01' },
    { id: '8', type: 'threat', x: 70, y: 55, label: 'Drone', status: 'critical', callsign: 'THREAT-02' }
  ];

  // Filter units based on selected soldiers
  const filteredUnits = useMemo(() => {
    if (selectedSoldiers && selectedSoldiers.length > 0) {
      // Show only selected soldiers and general units
      return allUnits.filter(unit => 
        unit.type !== 'soldier' || selectedSoldiers.includes(unit.id)
      );
    }
    return allUnits;
  }, [selectedSoldiers]);

  // Handle mouse events for panning
  const handleMouseDown = (e) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (isDragging && mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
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

  // Status mapping helper
  const getStatusClass = (status) => {
    switch (status) {
      case 'safe': return 'text-status-safe';
      case 'warning': return 'text-status-warning';
      case 'critical': return 'text-status-critical';
      default: return 'text-gray-500';
    }
  };

  // Zoom controls
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.5, Math.min(3, zoom * delta));
    if (onZoomChange) onZoomChange(newZoom);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div 
      ref={mapRef}
      className={`relative overflow-hidden bg-tactical-900 rounded-lg ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      {/* Primary Satellite Terrain Layer */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at center, rgba(35, 75, 45, 0.9) 0%, rgba(25, 55, 35, 0.95) 70%, rgba(15, 35, 25, 1) 100%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1000' height='1000'%3E%3Cdefs%3E%3Cpattern id='terrain' patternUnits='userSpaceOnUse' width='1000' height='1000'%3E%3Crect width='1000' height='1000' fill='%231a2d1f'/%3E%3Cpath d='M0,200 Q250,150 500,220 Q750,280 1000,200' stroke='%232a4d3f' strokeWidth='1.5' fill='none'/%3E%3Cpath d='M0,400 Q300,350 600,420 Q800,450 1000,400' stroke='%232a4d3f' strokeWidth='1' fill='none'/%3E%3Cpath d='M0,600 Q200,550 400,620 Q700,680 1000,600' stroke='%232a4d3f' strokeWidth='1.2' fill='none'/%3E%3Cpath d='M0,800 Q350,750 700,820 Q850,850 1000,800' stroke='%232a4d3f' strokeWidth='0.8' fill='none'/%3E%3Ccircle cx='150' cy='180' r='60' fill='%23223f2d'/%3E%3Ccircle cx='750' cy='250' r='45' fill='%23223f2d'/%3E%3Ccircle cx='400' cy='380' r='70' fill='%23223f2d'/%3E%3Ccircle cx='850' cy='550' r='55' fill='%23223f2d'/%3E%3Ccircle cx='200' cy='720' r='65' fill='%23223f2d'/%3E%3Ccircle cx='600' cy='850' r='50' fill='%23223f2d'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='1000' height='1000' fill='url(%23terrain)'/%3E%3C/svg%3E")
          `,
          backgroundSize: 'cover',
          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
          transition: isDragging ? 'none' : 'transform 0.1s ease-out'
        }}
      />

      {/* Water Features Layer */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {/* Main River */}
        <path 
          d="M -50 650 Q 150 600, 300 680 Q 500 720, 700 650 Q 850 620, 1050 680" 
          stroke="rgba(64, 164, 223, 0.8)" 
          strokeWidth="25" 
          fill="none" 
          strokeLinecap="round"
        />
        {/* River tributary */}
        <path 
          d="M 200 400 Q 350 500, 450 520" 
          stroke="rgba(64, 164, 223, 0.6)" 
          strokeWidth="15" 
          fill="none" 
          strokeLinecap="round"
        />
        {/* Small stream */}
        <path 
          d="M 600 300 Q 650 350, 700 340" 
          stroke="rgba(64, 164, 223, 0.5)" 
          strokeWidth="8" 
          fill="none" 
          strokeLinecap="round"
        />
      </svg>

      {/* Terrain Elevation Features */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {/* Mountain Ranges */}
        <path 
          d="M 50 250 L 150 180 L 250 220 L 350 150 L 450 190 L 550 160 L 650 200 L 750 170 L 850 210 L 950 180" 
          stroke="rgba(160, 140, 120, 0.7)" 
          strokeWidth="8" 
          fill="rgba(160, 140, 120, 0.4)"
        />
        {/* Hills */}
        <ellipse cx="200" cy="500" rx="80" ry="40" fill="rgba(140, 120, 100, 0.3)" />
        <ellipse cx="700" cy="450" rx="60" ry="30" fill="rgba(140, 120, 100, 0.3)" />
        <ellipse cx="400" cy="750" rx="90" ry="45" fill="rgba(140, 120, 100, 0.3)" />
      </svg>

      {/* Vegetation Density Layer */}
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
        <div className="w-full h-full bg-gradient-to-br from-green-900/40 via-emerald-900/30 to-teal-900/40" />
      </div>

      {/* Road Network */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {/* Main Highway */}
        <path 
          d="M 50 500 L 950 500" 
          stroke="rgba(180, 170, 160, 0.8)" 
          strokeWidth="6" 
          strokeDasharray="8,4"
        />
        {/* Secondary Road */}
        <path 
          d="M 300 200 L 300 800" 
          stroke="rgba(180, 170, 160, 0.7)" 
          strokeWidth="4" 
          strokeDasharray="6,3"
        />
        {/* Dirt Track */}
        <path 
          d="M 100 350 Q 400 400, 700 350" 
          stroke="rgba(160, 150, 140, 0.6)" 
          strokeWidth="3" 
          strokeDasharray="4,2"
        />
      </svg>

      {/* Urban Settlement Areas */}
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
        <div className="w-full h-full bg-gray-700/60 border border-gray-500/70" />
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
        <div className="w-full h-full bg-gray-700/60 border border-gray-500/70" />
      </div>

      {/* Grid Overlay (Toggleable) */}
      {showGrid && (
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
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

      {/* Tactical Overlays */}
      {showOverlays && (
        <>
          {/* Operational Area Boundary */}
          <div 
            className="absolute border-2 border-blue-400/40 rounded-full pointer-events-none"
            style={{ 
              left: '20%', 
              top: '25%', 
              width: '60%', 
              height: '50%',
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`
            }}
          >
            <div className="w-full h-full bg-blue-500/5" />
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
              stroke="rgba(255, 255, 255, 0.3)" 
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
              stroke="rgba(255, 255, 200, 0.2)" 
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
              stroke="rgba(0, 200, 255, 0.2)" 
              strokeWidth="2"
            >
              <animate attributeName="stroke-opacity" values="0.2;0.4;0.2" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Secondary Radar */}
            <circle 
              cx="70%" 
              cy="60%" 
              r="20%" 
              fill="none" 
              stroke="rgba(0, 200, 255, 0.15)" 
              strokeWidth="1.5"
            >
              <animate attributeName="stroke-opacity" values="0.15;0.3;0.15" dur="4s" repeatCount="indefinite" />
            </circle>
          </svg>
        </>
      )}

      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30 pointer-events-none" />

      {/* Tactical Units */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
      >
        {filteredUnits.map(unit => {
          const IconComponent = RestoredIconFactory.getIcon(unit.type);
          const iconProps = {
            status: unit.status,
            size: 32,
            animated: unit.status === 'critical' || unit.status === 'warning',
            ...(unit.type === 'soldier' && { showMedical: unit.status !== 'safe' }),
            ...(unit.type === 'drone' && { threatLevel: unit.status === 'critical' ? 'high' : 'medium' })
          };
          
          return (
            <motion.div
              key={unit.id}
              className="absolute cursor-pointer z-10"
              style={{
                left: `${unit.x}%`,
                top: `${unit.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              whileHover={{ scale: 1.2, zIndex: 20 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedUnit(unit)}
            >
              <IconComponent {...iconProps} />
            </motion.div>
          );
        })}
        
        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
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
                  stroke="rgba(100, 200, 255, 0.4)" 
                  strokeWidth="1" 
                  strokeDasharray="5,5"
                />
              );
            }
            return null;
          })}
        </svg>

        {/* Custom Children */}
        {children}
      </div>

      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/80 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50">
        <button 
          onClick={() => onZoomChange && onZoomChange(Math.min(3, zoom + 0.2))}
          className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 text-lg font-bold transition-colors"
        >
          +
        </button>
        <button 
          onClick={() => onZoomChange && onZoomChange(Math.max(0.5, zoom - 0.2))}
          className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 text-lg font-bold transition-colors"
        >
          −
        </button>
        <div className="text-xs text-gray-400 text-center mt-1">
          {Math.round(zoom * 100)}%
        </div>
      </div>

      {/* Scale Indicator */}
      <div className="absolute bottom-4 left-4 bg-tactical-800/80 backdrop-blur-sm rounded px-3 py-2 border border-tactical-600/50 text-xs text-gray-300">
        <div className="flex items-center gap-2">
          <div className="w-16 h-1 bg-gray-400" />
          <span>{Math.round(500 / zoom)}m</span>
        </div>
      </div>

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
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(selectedUnit.status)}`}>
                <div className={`w-2 h-2 rounded-full ${
                  selectedUnit.status === 'safe' ? 'bg-status-safe' :
                  selectedUnit.status === 'warning' ? 'bg-status-warning' :
                  'bg-status-critical'
                }`}></div>
                {selectedUnit.status.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Position</p>
              <p className="text-gray-100 font-mono">{selectedUnit.x}%, {selectedUnit.y}%</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TacticalDefenseMap;