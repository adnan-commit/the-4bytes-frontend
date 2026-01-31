// SENTINEL TSA Integration Example
// How to use the military icon pack and 3D desert terrain

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  SoldierIcon, 
  DroneIcon, 
  TankIcon, 
  TacticalIconFactory 
} from './components/icons/TacticalIcons';
import DesertTacticalMap from './components/maps/DesertTerrain';

// Example 1: Basic Icon Usage
export const BasicIconExample = () => {
  return (
    <div className="flex gap-4 p-4 bg-tactical-800 rounded-lg">
      <SoldierIcon status="safe" size={32} />
      <SoldierIcon status="warning" size={32} showMedical={true} />
      <SoldierIcon status="critical" size={32} showMedical={true} animated={true} />
      <DroneIcon status="warning" size={32} threatLevel="medium" />
      <DroneIcon status="critical" size={32} threatLevel="high" animated={true} />
      <TankIcon status="safe" size={32} />
      <TankIcon status="warning" size={32} animated={true} />
    </div>
  );
};

// Example 2: Dynamic Unit Tracking
export const UnitTrackingExample = () => {
  const [units, setUnits] = useState([
    { id: 'unit-1', type: 'soldier', x: 25, y: 40, status: 'safe', label: 'Alpha Team' },
    { id: 'unit-2', type: 'drone', x: 60, y: 50, status: 'warning', label: 'Recon UAV' },
    { id: 'unit-3', type: 'tank', x: 45, y: 65, status: 'critical', label: 'Armored Platoon' }
  ]);

  return (
    <div className="h-96 relative bg-tactical-900 rounded-lg overflow-hidden">
      <DesertTacticalMap showGrid={true} showOverlays={true} className="h-full">
        {units.map(unit => {
          const IconComponent = TacticalIconFactory.getIcon(unit.type);
          const props = {
            status: unit.status,
            size: 32,
            animated: unit.status !== 'safe',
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
              whileHover={{ scale: 1.3, zIndex: 20 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconComponent {...props} />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-tactical-800/90 px-2 py-1 rounded text-xs text-gray-200 whitespace-nowrap">
                {unit.label}
              </div>
            </motion.div>
          );
        })}
      </DesertTacticalMap>
    </div>
  );
};

// Example 3: Mission Dashboard Integration
export const MissionDashboardIntegration = ({ activeMission, selectedSoldiers }) => {
  // Filter units based on mission
  const missionUnits = useMemo(() => {
    if (selectedSoldiers && selectedSoldiers.length > 0) {
      return allUnits.filter(unit => 
        unit.type !== 'soldier' || selectedSoldiers.includes(unit.id)
      );
    }
    return allUnits;
  }, [selectedSoldiers]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Tactical Map */}
      <div className="panel p-4">
        <h3 className="text-lg font-semibold text-gray-100 mb-4">Mission Map</h3>
        <div className="h-80">
          <DesertTacticalMap 
            showGrid={true} 
            showOverlays={true}
            className="h-full rounded-lg"
          >
            {missionUnits.map(unit => {
              const IconComponent = TacticalIconFactory.getIcon(unit.type);
              return (
                <motion.div
                  key={unit.id}
                  className="absolute z-10"
                  style={{
                    left: `${unit.x}%`,
                    top: `${unit.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  <IconComponent 
                    status={unit.status}
                    size={28}
                    animated={unit.status === 'warning' || unit.status === 'critical'}
                    {...(unit.type === 'soldier' && { showMedical: unit.status !== 'safe' })}
                    {...(unit.type === 'drone' && { threatLevel: unit.status === 'critical' ? 'high' : 'medium' })}
                  />
                </motion.div>
              );
            })}
          </DesertTacticalMap>
        </div>
      </div>

      {/* Unit Status Panel */}
      <div className="panel p-4">
        <h3 className="text-lg font-semibold text-gray-100 mb-4">Unit Status</h3>
        <div className="space-y-3">
          {missionUnits.map(unit => (
            <div key={unit.id} className="flex items-center gap-3 p-3 bg-tactical-700/30 rounded-lg">
              <div className="flex-shrink-0">
                {TacticalIconFactory.getIcon(unit.type)({
                  status: unit.status,
                  size: 24,
                  ...(unit.type === 'soldier' && { showMedical: unit.status !== 'safe' }),
                  ...(unit.type === 'drone' && { threatLevel: unit.status === 'critical' ? 'high' : 'medium' })
                })}
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-100">{unit.label}</div>
                <div className="text-sm text-tactical-200 capitalize">{unit.type}</div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                unit.status === 'safe' ? 'bg-status-safe/20 text-status-safe' :
                unit.status === 'warning' ? 'bg-status-warning/20 text-status-warning' :
                'bg-status-critical/20 text-status-critical'
              }`}>
                {unit.status.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Example 4: Alert System Integration
export const AlertSystemExample = () => {
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'drone', level: 'critical', message: 'Hostile UAV detected', timestamp: Date.now() },
    { id: 2, type: 'soldier', level: 'warning', message: 'Unit Bravo-2 injured', timestamp: Date.now() - 5000 }
  ]);

  return (
    <div className="space-y-4">
      {alerts.map(alert => {
        const IconComponent = TacticalIconFactory.getIcon(alert.type);
        return (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`p-4 rounded-lg border-l-4 ${
              alert.level === 'critical' ? 'border-status-critical bg-status-critical/10' :
              'border-status-warning bg-status-warning/10'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 pt-1">
                <IconComponent 
                  status={alert.level}
                  size={24}
                  animated={true}
                  {...(alert.type === 'drone' && { threatLevel: 'high' })}
                  {...(alert.type === 'soldier' && { showMedical: true })}
                />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-100">{alert.message}</div>
                <div className="text-sm text-tactical-200">
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default {
  BasicIconExample,
  UnitTrackingExample,
  MissionDashboardIntegration,
  AlertSystemExample
};