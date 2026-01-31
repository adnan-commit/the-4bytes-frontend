import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Eye, Zap } from 'lucide-react';
import { SoldierIcon, DroneIcon, TankIcon, TacticalIconFactory } from '../components/icons/TacticalIcons';
import DesertTacticalMap from '../components/maps/DesertTerrain';

const MilitaryIconDemo = () => {
  const [selectedIcon, setSelectedIcon] = useState('soldier');
  const [status, setStatus] = useState('safe');
  const [animated, setAnimated] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showOverlays, setShowOverlays] = useState(true);

  const iconTypes = [
    { id: 'soldier', name: 'Soldier Unit', component: SoldierIcon },
    { id: 'drone', name: 'Drone / Aerial Threat', component: DroneIcon },
    { id: 'tank', name: 'Tank / Armored Vehicle', component: TankIcon }
  ];

  const statuses = [
    { id: 'safe', name: 'Safe/Operational', color: 'text-status-safe' },
    { id: 'warning', name: 'Warning/Injured', color: 'text-status-warning' },
    { id: 'critical', name: 'Critical/Emergency', color: 'text-status-critical' },
    { id: 'inactive', name: 'Inactive/Offline', color: 'text-gray-400' }
  ];

  // Sample tactical units for demo
  const demoUnits = [
    { id: 'alpha-1', type: 'soldier', x: 25, y: 40, status: 'safe', label: 'Alpha 1' },
    { id: 'bravo-2', type: 'soldier', x: 35, y: 50, status: 'warning', label: 'Bravo 2' },
    { id: 'charlie-3', type: 'soldier', x: 30, y: 35, status: 'critical', label: 'Charlie 3' },
    { id: 'drone-1', type: 'drone', x: 60, y: 45, status: 'warning', label: 'Recon Drone' },
    { id: 'drone-2', type: 'drone', x: 70, y: 55, status: 'critical', label: 'Attack Drone' },
    { id: 'tank-1', type: 'tank', x: 45, y: 60, status: 'safe', label: 'Main Battle Tank' },
    { id: 'tank-2', type: 'tank', x: 50, y: 70, status: 'warning', label: 'Support Tank' }
  ];

  const getIconProps = (unit) => {
    const baseProps = {
      status: unit.status,
      size: 32,
      animated: animated
    };

    if (unit.type === 'soldier') {
      return { ...baseProps, showMedical: unit.status !== 'safe' };
    }
    
    if (unit.type === 'drone') {
      return { ...baseProps, threatLevel: unit.status === 'critical' ? 'high' : 'medium' };
    }
    
    return baseProps;
  };

  return (
    <div className="min-h-screen bg-tactical-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center shadow-2xl">
              <Shield className="w-8 h-8 text-tactical-900" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-100">SENTINEL / TSA</h1>
              <p className="text-xl text-accent-cyan">Military Tactical Icon Pack</p>
            </div>
          </div>
          <p className="text-tactical-200 text-lg">Professional defense dashboard icons with 3D desert terrain</p>
        </div>

        {/* Controls Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Icon Selection */}
          <div className="panel p-5">
            <h2 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-accent-cyan" />
              Icon Types
            </h2>
            <div className="space-y-2">
              {iconTypes.map(icon => (
                <button
                  key={icon.id}
                  onClick={() => setSelectedIcon(icon.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedIcon === icon.id 
                      ? 'bg-accent-cyan/20 border border-accent-cyan text-gray-100' 
                      : 'bg-tactical-700/50 hover:bg-tactical-600 text-tactical-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {icon.component({ status, size: 20, animated })}
                    </div>
                    <span className="text-sm font-medium">{icon.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Status Control */}
          <div className="panel p-5">
            <h2 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-accent-cyan" />
              Status Levels
            </h2>
            <div className="space-y-2">
              {statuses.map(stat => (
                <button
                  key={stat.id}
                  onClick={() => setStatus(stat.id)}
                  className={`w-full p-3 rounded-lg transition-all ${
                    status === stat.id 
                      ? 'ring-2 ring-accent-cyan bg-tactical-700/50' 
                      : 'bg-tactical-700/30 hover:bg-tactical-600'
                  }`}
                >
                  <span className={`text-sm font-medium ${stat.color}`}>
                    {stat.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Animation Control */}
          <div className="panel p-5">
            <h2 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent-cyan" />
              Animation
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-tactical-200">Pulse Effects</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={animated}
                    onChange={(e) => setAnimated(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-tactical-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-cyan"></div>
                </label>
              </label>
              
              <div className="pt-2 border-t border-tactical-700">
                <h3 className="text-sm font-medium text-gray-100 mb-2">Map Features</h3>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <span className="text-xs text-tactical-200">Grid Overlay</span>
                    <input 
                      type="checkbox" 
                      checked={showGrid}
                      onChange={(e) => setShowGrid(e.target.checked)}
                      className="rounded"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-xs text-tactical-200">Tactical Overlays</span>
                    <input 
                      type="checkbox" 
                      checked={showOverlays}
                      onChange={(e) => setShowOverlays(e.target.checked)}
                      className="rounded"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="panel p-5">
            <h2 className="text-lg font-semibold text-gray-100 mb-4">Legend</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-status-safe"></div>
                <span className="text-xs text-tactical-200">Safe/Operational</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-status-warning"></div>
                <span className="text-xs text-tactical-200">Warning/Injured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-status-critical"></div>
                <span className="text-xs text-tactical-200">Critical/Emergency</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                <span className="text-xs text-tactical-200">Inactive/Offline</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Demo Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Icon Preview */}
          <div className="panel p-6">
            <h2 className="text-xl font-bold text-gray-100 mb-6 text-center">Icon Preview</h2>
            <div className="flex flex-col items-center justify-center h-64 bg-tactical-800/30 rounded-lg border border-tactical-700">
              <div className="mb-6">
                {iconTypes.find(i => i.id === selectedIcon)?.component({
                  status,
                  size: 80,
                  animated,
                  showMedical: status !== 'safe' && selectedIcon === 'soldier',
                  threatLevel: status === 'critical' && selectedIcon === 'drone' ? 'high' : 'medium'
                })}
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-100 mb-2">
                  {iconTypes.find(i => i.id === selectedIcon)?.name}
                </h3>
                <p className={`text-sm font-medium ${
                  statuses.find(s => s.id === status)?.color
                }`}>
                  {statuses.find(s => s.id === status)?.name}
                </p>
              </div>
            </div>
          </div>

          {/* 3D Desert Map Demo */}
          <div className="panel p-6">
            <h2 className="text-xl font-bold text-gray-100 mb-6 text-center">3D Desert Terrain</h2>
            <div className="h-64 rounded-lg overflow-hidden relative">
              <DesertTacticalMap 
                showGrid={showGrid}
                showOverlays={showOverlays}
                className="h-full"
              >
                {/* Demo Units on Map */}
                {demoUnits.map(unit => {
                  const IconComponent = TacticalIconFactory.getIcon(unit.type);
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
                    >
                      <IconComponent {...getIconProps(unit)} />
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-tactical-800/90 px-2 py-1 rounded text-xs text-gray-200 whitespace-nowrap">
                        {unit.label}
                      </div>
                    </motion.div>
                  );
                })}
              </DesertTacticalMap>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="panel p-6">
          <h2 className="text-xl font-bold text-gray-100 mb-6">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="font-semibold text-gray-100 mb-3">Icon Features</h3>
              <ul className="space-y-2 text-tactical-200">
                <li>• SVG-based scalable graphics</li>
                <li>• Status-based color coding</li>
                <li>• Interactive hover/click states</li>
                <li>• Pulse animation for alerts</li>
                <li>• Military-grade visual design</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-100 mb-3">Desert Terrain</h3>
              <ul className="space-y-2 text-tactical-200">
                <li>• Procedural 3D sand dunes</li>
                <li>• Rocky formations</li>
                <li>• Military infrastructure</li>
                <li>• Vegetation placement</li>
                <li>• Realistic color palette</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-100 mb-3">Integration Ready</h3>
              <ul className="space-y-2 text-tactical-200">
                <li>• React/JSX compatible</li>
                <li>• Mapbox GL JS support</li>
                <li>• Leaflet.js integration</li>
                <li>• Performance optimized</li>
                <li>• Hackathon tested</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilitaryIconDemo;