// SENTINEL TSA Military Icon Pack
// Professional tactical defense dashboard icons

import { motion } from 'framer-motion';

// ================================================
// STATUS COLORS
// ================================================
const STATUS_COLORS = {
  safe: {
    primary: '#00ff41',      // Neon green
    secondary: '#00cc33',
    glow: '0 0 8px #00ff41'
  },
  warning: {
    primary: '#ffcc00',      // Neon yellow
    secondary: '#cc9900',
    glow: '0 0 8px #ffcc00'
  },
  critical: {
    primary: '#ff1a1a',      // Neon red
    secondary: '#cc0000',
    glow: '0 0 8px #ff1a1a'
  },
  inactive: {
    primary: '#808080',      // Tactical gray
    secondary: '#666666',
    glow: '0 0 4px #808080'
  }
};

// ================================================
// SOLDIER ICON COMPONENT
// ================================================
export const SoldierIcon = ({ 
  status = 'safe', 
  size = 24, 
  animated = false,
  showMedical = false 
}) => {
  const colors = STATUS_COLORS[status];
  
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{ filter: animated ? colors.glow : 'none' }}
    >
      {/* Shadow/Base */}
      <ellipse 
        cx="12" 
        cy="21" 
        rx="4" 
        ry="2" 
        fill="rgba(0,0,0,0.3)" 
      />
      
      {/* Helmet */}
      <path 
        d="M8 6 L16 6 L18 8 L16 10 L8 10 L6 8 Z" 
        fill={colors.secondary}
        stroke={colors.primary}
        strokeWidth="0.5"
      />
      
      {/* Head */}
      <circle 
        cx="12" 
        cy="9" 
        r="2" 
        fill={colors.secondary}
        stroke={colors.primary}
        strokeWidth="0.5"
      />
      
      {/* Tactical Vest */}
      <path 
        d="M7 10 L7 16 L10 18 L14 18 L17 16 L17 10 Z" 
        fill={colors.primary}
        stroke={colors.secondary}
        strokeWidth="0.5"
      />
      
      {/* Arms */}
      <line 
        x1="5" 
        y1="12" 
        x2="7" 
        y2="13" 
        stroke={colors.primary}
        strokeWidth="1.5"
      />
      <line 
        x1="19" 
        y1="12" 
        x2="17" 
        y2="13" 
        stroke={colors.primary}
        strokeWidth="1.5"
      />
      
      {/* Legs */}
      <line 
        x1="9" 
        y1="18" 
        x2="9" 
        y2="20" 
        stroke={colors.primary}
        strokeWidth="1.5"
      />
      <line 
        x1="15" 
        y1="18" 
        x2="15" 
        y2="20" 
        stroke={colors.primary}
        strokeWidth="1.5"
      />
      
      {/* Medical Cross (for injured/critical) */}
      {showMedical && (
        <g>
          <rect 
            x="10" 
            y="7" 
            width="4" 
            height="1" 
            fill="#ffffff"
            rx="0.5"
          />
          <rect 
            x="11.5" 
            y="5.5" 
            width="1" 
            height="4" 
            fill="#ffffff"
            rx="0.5"
          />
        </g>
      )}
      
      {/* Status Pulse Ring */}
      {animated && (
        <motion.circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke={colors.primary}
          strokeWidth="1"
          initial={{ opacity: 0.3, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.svg>
  );
};

// ================================================
// DRONE ICON COMPONENT
// ================================================
export const DroneIcon = ({ 
  status = 'warning', 
  size = 24, 
  animated = false,
  threatLevel = 'medium' 
}) => {
  const colors = STATUS_COLORS[status];
  const isHighThreat = threatLevel === 'high';
  
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{ filter: animated ? colors.glow : 'none' }}
    >
      {/* Shadow */}
      <ellipse 
        cx="12" 
        cy="20" 
        rx="6" 
        ry="2" 
        fill="rgba(0,0,0,0.2)" 
      />
      
      {/* Drone Body */}
      <ellipse 
        cx="12" 
        cy="14" 
        rx="5" 
        ry="2" 
        fill={colors.primary}
        stroke={colors.secondary}
        strokeWidth="0.5"
      />
      
      {/* Propellers */}
      <circle cx="7" cy="12" r="1.5" fill={colors.secondary} />
      <circle cx="17" cy="12" r="1.5" fill={colors.secondary} />
      <circle cx="12" cy="10" r="1.5" fill={colors.secondary} />
      <circle cx="12" cy="18" r="1.5" fill={colors.secondary} />
      
      {/* Propeller Arms */}
      <line x1="7" y1="12" x2="12" y2="14" stroke={colors.secondary} strokeWidth="0.5" />
      <line x1="17" y1="12" x2="12" y2="14" stroke={colors.secondary} strokeWidth="0.5" />
      <line x1="12" y1="10" x2="12" y2="14" stroke={colors.secondary} strokeWidth="0.5" />
      <line x1="12" y1="18" x2="12" y2="14" stroke={colors.secondary} strokeWidth="0.5" />
      
      {/* Warning Triangle (High Threat) */}
      {isHighThreat && (
        <polygon 
          points="12,4 15,9 9,9" 
          fill="#ffcc00"
          stroke="#ff1a1a"
          strokeWidth="0.5"
        />
      )}
      
      {/* Detection Rings */}
      {animated && (
        <g>
          {[0, 1, 2].map(i => (
            <motion.circle
              key={i}
              cx="12"
              cy="14"
              r={6 + i * 3}
              fill="none"
              stroke={colors.primary}
              strokeWidth="0.5"
              initial={{ opacity: 0.5, scale: 1 }}
              animate={{ opacity: 0, scale: 2 }}
              transition={{ 
                duration: 1.5, 
                delay: i * 0.3,
                repeat: Infinity 
              }}
            />
          ))}
        </g>
      )}
      
      {/* Threat Pulse */}
      {isHighThreat && animated && (
        <motion.polygon
          points="12,4 15,9 9,9"
          fill={colors.primary}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
    </motion.svg>
  );
};

// ================================================
// TANK ICON COMPONENT
// ================================================
export const TankIcon = ({ 
  status = 'safe', 
  size = 24, 
  animated = false 
}) => {
  const colors = STATUS_COLORS[status];
  
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{ filter: animated ? colors.glow : 'none' }}
    >
      {/* Heavy Shadow */}
      <ellipse 
        cx="12" 
        cy="21" 
        rx="7" 
        ry="3" 
        fill="rgba(0,0,0,0.4)" 
      />
      
      {/* Tank Body */}
      <rect 
        x="5" 
        y="12" 
        width="14" 
        height="6" 
        rx="2"
        fill={colors.primary}
        stroke={colors.secondary}
        strokeWidth="0.7"
      />
      
      {/* Turret */}
      <rect 
        x="10" 
        y="8" 
        width="4" 
        height="6" 
        rx="1"
        fill={colors.secondary}
        stroke={colors.primary}
        strokeWidth="0.5"
      />
      
      {/* Gun Barrel */}
      <line 
        x1="12" 
        y1="6" 
        x2="12" 
        y2="3" 
        stroke={colors.primary}
        strokeWidth="1"
        strokeLinecap="round"
      />
      
      {/* Tracks */}
      <rect 
        x="4" 
        y="17" 
        width="16" 
        height="2" 
        rx="0.5"
        fill={colors.secondary}
      />
      <rect 
        x="4" 
        y="11" 
        width="16" 
        height="2" 
        rx="0.5"
        fill={colors.secondary}
      />
      
      {/* Track Details */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <g key={i}>
          <rect 
            x={5 + i * 2.5} 
            y="11.5" 
            width="1" 
            height="1" 
            fill={colors.primary}
          />
          <rect 
            x={5 + i * 2.5} 
            y="17.5" 
            width="1" 
            height="1" 
            fill={colors.primary}
          />
        </g>
      ))}
      
      {/* Damage Indicators */}
      {status === 'warning' && (
        <g>
          <line x1="7" y1="13" x2="9" y2="15" stroke="#ffcc00" strokeWidth="1" />
          <line x1="9" y1="13" x2="7" y2="15" stroke="#ffcc00" strokeWidth="1" />
        </g>
      )}
      
      {status === 'critical' && (
        <g>
          <line x1="7" y1="13" x2="9" y2="15" stroke="#ff1a1a" strokeWidth="1.5" />
          <line x1="9" y1="13" x2="7" y2="15" stroke="#ff1a1a" strokeWidth="1.5" />
          <line x1="15" y1="13" x2="17" y2="15" stroke="#ff1a1a" strokeWidth="1.5" />
          <line x1="17" y1="13" x2="15" y2="15" stroke="#ff1a1a" strokeWidth="1.5" />
        </g>
      )}
      
      {/* Weight Shadow Effect */}
      <rect 
        x="6" 
        y="13" 
        width="12" 
        height="4" 
        rx="1"
        fill="rgba(0,0,0,0.1)"
      />
    </motion.svg>
  );
};

// ================================================
// ICON FACTORY FOR MAP INTEGRATION
// ================================================
export const TacticalIconFactory = {
  soldier: SoldierIcon,
  drone: DroneIcon,
  tank: TankIcon,
  
  // Utility method to get appropriate icon
  getIcon: (type) => {
    const icons = {
      soldier: SoldierIcon,
      drone: DroneIcon,
      tank: TankIcon,
      vehicle: TankIcon,
      aerial: DroneIcon,
      threat: DroneIcon
    };
    return icons[type] || SoldierIcon;
  },
  
  // Status mapping
  getStatus: (healthPercentage) => {
    if (healthPercentage >= 80) return 'safe';
    if (healthPercentage >= 30) return 'warning';
    if (healthPercentage > 0) return 'critical';
    return 'inactive';
  }
};

export default TacticalIconFactory;