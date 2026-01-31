import { useState, useEffect, useRef, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, Maximize2, Layers, Navigation, AlertTriangle, Crosshair, Activity, Radar, MapPin, Wind } from 'lucide-react'

const initialMarkers = [
  { id: '1', type: 'soldier', x: 25, y: 40, label: 'Alpha 1', status: 'safe', rank: 'SGT', health: 95, ammo: 120 },
  { id: '2', type: 'soldier', x: 35, y: 50, label: 'Bravo 2', status: 'warning', rank: 'CPL', health: 72, ammo: 85 },
  { id: '3', type: 'soldier', x: 30, y: 35, label: 'Charlie 3', status: 'safe', rank: 'PVT', health: 88, ammo: 140 },
  { id: '4', type: 'soldier', x: 28, y: 45, label: 'Delta 4', status: 'safe', rank: 'PFC', health: 91, ammo: 110 },
  { id: '5', type: 'threat', x: 60, y: 45, label: 'Drone Detected', status: 'critical', info: '250m NW - HIGH THREAT', threatLevel: 'CRITICAL' },
  { id: '6', type: 'threat', x: 70, y: 55, label: 'Enemy Unit', status: 'critical', info: '400m E - ARMED GROUP', threatLevel: 'HIGH' },
  { id: '7', type: 'vehicle', x: 45, y: 60, label: 'Tank 01', status: 'safe', fuel: 85, ammo: 220 },
  { id: '8', type: 'vehicle', x: 50, y: 70, label: 'Humvee 02', status: 'safe', fuel: 65, ammo: 180 },
  { id: '9', type: 'poi', x: 15, y: 75, label: 'Hospital', status: 'neutral', category: 'Civilian Structure' },
  { id: '10', type: 'poi', x: 75, y: 25, label: 'Base Camp', status: 'safe', category: 'Military Installation' },
]

// Option 1: Use the new TacticalDefenseMap component
import TacticalDefenseMap from './TacticalDefenseMap';

// Option 2: Use the 3D Desert Tactical Map
import Desert3DTacticalMap from '../maps/Desert3DTacticalMap';

export default function TacticalMap({ selectedSoldiers = null }) {
  // For immediate use, you can replace the existing map with:
  // return <TacticalDefenseMap />;
  
  // Or use the 3D Desert Tactical Map
  // return <Desert3DTacticalMap selectedSoldiers={selectedSoldiers} />;
  
  // Or keep existing implementation and gradually migrate
  const [markers, setMarkers] = useState(initialMarkers)
  const [zoom, setZoom] = useState(1)
  const [selectedMarker, setSelectedMarker] = useState(null)
  const [weatherData, setWeatherData] = useState({ wind: '12 knots', temp: '28°C', visibility: '8km' })
  const [displayMode, setDisplayMode] = useState('satellite') // tactical, heat, satellite

  // Filter markers based on selected soldiers
  const filteredMarkers = useMemo(() => {
    if (selectedSoldiers && selectedSoldiers.length > 0) {
      // Show only selected soldiers and general markers
      const soldierIds = selectedSoldiers.map(id => parseInt(id));
      return initialMarkers.filter(marker => 
        marker.type !== 'soldier' || soldierIds.includes(parseInt(marker.id))
      );
    }
    return initialMarkers;
  }, [selectedSoldiers]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkers(prev => prev.map(marker => {
        if (marker.type === 'soldier') {
          // More realistic movement patterns
          const movement = (Math.random() - 0.5) * 1.5
          return { 
            ...marker, 
            x: Math.max(10, Math.min(90, marker.x + movement)),
            y: Math.max(10, Math.min(90, marker.y + movement)),
            health: Math.max(0, marker.health - Math.random() * 0.5) // Gradual health change
          }
        }
        return marker
      }))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="panel h-full flex flex-col">
      {/* Header with Controls */}
      <div className="flex items-center justify-between p-4 border-b border-panel-border">
        <div>
          <h2 className="text-sm font-semibold text-gray-100">Tactical Map - Operational Theater</h2>
          <p className="text-xs text-tactical-100 mt-1">Real-time position tracking & threat assessment</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-tactical-700/50 p-1 rounded">
            <button 
              onClick={() => setDisplayMode('satellite')}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${displayMode === 'satellite' ? 'bg-accent-cyan text-tactical-900' : 'text-tactical-100 hover:text-accent-cyan'}`}
            >
              Satellite
            </button>
            <button 
              onClick={() => setDisplayMode('tactical')}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${displayMode === 'tactical' ? 'bg-accent-cyan text-tactical-900' : 'text-tactical-100 hover:text-accent-cyan'}`}
            >
              Tactical
            </button>
            <button 
              onClick={() => setDisplayMode('heat')}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${displayMode === 'heat' ? 'bg-accent-cyan text-tactical-900' : 'text-tactical-100 hover:text-accent-cyan'}`}
            >
              Heat
            </button>
          </div>
          <button className="p-1.5 hover:bg-tactical-600 rounded transition-colors" title="Layer Management"><Layers className="w-4 h-4 text-tactical-100" /></button>
          <button onClick={() => setZoom(z => Math.min(z + 0.2, 2.5))} className="p-1.5 hover:bg-tactical-600 rounded transition-colors" title="Zoom In"><ZoomIn className="w-4 h-4 text-tactical-100" /></button>
          <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} className="p-1.5 hover:bg-tactical-600 rounded transition-colors" title="Zoom Out"><ZoomOut className="w-4 h-4 text-tactical-100" /></button>
          <button className="p-1.5 hover:bg-tactical-600 rounded transition-colors" title="Fullscreen"><Maximize2 className="w-4 h-4 text-tactical-100" /></button>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative overflow-hidden bg-tactical-800 rounded-b-lg grid grid-cols-1" style={{ minHeight: '400px' }}>
        {/* Display Mode Background */}
        <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ 
          backgroundImage: displayMode === 'satellite' ? `
            radial-gradient(ellipse at center, #2a4d3f 0%, #1a3b2d 70%, #0c1a12 100%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1000' height='1000'%3E%3Cdefs%3E%3Cpattern id='satellite' patternUnits='userSpaceOnUse' width='1000' height='1000'%3E%3Crect width='1000' height='1000' fill='%231a3b2d'/%3E%3Cpath d='M0,200 Q250,150 500,220 Q750,280 1000,200' stroke='%232a4d3f' strokeWidth='2' fill='none'/%3E%3Cpath d='M0,400 Q300,350 600,420 Q800,450 1000,400' stroke='%232a4d3f' strokeWidth='1.5' fill='none'/%3E%3Cpath d='M0,600 Q200,550 400,620 Q700,680 1000,600' stroke='%232a4d3f' strokeWidth='1.8' fill='none'/%3E%3Cpath d='M0,800 Q350,750 700,820 Q850,850 1000,800' stroke='%232a4d3f' strokeWidth='1.2' fill='none'/%3E%3Ccircle cx='150' cy='180' r='60' fill='%23223f2d'/%3E%3Ccircle cx='750' cy='250' r='45' fill='%23223f2d'/%3E%3Ccircle cx='400' cy='380' r='70' fill='%23223f2d'/%3E%3Ccircle cx='850' cy='550' r='55' fill='%23223f2d'/%3E%3Ccircle cx='200' cy='720' r='65' fill='%23223f2d'/%3E%3Ccircle cx='600' cy='850' r='50' fill='%23223f2d'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='1000' height='1000' fill='url(%23satellite)'/%3E%3C/svg%3E"),
            linear-gradient(45deg, #2a4d3f 25%, transparent 25%), 
            linear-gradient(-45deg, #2a4d3f 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #2a4d3f 75%), 
            linear-gradient(-45deg, transparent 75%, #2a4d3f 75%)
          ` : displayMode === 'tactical' ? `
            radial-gradient(ellipse at center, #1a2d1f 0%, #0c1a12 100%),
            linear-gradient(45deg, #1a2d1f 25%, transparent 25%), 
            linear-gradient(-45deg, #1a2d1f 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #1a2d1f 75%), 
            linear-gradient(-45deg, transparent 75%, #1a2d1f 75%)
          ` : `
            radial-gradient(ellipse at center, #4a2c2a 0%, #2a1a1a 100%),
            linear-gradient(45deg, #4a2c2a 25%, transparent 25%), 
            linear-gradient(-45deg, #4a2c2a 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #4a2c2a 75%), 
            linear-gradient(-45deg, transparent 75%, #4a2c2a 75%)
          `,
          backgroundSize: 'cover, 40px 40px, 40px 40px, 40px 40px, 40px 40px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
          transform: `scale(${zoom})`
        }} />
        
        {/* Tactical Grid Overlay - Mode Specific */}
        <div 
          className="absolute inset-0 opacity-15"
          style={{ 
            backgroundImage: displayMode === 'satellite' ? `
              linear-gradient(rgba(100, 150, 100, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(100, 150, 100, 0.3) 1px, transparent 1px)
            ` : displayMode === 'tactical' ? `
              linear-gradient(rgba(80, 120, 80, 0.4) 1px, transparent 1px), 
              linear-gradient(90deg, rgba(80, 120, 80, 0.4) 1px, transparent 1px)
            ` : `
              linear-gradient(rgba(200, 80, 80, 0.3) 1px, transparent 1px), 
              linear-gradient(90deg, rgba(200, 80, 80, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: `scale(${zoom})`
          }}
        />

        {/* Enhanced Terrain Features SVG - More Realistic Satellite View */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* River System */}
          <path d="M -50 650 Q 150 600, 300 680 Q 500 720, 700 650 Q 850 620, 1050 680" stroke="rgba(64, 164, 223, 0.4)" strokeWidth="25" fill="none" strokeLinecap="round" />
          {/* Stream */}
          <path d="M 200 400 Q 350 500, 450 520" stroke="rgba(64, 164, 223, 0.3)" strokeWidth="15" fill="none" strokeLinecap="round" />
          {/* Lake */}
          <ellipse cx="750" cy="300" rx="80" ry="40" fill="rgba(64, 164, 223, 0.5)" />
          
          {/* Mountain Range */}
          <path d="M 50 250 L 150 180 L 250 220 L 350 150 L 450 190 L 550 160 L 650 200 L 750 170 L 850 210 L 950 180" stroke="rgba(160, 140, 120, 0.6)" strokeWidth="8" fill="rgba(160, 140, 120, 0.3)" />
          
          {/* Hills */}
          <ellipse cx="200" cy="500" rx="80" ry="40" fill="rgba(140, 120, 100, 0.3)" />
          <ellipse cx="700" cy="450" rx="60" ry="30" fill="rgba(140, 120, 100, 0.3)" />
          <ellipse cx="400" cy="750" rx="90" ry="45" fill="rgba(140, 120, 100, 0.3)" />
          
          {/* Desert Dunes */}
          <path d="M 100 100 Q 200 80, 300 100 Q 400 120, 500 100 Q 600 80, 700 100" stroke="rgba(194, 178, 128, 0.3)" strokeWidth="8" fill="rgba(194, 178, 128, 0.15)" />
          <path d="M 150 300 Q 250 280, 350 300 Q 450 320, 550 300" stroke="rgba(194, 178, 128, 0.3)" strokeWidth="6" fill="rgba(194, 178, 128, 0.15)" />
          <path d="M 200 500 Q 300 480, 400 500 Q 500 520, 600 500" stroke="rgba(194, 178, 128, 0.3)" strokeWidth="5" fill="rgba(194, 178, 128, 0.15)" />
          
          {/* Dense Forest Areas */}
          <circle cx="15%" cy="35%" r="12%" fill="rgba(50,120,70,0.4)" />
          <circle cx="75%" cy="65%" r="10%" fill="rgba(50,120,70,0.4)" />
          <circle cx="45%" cy="25%" r="8%" fill="rgba(50,120,70,0.3)" />
          <circle cx="25%" cy="75%" r="9%" fill="rgba(50,120,70,0.3)" />
          
          {/* Urban Areas */}
          <rect x="65%" y="30%" width="8%" height="6%" fill="rgba(100,100,100,0.5)" stroke="rgba(150,150,150,0.7)" strokeWidth="1" />
          <rect x="25%" y="65%" width="6%" height="5%" fill="rgba(100,100,100,0.5)" stroke="rgba(150,150,150,0.7)" strokeWidth="1" />
          
          {/* Road Network */}
          <path d="M 50 500 L 950 500" stroke="rgba(180, 170, 160, 0.5)" strokeWidth="4" strokeDasharray="8,4" />
          <path d="M 300 200 L 300 800" stroke="rgba(180, 170, 160, 0.4)" strokeWidth="2" strokeDasharray="6,3" />
          <path d="M 100 350 Q 400 400, 700 350" stroke="rgba(180, 170, 160, 0.4)" strokeWidth="2" strokeDasharray="4,2" />
        </svg>

        {/* Mission Area & Radar Coverage Zones - Satellite Style */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <radialGradient id="radarZone" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0, 200, 255, 0.1)" />
              <stop offset="100%" stopColor="rgba(0, 200, 255, 0)" />
            </radialGradient>
            <radialGradient id="threatZone" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(239, 68, 68, 0.3)" />
              <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
            </radialGradient>
          </defs>
          {/* Mission Area Boundary */}
          <circle cx="50%" cy="50%" r="40%" fill="none" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" strokeDasharray="10,5">
            <animate attributeName="stroke-opacity" values="0.2;0.4;0.2" dur="4s" repeatCount="indefinite" />
          </circle>
          {/* Inner Security Zone */}
          <circle cx="50%" cy="50%" r="25%" fill="none" stroke="rgba(255, 255, 200, 0.1)" strokeWidth="1" strokeDasharray="8,4" />
          {/* Primary Radar Coverage */}
          <circle cx="30%" cy="40%" r="25%" fill="none" stroke="rgba(0, 200, 255, 0.1)" strokeWidth="2">
            <animate attributeName="stroke-opacity" values="0.1;0.3;0.1" dur="3s" repeatCount="indefinite" />
          </circle>
          {/* Secondary Radar Coverage */}
          <circle cx="70%" cy="60%" r="20%" fill="none" stroke="rgba(0, 200, 255, 0.08)" strokeWidth="1.5">
            <animate attributeName="stroke-opacity" values="0.08;0.2;0.08" dur="4s" repeatCount="indefinite" />
          </circle>
          {/* Threat Zones */}
          <circle cx="60%" cy="45%" r="15%" fill="url(#threatZone)" />
          <circle cx="70%" cy="55%" r="12%" fill="url(#threatZone)" />
        </svg>

        {/* Markers */}
        {filteredMarkers.map((marker) => (
          <motion.div 
            key={marker.id} 
            animate={{ left: `${marker.x}%`, top: `${marker.y}%` }} 
            transition={{ duration: 2, ease: 'easeInOut' }} 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
            onClick={() => setSelectedMarker(marker)}
          >
            <MarkerComponent marker={marker} isSelected={selectedMarker?.id === marker.id} />
          </motion.div>
        ))}

        {/* Critical Threat Alert */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="absolute right-4 top-1/3 bg-status-critical/95 backdrop-blur-sm rounded-lg p-4 max-w-[240px] border-2 border-status-critical shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
            <span className="font-bold text-white text-sm">CRITICAL THREAT</span>
          </div>
          <div className="space-y-1 text-xs text-white/90">
            <p>🚁 Drone Detected - 250m NW</p>
            <p>👥 Enemy Unit - 400m E</p>
            <p className="font-semibold mt-2">Threat Level: EXTREME</p>
          </div>
          <span className="inline-block mt-3 px-2 py-1 bg-white/30 rounded text-xs text-white font-semibold animate-pulse">ENGAGE COUNTERMEASURES</span>
        </motion.div>

        {/* Compass */}
        <div className="absolute top-4 right-4 w-12 h-12 bg-tactical-800/90 rounded-full border-2 border-accent-cyan flex items-center justify-center">
          <Navigation className="w-6 h-6 text-accent-cyan transform -rotate-45" />
        </div>

        {/* Weather Overlay */}
        <div className="absolute top-4 left-4 bg-tactical-800/80 backdrop-blur-sm rounded-lg p-3 border border-tactical-400/50 text-xs">
          <div className="flex items-center gap-2 mb-2 text-gray-200 font-semibold">
            <Wind className="w-4 h-4" />
            <span>Conditions</span>
          </div>
          <div className="space-y-1 text-tactical-100">
            <p>Wind: {weatherData.wind}</p>
            <p>Temp: {weatherData.temp}</p>
            <p>Visibility: {weatherData.visibility}</p>
          </div>
        </div>

        {/* Scale Bar */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-gray-300">
          <div className="w-16 h-1 bg-gray-400" />
          <span>{Math.round(500 / zoom)}m</span>
        </div>

        {/* Unit Count */}
        <div className="absolute bottom-4 right-4 bg-tactical-800/80 backdrop-blur-sm rounded-lg p-2 border border-tactical-400/50 text-xs text-gray-200">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1"><Radar className="w-3 h-3 text-status-safe" /><span>Soldiers: {filteredMarkers.filter(m => m.type === 'soldier').length}</span></div>
            <div className="flex items-center gap-1"><AlertTriangle className="w-3 h-3 text-status-critical" /><span>Threats: {filteredMarkers.filter(m => m.type === 'threat').length}</span></div>
          </div>
        </div>
      </div>

      {/* Detailed Info Panel */}
      {selectedMarker && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-panel-border bg-tactical-700/50 p-3"
        >
          <DetailedMarkerInfo marker={selectedMarker} onClose={() => setSelectedMarker(null)} />
        </motion.div>
      )}
    </div>
  )
}

function MarkerComponent({ marker, isSelected }) {
  const statusColors = { 
    safe: 'bg-status-safe border-status-safe', 
    warning: 'bg-status-warning border-status-warning', 
    critical: 'bg-status-critical border-status-critical',
    neutral: 'bg-tactical-300 border-tactical-300'
  }

  const typeIcons = {
    soldier: (
      <div className={`relative ${isSelected ? 'scale-125' : 'scale-100'} transition-transform`}>
        <div className={`w-8 h-8 rounded-full ${statusColors[marker.status]} flex items-center justify-center text-white text-xs font-bold shadow-lg border-2`}>
          👤
        </div>
        {marker.type === 'soldier' && <div className={`absolute inset-0 rounded-full ${statusColors[marker.status].replace('bg-', 'border-')} opacity-40 animate-pulse`} />}
      </div>
    ),
    threat: (
      <div className="relative">
        <div className="w-10 h-10 rounded-full bg-status-critical/30 flex items-center justify-center animate-pulse absolute inset-0" />
        <div className="w-10 h-10 rounded-full bg-status-critical border-2 border-status-critical flex items-center justify-center text-white relative shadow-lg">
          ⚠️
        </div>
      </div>
    ),
    vehicle: (
      <div className={`w-12 h-8 rounded ${statusColors[marker.status]} flex items-center justify-center text-xs font-mono shadow-lg border-2 font-bold relative ${isSelected ? 'scale-110' : 'scale-100'} transition-transform`}>
        🚛
      </div>
    ),
    poi: (
      <div className={`w-8 h-8 rounded-full ${statusColors[marker.status]} flex items-center justify-center text-white shadow-lg border-2 font-bold relative ${isSelected ? 'scale-110' : 'scale-100'} transition-transform`}>
        📍
      </div>
    )
  }

  return (
    <div className={`relative group cursor-pointer ${isSelected ? 'z-20' : 'z-10'}`}>
      {typeIcons[marker.type]}
      
      {/* Hover Tooltip */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        <div className="px-3 py-1 bg-tactical-900/95 rounded text-xs text-gray-200 font-semibold border border-tactical-400/50 backdrop-blur-sm">
          {marker.label}
        </div>
      </div>
    </div>
  )
}

function DetailedMarkerInfo({ marker, onClose }) {
  const getSoldierInfo = () => (
    <div className="grid grid-cols-2 gap-4 text-xs">
      <div>
        <p className="text-tactical-100 mb-1">Rank</p>
        <p className="text-gray-100 font-semibold">{marker.rank}</p>
      </div>
      <div>
        <p className="text-tactical-100 mb-1">Call Sign</p>
        <p className="text-gray-100 font-semibold">{marker.label}</p>
      </div>
      <div>
        <p className="text-tactical-100 mb-1">Health Status</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-tactical-600 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all ${marker.health > 70 ? 'bg-status-safe' : marker.health > 40 ? 'bg-status-warning' : 'bg-status-critical'}`}
              style={{ width: `${marker.health}%` }}
            />
          </div>
          <span className="text-gray-200 font-semibold w-8">{Math.round(marker.health)}%</span>
        </div>
      </div>
      <div>
        <p className="text-tactical-100 mb-1">Ammunition</p>
        <p className="text-gray-100 font-semibold">{marker.ammo} rounds</p>
      </div>
    </div>
  )

  const getVehicleInfo = () => (
    <div className="grid grid-cols-2 gap-4 text-xs">
      <div>
        <p className="text-tactical-100 mb-1">Vehicle ID</p>
        <p className="text-gray-100 font-semibold">{marker.label}</p>
      </div>
      <div>
        <p className="text-tactical-100 mb-1">Status</p>
        <p className={`text-sm font-semibold ${marker.status === 'safe' ? 'text-status-safe' : 'text-status-warning'}`}>
          {marker.status.toUpperCase()}
        </p>
      </div>
      <div>
        <p className="text-tactical-100 mb-1">Fuel Level</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-tactical-600 rounded-full overflow-hidden">
            <div 
              className={`h-full ${marker.fuel > 50 ? 'bg-status-safe' : 'bg-status-warning'}`}
              style={{ width: `${marker.fuel}%` }}
            />
          </div>
          <span className="text-gray-200 font-semibold">{marker.fuel}%</span>
        </div>
      </div>
      <div>
        <p className="text-tactical-100 mb-1">Ammunition</p>
        <p className="text-gray-100 font-semibold">{marker.ammo} rounds</p>
      </div>
    </div>
  )

  const getThreatInfo = () => (
    <div className="grid grid-cols-2 gap-4 text-xs">
      <div className="col-span-2">
        <p className="text-tactical-100 mb-1">Threat Classification</p>
        <p className="text-gray-100 font-semibold">{marker.info}</p>
      </div>
      <div className="col-span-2">
        <p className="text-tactical-100 mb-1">Threat Level</p>
        <span className="px-2 py-1 bg-status-critical/20 border border-status-critical text-status-critical text-xs font-bold rounded">
          {marker.threatLevel}
        </span>
      </div>
    </div>
  )

  const getPoiInfo = () => (
    <div className="grid grid-cols-2 gap-4 text-xs">
      <div className="col-span-2">
        <p className="text-tactical-100 mb-1">Location Name</p>
        <p className="text-gray-100 font-semibold">{marker.label}</p>
      </div>
      <div className="col-span-2">
        <p className="text-tactical-100 mb-1">Category</p>
        <p className="text-gray-100 font-semibold">{marker.category}</p>
      </div>
    </div>
  )

  return (
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <h3 className="text-sm font-bold text-gray-100 mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          {marker.label} - Detailed Information
        </h3>
        {marker.type === 'soldier' && getSoldierInfo()}
        {marker.type === 'vehicle' && getVehicleInfo()}
        {marker.type === 'threat' && getThreatInfo()}
        {marker.type === 'poi' && getPoiInfo()}
      </div>
      <button 
        onClick={onClose}
        className="text-tactical-100 hover:text-accent-cyan text-lg font-bold"
      >
        ✕
      </button>
    </div>
  )
}
