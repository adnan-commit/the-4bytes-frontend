import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Satellite, Target, Zap } from 'lucide-react';
import EnhancedTacticalMap from '../components/maps/GoogleSatelliteMap';
import { RestoredIconFactory, RestoredIconsDemo } from '../components/icons/RestoredTacticalIcons';

const GoogleSatelliteDemo = () => {
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [showGrid, setShowGrid] = useState(true);
  const [showOverlays, setShowOverlays] = useState(true);

  // Sample tactical units (matching your previous data structure)
  const tacticalUnits = [
    { id: '1', type: 'soldier', lat: 30.2700, lng: -97.7400, label: 'Alpha 1', status: 'safe', callsign: 'ALPHA-1' },
    { id: '2', type: 'soldier', lat: 30.2650, lng: -97.7450, label: 'Bravo 2', status: 'warning', callsign: 'BRAVO-2' },
    { id: '3', type: 'soldier', lat: 30.2720, lng: -97.7380, label: 'Charlie 3', status: 'safe', callsign: 'CHARLIE-3' },
    { id: '4', type: 'soldier', lat: 30.2680, lng: -97.7420, label: 'Delta 4', status: 'safe', callsign: 'DELTA-4' },
    { id: '5', type: 'vehicle', lat: 30.2690, lng: -97.7410, label: 'Tank 01', status: 'safe', callsign: 'TANK-01' },
    { id: '6', type: 'vehicle', lat: 30.2710, lng: -97.7390, label: 'Humvee 02', status: 'warning', callsign: 'HUMVEE-02' },
    { id: '7', type: 'threat', lat: 30.2750, lng: -97.7480, label: 'Enemy Unit', status: 'critical', callsign: 'THREAT-01' },
    { id: '8', type: 'drone', lat: 30.2670, lng: -97.7460, label: 'Recon Drone', status: 'warning', callsign: 'DRONE-01' }
  ];

  return (
    <div className="min-h-screen bg-tactical-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center shadow-2xl">
              <Satellite className="w-8 h-8 text-tactical-900" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-100">GOOGLE SATELLITE TACTICAL MAP</h1>
              <p className="text-xl text-accent-cyan">SENTINEL / TSA Defense System</p>
            </div>
          </div>
          <p className="text-tactical-200 text-lg">Real-time satellite imagery with tactical overlays</p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="panel p-4">
            <h2 className="text-lg font-semibold text-gray-100 mb-3 flex items-center gap-2">
              <Target className="w-5 h-5 text-accent-cyan" />
              Map Controls
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-tactical-200">Grid Overlay</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-tactical-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-cyan"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-tactical-200">Tactical Overlays</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={showOverlays}
                    onChange={(e) => setShowOverlays(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-tactical-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-cyan"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="panel p-4">
            <h2 className="text-lg font-semibold text-gray-100 mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent-cyan" />
              Unit Status
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-tactical-200">Total Units:</span>
                <span className="text-gray-100">{tacticalUnits.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactical-200">Safe Status:</span>
                <span className="text-status-safe">{tacticalUnits.filter(u => u.status === 'safe').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactical-200">Warning Status:</span>
                <span className="text-status-warning">{tacticalUnits.filter(u => u.status === 'warning').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactical-200">Critical Status:</span>
                <span className="text-status-critical">{tacticalUnits.filter(u => u.status === 'critical').length}</span>
              </div>
            </div>
          </div>

          <div className="panel p-4">
            <h2 className="text-lg font-semibold text-gray-100 mb-3">Legend</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-safe border border-status-safe"></div>
                <span className="text-tactical-200">Safe Units</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-warning border border-status-warning"></div>
                <span className="text-tactical-200">Warning Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-critical border border-status-critical"></div>
                <span className="text-tactical-200">Critical Threats</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-gray-500 border border-gray-500 flex items-center justify-center text-xs">🚛</div>
                <span className="text-tactical-200">Vehicles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Map */}
        <div className="panel p-4 mb-6">
          <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center gap-2">
            <Satellite className="w-6 h-6 text-accent-cyan" />
            Satellite Tactical View
          </h2>
          <div className="h-[600px] rounded-lg overflow-hidden">
            <EnhancedTacticalMap 
              showGrid={showGrid}
              showOverlays={showOverlays}
              className="h-full"
            >
              {/* Tactical Units */}
              {tacticalUnits.map(unit => {
                const IconComponent = RestoredIconFactory.getIcon(unit.type);
                const props = {
                  status: unit.status,
                  size: 32,
                  animated: unit.status === 'warning' || unit.status === 'critical',
                  ...(unit.type === 'soldier' && { showMedical: unit.status !== 'safe' }),
                  ...(unit.type === 'drone' && { threatLevel: unit.status === 'critical' ? 'high' : 'medium' })
                };

                // Convert lat/lng to approximate pixel positions for demo
                const x = ((unit.lng + 97.7431) * 1000) + 50;
                const y = ((30.2672 - unit.lat) * 1000) + 50;
                const pixelX = Math.max(5, Math.min(95, x));
                const pixelY = Math.max(5, Math.min(95, y));

                return (
                  <motion.div
                    key={unit.id}
                    className="absolute cursor-pointer z-10"
                    style={{
                      left: `${pixelX}%`,
                      top: `${pixelY}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    whileHover={{ scale: 1.3, zIndex: 20 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedUnit(unit)}
                  >
                    <IconComponent {...props} />
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-tactical-800/90 px-2 py-1 rounded text-xs text-gray-200 whitespace-nowrap">
                      {unit.label}
                    </div>
                  </motion.div>
                );
              })}
            </EnhancedTacticalMap>
          </div>
        </div>

        {/* Restored Icons Demo */}
        <div className="mb-6">
          <RestoredIconsDemo />
        </div>

        {/* Unit Detail Panel */}
        {selectedUnit && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="panel p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-100">Unit Details</h3>
              <button 
                onClick={() => setSelectedUnit(null)}
                className="text-tactical-200 hover:text-gray-100"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-tactical-200">Callsign</p>
                <p className="text-gray-100 font-medium">{selectedUnit.callsign}</p>
              </div>
              <div>
                <p className="text-sm text-tactical-200">Type</p>
                <p className="text-gray-100 font-medium capitalize">{selectedUnit.type}</p>
              </div>
              <div>
                <p className="text-sm text-tactical-200">Status</p>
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
                <p className="text-sm text-tactical-200">Location</p>
                <p className="text-gray-100 font-mono text-xs">
                  {selectedUnit.lat.toFixed(4)}, {selectedUnit.lng.toFixed(4)}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Instructions */}
        <div className="panel p-4">
          <h3 className="text-lg font-semibold text-gray-100 mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent-cyan" />
            Usage Instructions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-tactical-200">
            <div>
              <p className="mb-2"><strong>Navigation:</strong> Use Google Maps controls to pan and zoom the satellite view</p>
              <p className="mb-2"><strong>Unit Interaction:</strong> Click on any unit icon to view detailed information</p>
              <p className="mb-2"><strong>Status Indicators:</strong> Color-coded circles show unit health and threat levels</p>
            </div>
            <div>
              <p className="mb-2"><strong>Grid Toggle:</strong> Enable/disable coordinate grid for tactical positioning</p>
              <p className="mb-2"><strong>Overlays:</strong> Show/hide operational boundaries and tactical zones</p>
              <p className="mb-2"><strong>Real-time Data:</strong> Icons update automatically based on unit status</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleSatelliteDemo;