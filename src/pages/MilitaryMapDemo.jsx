import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, MapPin, Satellite } from 'lucide-react';
import MilitaryOperationalMap from '../components/maps/MilitaryOperationalMap';

const MilitaryMapDemo = () => {
  const [selectedSoldiers, setSelectedSoldiers] = useState(['1', '2', '3']); // Simulate selected soldiers
  const [showGrid, setShowGrid] = useState(true);
  const [showOverlays, setShowOverlays] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Mock mission data
  const missionData = {
    name: 'Operation Desert Fox',
    status: 'ACTIVE',
    startTime: new Date().toISOString(),
    objectives: ['Secure perimeter', 'Monitor enemy movements', 'Provide cover']
  };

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
              <h1 className="text-4xl font-bold text-gray-100">MILITARY OPERATIONAL MAP</h1>
              <p className="text-xl text-accent-cyan">Tactical Command Center Interface</p>
            </div>
          </div>
          <p className="text-tactical-200 text-lg">Real-time situational awareness dashboard</p>
        </div>

        {/* Mission Status Bar */}
        <div className="panel p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-status-safe animate-pulse"></div>
                <span className="text-status-safe font-medium">MISSION ACTIVE</span>
              </div>
              <div className="text-gray-100 font-semibold">{missionData.name}</div>
            </div>
            <div className="flex items-center gap-4 text-sm text-tactical-200">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                <span>Units: 9</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Area: Desert Valley</span>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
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
              <div className="flex items-center justify-between">
                <span className="text-sm text-tactical-200">Zoom Level</span>
                <span className="text-gray-100 font-mono">{Math.round(zoomLevel * 100)}%</span>
              </div>
            </div>
          </div>

          <div className="panel p-4">
            <h2 className="text-lg font-semibold text-gray-100 mb-3">Unit Status</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-tactical-200">Total Units:</span>
                <span className="text-gray-100">9</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactical-200">Safe Status:</span>
                <span className="text-status-safe">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactical-200">Warning Status:</span>
                <span className="text-status-warning">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactical-200">Critical Status:</span>
                <span className="text-status-critical">2</span>
              </div>
            </div>
          </div>

          <div className="panel p-4">
            <h2 className="text-lg font-semibold text-gray-100 mb-3">Mission Objectives</h2>
            <div className="space-y-2 text-sm">
              {missionData.objectives.map((obj, index) => (
                <div key={index} className="flex items-center gap-2 text-tactical-200">
                  <div className="w-2 h-2 rounded-full bg-accent-cyan"></div>
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-4">
            <h2 className="text-lg font-semibold text-gray-100 mb-3">Legend</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-safe border border-status-safe flex items-center justify-center text-xs">👤</div>
                <span className="text-tactical-200">Safe Soldier</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-warning border border-status-warning flex items-center justify-center text-xs">👤</div>
                <span className="text-tactical-200">Warning Soldier</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-critical border border-status-critical flex items-center justify-center text-xs">👤</div>
                <span className="text-tactical-200">Critical Soldier</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-safe border border-status-safe flex items-center justify-center text-xs">🚛</div>
                <span className="text-tactical-200">Vehicles</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-status-critical border border-status-critical flex items-center justify-center text-xs">⚠️</div>
                <span className="text-tactical-200">Threats</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Operational Map */}
        <div className="panel p-4 mb-6">
          <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-accent-cyan" />
            Operational Theater
          </h2>
          <div className="h-[600px] rounded-lg overflow-hidden">
            <MilitaryOperationalMap 
              selectedSoldiers={selectedSoldiers}
              showGrid={showGrid}
              showOverlays={showOverlays}
              interactive={true}
              className="h-full"
            />
          </div>
        </div>

        {/* Unit Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="panel p-4">
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Active Units</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {[
                { id: '1', name: 'Alpha 1', type: 'soldier', status: 'safe', health: 95 },
                { id: '2', name: 'Bravo 2', type: 'soldier', status: 'warning', health: 65 },
                { id: '3', name: 'Charlie 3', type: 'soldier', status: 'safe', health: 88 },
                { id: '5', name: 'Tank 01', type: 'tank', status: 'safe', health: 90 },
                { id: '7', name: 'Recon Drone', type: 'drone', status: 'critical', health: 100 }
              ].map(unit => (
                <div key={unit.id} className={`p-3 rounded-lg border flex items-center gap-3 ${
                  unit.status === 'safe' ? 'bg-status-safe/10 border-status-safe/30' :
                  unit.status === 'warning' ? 'bg-status-warning/10 border-status-warning/30' :
                  'bg-status-critical/10 border-status-critical/30'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                    unit.status === 'safe' ? 'bg-status-safe border-status-safe' :
                    unit.status === 'warning' ? 'bg-status-warning border-status-warning' :
                    'bg-status-critical border-status-critical'
                  }`}>
                    {unit.type === 'soldier' ? '👤' : unit.type === 'tank' ? '🚛' : '🛸'}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-100">{unit.name}</div>
                    <div className="text-xs text-tactical-200 capitalize">{unit.type}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-100">{unit.health}%</div>
                    <div className={`text-xs px-2 py-0.5 rounded-full ${
                      unit.status === 'safe' ? 'bg-status-safe/20 text-status-safe' :
                      unit.status === 'warning' ? 'bg-status-warning/20 text-status-warning' :
                      'bg-status-critical/20 text-status-critical'
                    }`}>
                      {unit.status.toUpperCase()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-4">
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Mission Timeline</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-100">Mission Started</div>
                  <div className="text-xs text-tactical-200">08:45 AM - All units deployed</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-status-warning rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-100">Warning Status</div>
                  <div className="text-xs text-tactical-200">09:15 AM - Unit Bravo 2 injured</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-status-critical rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-100">Critical Alert</div>
                  <div className="text-xs text-tactical-200">09:30 AM - Enemy drone detected</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent-cyan rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-100">Objective Update</div>
                  <div className="text-xs text-tactical-200">10:00 AM - Perimeter secured</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="panel p-4 mt-6">
          <h3 className="text-lg font-semibold text-gray-100 mb-3">Map Controls</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-tactical-200">
            <div>
              <p className="mb-2"><strong>Pan Map:</strong> Click and drag to move around the operational area</p>
              <p className="mb-2"><strong>Zoom:</strong> Use mouse wheel or +/- buttons to adjust zoom level</p>
              <p className="mb-2"><strong>Select Units:</strong> Click on any unit icon to view detailed information</p>
            </div>
            <div>
              <p className="mb-2"><strong>Grid Toggle:</strong> Enable/disable coordinate grid for precise positioning</p>
              <p className="mb-2"><strong>Overlays:</strong> Show/hide mission boundaries and tactical zones</p>
              <p className="mb-2"><strong>Real-time Data:</strong> Unit positions update automatically during missions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilitaryMapDemo;