// Restored Tactical Icons - Matching Previous Style
// Simple, clean icons for tactical dashboard

import { motion } from 'framer-motion';

// Status-based styling (matching previous implementation)
const getStatusStyle = (status) => {
  switch (status) {
    case 'safe': return 'bg-status-safe border-status-safe';
    case 'warning': return 'bg-status-warning border-status-warning';
    case 'critical': return 'bg-status-critical border-status-critical';
    default: return 'bg-gray-500 border-gray-500';
  }
};

// Restored Soldier Icon
export const RestoredSoldierIcon = ({ 
  status = 'safe', 
  size = 24, 
  showMedical = false,
  animated = false
}) => {
  const style = getStatusStyle(status);
  
  return (
    <motion.div
      className={`w-${size/4} h-${size/4} rounded-full flex items-center justify-center text-white cursor-pointer border-2 ${style} shadow-lg`}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.95 }}
      animate={animated ? { 
        boxShadow: [
          '0 0 0px currentColor',
          '0 0 10px currentColor',
          '0 0 0px currentColor'
        ]
      } : {}}
      transition={{ duration: 1, repeat: animated ? Infinity : 0 }}
    >
      <span className="text-xs">👤</span>
      {showMedical && status !== 'safe' && (
        <span className="absolute -top-1 -right-1 text-red-500 text-xs">+</span>
      )}
    </motion.div>
  );
};

// Restored Vehicle Icon
export const RestoredVehicleIcon = ({ 
  status = 'safe', 
  size = 24,
  animated = false
}) => {
  const style = getStatusStyle(status);
  
  return (
    <motion.div
      className={`w-${size/4} h-${size/4} rounded-full flex items-center justify-center text-white cursor-pointer border-2 ${style} shadow-lg`}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.95 }}
      animate={animated ? { 
        rotate: [0, 5, -5, 0]
      } : {}}
      transition={{ duration: 2, repeat: animated ? Infinity : 0 }}
    >
      <span className="text-xs">🚛</span>
    </motion.div>
  );
};

// Restored Threat Icon
export const RestoredThreatIcon = ({ 
  status = 'critical', 
  size = 24,
  animated = true
}) => {
  const style = getStatusStyle(status);
  
  return (
    <motion.div
      className={`w-${size/4} h-${size/4} rounded-full flex items-center justify-center text-white cursor-pointer border-2 ${style} shadow-lg`}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.95 }}
      animate={animated ? { 
        scale: [1, 1.1, 1],
        boxShadow: [
          '0 0 0px currentColor',
          '0 0 15px currentColor',
          '0 0 0px currentColor'
        ]
      } : {}}
      transition={{ duration: 1.5, repeat: animated ? Infinity : 0 }}
    >
      <span className="text-xs">⚠️</span>
    </motion.div>
  );
};

// Restored Drone Icon
export const RestoredDroneIcon = ({ 
  status = 'warning', 
  size = 24,
  threatLevel = 'medium',
  animated = false
}) => {
  const style = getStatusStyle(status);
  
  return (
    <motion.div
      className={`w-${size/4} h-${size/4} rounded-full flex items-center justify-center text-white cursor-pointer border-2 ${style} shadow-lg relative`}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.95 }}
      animate={animated ? { 
        y: [0, -3, 0]
      } : {}}
      transition={{ duration: 1, repeat: animated ? Infinity : 0 }}
    >
      <span className="text-xs">🛸</span>
      {threatLevel === 'high' && (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
      )}
    </motion.div>
  );
};

// Icon Factory (matching previous implementation)
export const RestoredIconFactory = {
  soldier: RestoredSoldierIcon,
  vehicle: RestoredVehicleIcon,
  threat: RestoredThreatIcon,
  drone: RestoredDroneIcon,
  
  getIcon: (type) => {
    const icons = {
      soldier: RestoredSoldierIcon,
      vehicle: RestoredVehicleIcon,
      tank: RestoredVehicleIcon,
      threat: RestoredThreatIcon,
      drone: RestoredDroneIcon,
      aerial: RestoredDroneIcon
    };
    return icons[type] || RestoredSoldierIcon;
  },
  
  getStatus: (healthPercentage) => {
    if (healthPercentage >= 80) return 'safe';
    if (healthPercentage >= 30) return 'warning';
    if (healthPercentage > 0) return 'critical';
    return 'inactive';
  }
};

// Demo Component
export const RestoredIconsDemo = () => {
  const iconTypes = [
    { name: 'Soldier (Safe)', component: RestoredSoldierIcon, props: { status: 'safe' } },
    { name: 'Soldier (Warning)', component: RestoredSoldierIcon, props: { status: 'warning', showMedical: true } },
    { name: 'Soldier (Critical)', component: RestoredSoldierIcon, props: { status: 'critical', showMedical: true, animated: true } },
    { name: 'Vehicle (Safe)', component: RestoredVehicleIcon, props: { status: 'safe' } },
    { name: 'Vehicle (Warning)', component: RestoredVehicleIcon, props: { status: 'warning', animated: true } },
    { name: 'Threat (Critical)', component: RestoredThreatIcon, props: { status: 'critical', animated: true } },
    { name: 'Drone (Medium)', component: RestoredDroneIcon, props: { status: 'warning', threatLevel: 'medium' } },
    { name: 'Drone (High)', component: RestoredDroneIcon, props: { status: 'critical', threatLevel: 'high', animated: true } }
  ];

  return (
    <div className="bg-tactical-900 p-6 rounded-lg">
      <h2 className="text-xl font-bold text-gray-100 mb-6">Restored Tactical Icons</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {iconTypes.map((icon, index) => (
          <div key={index} className="text-center p-4 bg-tactical-800/50 rounded-lg">
            <div className="flex justify-center mb-3">
              <icon.component {...icon.props} size={32} />
            </div>
            <p className="text-sm text-tactical-200">{icon.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestoredIconFactory;