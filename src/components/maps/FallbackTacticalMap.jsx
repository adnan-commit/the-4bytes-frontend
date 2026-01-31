import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import io from 'socket.io-client';
import { User, Shield, Heart, MapPin, AlertTriangle } from 'lucide-react';

const FallbackTacticalMap = ({ 
  missionCode = 'default',
  missionData = null,
  onSoldierSelect = null,
  showControls = true 
}) => {
  const mapContainer = useRef(null);
  const socketRef = useRef(null);
  const [soldiers, setSoldiers] = useState([]);
  const [tanks, setTanks] = useState([]);
  const [drones, setDrones] = useState([]);
  const [threats, setThreats] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');

  // Initialize demo soldiers if none provided
  const getInitialSoldiers = () => {
    if (missionData && missionData.soldiers) {
      return missionData.soldiers.map(soldier => ({
        ...soldier,
        lastUpdate: new Date().toISOString()
      }));
    }
    
    return [
      { id: 'S-001', lat: 40.59, lng: -121.41, status: 'normal', lastUpdate: new Date().toISOString() },
      { id: 'S-002', lat: 40.595, lng: -121.405, status: 'injured', lastUpdate: new Date().toISOString() },
      { id: 'S-003', lat: 40.585, lng: -121.415, status: 'normal', lastUpdate: new Date().toISOString() },
      { id: 'S-004', lat: 40.60, lng: -121.40, status: 'critical', lastUpdate: new Date().toISOString() }
    ];
  };

  // Initialize military units
  const initializeMilitaryUnits = () => {
    // Tanks
    const initialTanks = [
      { id: 'T-01', lat: 40.592, lng: -121.408, type: 'M1 Abrams', status: 'active', lastUpdate: new Date().toISOString() },
      { id: 'T-02', lat: 40.588, lng: -121.412, type: 'Challenger 2', status: 'active', lastUpdate: new Date().toISOString() },
      { id: 'T-03', lat: 40.597, lng: -121.403, type: 'Leopard 2', status: 'standby', lastUpdate: new Date().toISOString() }
    ];
    
    // Drones
    const initialDrones = [
      { id: 'D-01', lat: 40.593, lng: -121.405, model: 'MQ-9 Reaper', altitude: 3000, status: 'patrolling', detectionRadius: 2000, lastUpdate: new Date().toISOString() },
      { id: 'D-02', lat: 40.597, lng: -121.41, model: 'RQ-4 Global Hawk', altitude: 5000, status: 'surveillance', detectionRadius: 3000, lastUpdate: new Date().toISOString() },
      { id: 'D-03', lat: 40.589, lng: -121.415, model: 'RQ-11 Raven', altitude: 500, status: 'recon', detectionRadius: 800, lastUpdate: new Date().toISOString() }
    ];
    
    // Threats
    const initialThreats = [
      { id: 'TH-01', lat: 40.605, lng: -121.395, type: 'Enemy Infantry', strength: 'platoon', status: 'detected', threatLevel: 'medium', lastUpdate: new Date().toISOString() },
      { id: 'TH-02', lat: 40.582, lng: -121.42, type: 'Armored Vehicle', strength: 'squad', status: 'moving', threatLevel: 'high', lastUpdate: new Date().toISOString() },
      { id: 'TH-03', lat: 40.61, lng: -121.408, type: 'Sniper Position', strength: 'single', status: 'active', threatLevel: 'critical', lastUpdate: new Date().toISOString() }
    ];
    
    setTanks(initialTanks);
    setDrones(initialDrones);
    setThreats(initialThreats);
  };

  useEffect(() => {
    // Initialize soldiers and military units
    setSoldiers(getInitialSoldiers());
    initializeMilitaryUnits();
    
    // Initialize Socket.IO connection
    socketRef.current = io('http://localhost:3000');
    
    socketRef.current.on('connect', () => {
      console.log('Connected to server');
      setConnectionStatus('connected');
      socketRef.current.emit('join-mission', missionCode);
    });

    socketRef.current.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnectionStatus('disconnected');
    });

    // Handle soldier positions
    socketRef.current.on('soldier-positions', (soldierData) => {
      setSoldiers(soldierData);
    });

    // Handle real-time soldier movement
    socketRef.current.on('soldier-moved', (data) => {
      setSoldiers(prev => prev.map(soldier => 
        soldier.id === data.soldierId 
          ? { ...soldier, lat: data.lat, lng: data.lng, status: data.status, lastUpdate: new Date().toISOString() }
          : soldier
      ));
    });

    // Handle soldier status changes
    socketRef.current.on('soldier-status-changed', (data) => {
      setSoldiers(prev => prev.map(soldier => 
        soldier.id === data.soldierId 
          ? { ...soldier, status: data.status, lastUpdate: new Date().toISOString() }
          : soldier
      ));
    });

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [missionCode, missionData]);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'normal':
        return {
          bgClass: 'bg-green-500',
          borderClass: 'border-green-300',
          pulseClass: 'bg-green-400',
          label: 'NORMAL'
        };
      case 'injured':
        return {
          bgClass: 'bg-yellow-500',
          borderClass: 'border-yellow-300',
          pulseClass: 'bg-yellow-400',
          label: 'INJURED'
        };
      case 'critical':
        return {
          bgClass: 'bg-red-500',
          borderClass: 'border-red-300',
          pulseClass: 'bg-red-400',
          label: 'CRITICAL'
        };
      default:
        return {
          bgClass: 'bg-gray-500',
          borderClass: 'border-gray-300',
          pulseClass: 'bg-gray-400',
          label: 'UNKNOWN'
        };
    }
  };

  const handleUnitClick = (unit, type) => {
    setSelectedUnit({ ...unit, unitType: type });
    if (onSoldierSelect) {
      onSoldierSelect(unit);
    }
  };

  const getThreatLevelColor = (level) => {
    switch (level) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-orange-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getUnitStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'standby': return 'bg-yellow-500';
      case 'patrolling': return 'bg-blue-500';
      case 'surveillance': return 'bg-purple-500';
      case 'recon': return 'bg-cyan-500';
      case 'detected': return 'bg-orange-500';
      case 'moving': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="relative h-full w-full bg-tactical-900 rounded-lg overflow-hidden border border-panel-border">
      {/* Military Battlefield Background */}
      <div 
        ref={mapContainer}
        className="w-full h-full relative overflow-hidden"
        style={{ minHeight: '500px' }}
      >
        {/* Base Military Dark Theme */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900">
          
          {/* Desert/Sandy Base Texture */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm6 20c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23374151' fill-opacity='0.3' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}></div>
          
          {/* Military Grid Overlay */}
          <div className="absolute inset-0 opacity-15" style={{
            backgroundImage: `
              linear-gradient(rgba(55, 65, 81, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(55, 65, 81, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
          }}></div>
          
          {/* Battlefield Damage Effects */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute" style={{
              left: '25%', top: '15%', width: '8px', height: '8px',
              background: 'radial-gradient(circle, rgba(239, 68, 68, 0.6) 0%, transparent 70%)'
            }}></div>
            <div className="absolute" style={{
              right: '30%', bottom: '25%', width: '6px', height: '6px',
              background: 'radial-gradient(circle, rgba(239, 68, 68, 0.4) 0%, transparent 70%)'
            }}></div>
            <div className="absolute" style={{
              left: '65%', top: '70%', width: '10px', height: '10px',
              background: 'radial-gradient(circle, rgba(239, 68, 68, 0.5) 0%, transparent 70%)'
            }}></div>
          </div>
          
          {/* Smoke/Atmospheric Effects */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute" style={{
              left: '10%', top: '20%', width: '15%', height: '8%',
              background: 'radial-gradient(ellipse at center, rgba(156, 163, 175, 0.3) 0%, transparent 70%)'
            }}></div>
            <div className="absolute" style={{
              right: '15%', top: '60%', width: '12%', height: '6%',
              background: 'radial-gradient(ellipse at center, rgba(156, 163, 175, 0.2) 0%, transparent 70%)'
            }}></div>
          </div>
          
          {/* Terrain Elevation Lines */}
          <div className="absolute inset-0 opacity-8" style={{
            backgroundImage: `repeating-linear-gradient(
              30deg,
              transparent,
              transparent 15px,
              rgba(107, 114, 128, 0.2) 15px,
              rgba(107, 114, 128, 0.2) 16px
            )`
          }}></div>
        </div>
        
        {/* Military Terrain Features */}
        
        {/* Rocky Outcrops */}
        <div className="absolute" style={{
          left: '18%', top: '28%', width: '14%', height: '18%',
          background: 'radial-gradient(ellipse at center, rgba(107, 114, 128, 0.6) 0%, rgba(75, 85, 99, 0.3) 60%, transparent 100%)'
        }}></div>
        
        {/* Scrub Vegetation */}
        <div className="absolute" style={{
          right: '25%', top: '35%', width: '12%', height: '15%',
          background: 'radial-gradient(ellipse at center, rgba(101, 163, 13, 0.4) 0%, rgba(101, 163, 13, 0.1) 70%, transparent 100%)'
        }}></div>
        
        {/* Military Road Network */}
        <div className="absolute" style={{
          left: '30%', top: '25%', width: '45%', height: '3px',
          background: 'linear-gradient(90deg, transparent, #9ca3af, #6b7280, #9ca3af, transparent)',
          boxShadow: '0 0 3px rgba(156, 163, 175, 0.4)'
        }}></div>
        <div className="absolute" style={{
          left: '50%', top: '15%', width: '3px', height: '70%',
          background: 'linear-gradient(180deg, transparent, #9ca3af, #6b7280, #9ca3af, transparent)',
          boxShadow: '0 0 3px rgba(156, 163, 175, 0.4)'
        }}></div>
        
        {/* Checkpoint/Bunker Position */}
        <div className="absolute" style={{
          left: '40%', top: '50%', width: '8%', height: '10%',
          background: 'radial-gradient(ellipse at center, rgba(55, 65, 81, 0.7) 0%, rgba(31, 41, 55, 0.4) 70%, transparent 100%)',
          border: '1px solid rgba(156, 163, 175, 0.3)'
        }}></div>
        
        {/* Forward Operating Base */}
        <div className="absolute" style={{
          right: '20%', bottom: '20%', width: '15%', height: '18%',
          background: 'radial-gradient(ellipse at center, rgba(75, 85, 99, 0.5) 0%, rgba(55, 65, 81, 0.2) 70%, transparent 100%)'
        }}></div>

        {/* Coordinates Reference */}
        <div className="absolute top-4 left-4 text-xs text-tactical-300 font-mono">
          <div>Lat: 40.5911</div>
          <div>Lng: -121.4037</div>
        </div>

        {/* Scale Reference */}
        <div className="absolute bottom-16 right-4">
          <div className="flex items-center">
            <div className="h-0.5 bg-tactical-200 w-16"></div>
            <span className="text-xs text-tactical-300 ml-2">1km</span>
          </div>
        </div>

        {/* Military Unit Markers */}
        
        {/* Soldiers - Simplified Military Symbols */}
        {soldiers.map((soldier) => {
          const statusConfig = getStatusConfig(soldier.status);
          const xPos = ((soldier.lng + 121.4037) * 2000) + 50;
          const yPos = ((40.5911 - soldier.lat) * 2000) + 50;
          
          return (
            <motion.div
              key={soldier.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${selectedUnit?.id === soldier.id ? 'z-30' : 'z-20'}`}
              style={{
                left: `${Math.min(Math.max(xPos, 5), 95)}%`,
                top: `${Math.min(Math.max(yPos, 5), 95)}%`
              }}
              animate={{
                y: [0, -2, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ 
                scale: 1.4,
                y: -5
              }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleUnitClick(soldier, 'soldier')}
            >
              <div className="relative">
                {/* Main soldier symbol */}
                <div className={`w-6 h-6 rounded-sm flex items-center justify-center text-white font-bold text-xs shadow-md border ${statusConfig.bgClass} ${statusConfig.borderClass}`}>
                  ⍃
                </div>
                
                {/* Status indicator */}
                {soldier.status !== 'normal' && (
                  <motion.div 
                    className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${statusConfig.bgClass}`}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
                
                {/* Movement trail */}
                <motion.div 
                  className="absolute inset-0 rounded-sm bg-white/20"
                  animate={{
                    opacity: [0, 0.4, 0],
                    scale: [1, 1.5, 1.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
                
                {/* Unit label */}
                <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[10px] text-white font-mono whitespace-nowrap bg-black/60 px-1.5 py-0.5 rounded">
                  {soldier.id}
                </div>
              </div>
            </motion.div>
          );
        })}
        
        {/* Tanks - Realistic Military Symbols */}
        {tanks.map((tank) => {
          const xPos = ((tank.lng + 121.4037) * 2000) + 50;
          const yPos = ((40.5911 - tank.lat) * 2000) + 50;
          
          return (
            <motion.div
              key={tank.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${selectedUnit?.id === tank.id ? 'z-30' : 'z-20'}`}
              style={{
                left: `${Math.min(Math.max(xPos, 5), 95)}%`,
                top: `${Math.min(Math.max(yPos, 5), 95)}%`
              }}
              animate={{
                x: [0, 1, 0, -1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ 
                scale: 1.3,
                x: 0,
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleUnitClick(tank, 'tank')}
            >
              <div className="relative">
                {/* Tank symbol */}
                <div className="w-8 h-6 bg-gradient-to-br from-gray-600 to-gray-800 rounded flex items-center justify-center text-white text-xs font-bold shadow-lg border border-gray-500">
                  ╧═╧
                </div>
                
                {/* Turret indicator */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-yellow-500 rounded-t"></div>
                
                {/* Engine heat effect */}
                <motion.div 
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-orange-500/60 rounded-full"
                  animate={{
                    opacity: [0.3, 0.8, 0.3],
                    width: ['12px', '16px', '12px']
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Unit label */}
                <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[10px] text-amber-200 font-mono whitespace-nowrap bg-black/60 px-1.5 py-0.5 rounded">
                  {tank.id}
                </div>
              </div>
            </motion.div>
          );
        })}
        
        {/* Drones - Animated Aerial Units */}
        {drones.map((drone) => {
          const xPos = ((drone.lng + 121.4037) * 2000) + 50;
          const yPos = ((40.5911 - drone.lat) * 2000) + 50;
          
          return (
            <motion.div
              key={drone.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${selectedUnit?.id === drone.id ? 'z-30' : 'z-20'}`}
              style={{
                left: `${Math.min(Math.max(xPos, 5), 95)}%`,
                top: `${Math.min(Math.max(yPos, 5), 95)}%`
              }}
              animate={{
                y: [0, -3, 0, 3, 0],
                rotate: [0, 2, 0, -2, 0]
              }}
              transition={{
                duration: 2 + Math.random(),
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ 
                scale: 1.4,
                y: -8,
                rotate: 0
              }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleUnitClick(drone, 'drone')}
            >
              <div className="relative">
                {/* Drone symbol */}
                <div className="w-6 h-4 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-sm flex items-center justify-center text-white text-[8px] font-bold shadow-md border border-blue-400">
                  ◢■◣
                </div>
                
                {/* Rotating propellers */}
                <motion.div 
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-cyan-300"
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                
                {/* Detection Radius - Animated */}
                <motion.div 
                  className="absolute inset-0 rounded-full border border-cyan-400/40"
                  style={{
                    width: `${Math.min(drone.detectionRadius / 80, 60)}px`,
                    height: `${Math.min(drone.detectionRadius / 80, 60)}px`,
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Scan lines */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-0.5 bg-cyan-400/50"
                  animate={{
                    y: [0, 40]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Unit label */}
                <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[10px] text-cyan-200 font-mono whitespace-nowrap bg-black/60 px-1.5 py-0.5 rounded">
                  {drone.id}
                </div>
              </div>
            </motion.div>
          );
        })}
        
        {/* Threats - Animated Enemy Units */}
        {threats.map((threat) => {
          const xPos = ((threat.lng + 121.4037) * 2000) + 50;
          const yPos = ((40.5911 - threat.lat) * 2000) + 50;
          
          return (
            <motion.div
              key={threat.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${selectedUnit?.id === threat.id ? 'z-30' : 'z-20'}`}
              style={{
                left: `${Math.min(Math.max(xPos, 5), 95)}%`,
                top: `${Math.min(Math.max(yPos, 5), 95)}%`
              }}
              animate={{
                scale: [1, 1.1, 1],
                x: [0, Math.sin(Date.now()/1000) * 2, 0]
              }}
              transition={{
                duration: 1.5 + Math.random(),
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ 
                scale: 1.5,
                x: 0
              }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleUnitClick(threat, 'threat')}
            >
              <div className="relative">
                {/* Threat symbol */}
                <div className="w-7 h-7 bg-gradient-to-br from-red-700 to-red-900 rounded flex items-center justify-center text-white text-xs font-bold shadow-lg border-2 border-red-500">
                  ⍓
                </div>
                
                {/* Pulsing danger ring */}
                <motion.div 
                  className="absolute inset-0 rounded-full border-2 border-red-500/60"
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.8, 0, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
                
                {/* Radar sweep effect */}
                <motion.div 
                  className="absolute inset-0 rounded-full border-t-2 border-red-400/70"
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                
                {/* Threat level indicator */}
                <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${getThreatLevelColor(threat.threatLevel).replace('text-', 'bg-')}`}></div>
                
                {/* Unit label */}
                <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[10px] text-red-200 font-mono whitespace-nowrap bg-black/60 px-1.5 py-0.5 rounded">
                  {threat.id}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Mission Area */}
        <div 
          className="absolute border-2 border-dashed border-accent-cyan/50 rounded-lg"
          style={{
            left: '20%',
            top: '20%',
            width: '60%',
            height: '60%'
          }}
        >
          <div className="absolute -top-3 left-2 text-xs text-accent-cyan font-medium">
            MISSION AREA
          </div>
        </div>

        {/* Loading Indicator */}
        {soldiers.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-accent-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-100 font-medium">Initializing tactical map...</p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      {showControls && (
        <div className="absolute top-4 left-24 z-10 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-3 border border-panel-border">
          <h3 className="text-sm font-bold text-gray-100 mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-accent-cyan" />
            TACTICAL OVERVIEW
          </h3>
          
          <div className="space-y-2 text-xs">
            <div className="text-xs text-accent-cyan font-medium mb-1">ASSETS DEPLOYED</div>
            
            <div className="flex items-center gap-2">
              <User className="w-3 h-3 text-green-400" />
              <span className="text-gray-200">Soldiers: {soldiers.length}</span>
              <div className="flex gap-1 ml-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-lg">🛡️</span>
              <span className="text-gray-200">Tanks: {tanks.length}</span>
              <div className="flex gap-1 ml-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm">🚁</span>
              <span className="text-gray-200">Drones: {drones.length}</span>
            </div>
            
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-panel-border/50">
              <AlertTriangle className="w-3 h-3 text-red-400" />
              <span className="text-gray-200">Threats: {threats.length}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <MapPin className="w-3 h-3 text-blue-400" />
              <span className="text-gray-200">Mission Area: Active</span>
            </div>
          </div>
        </div>
      )}

      {/* Unit Info Panel */}
      {selectedUnit && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 right-4 z-10 bg-tactical-800/95 backdrop-blur-sm rounded-lg p-4 border border-panel-border w-64"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-100">
              {selectedUnit.unitType?.toUpperCase() || 'UNIT'} INFO
            </h3>
            <button 
              onClick={() => setSelectedUnit(null)}
              className="text-tactical-400 hover:text-gray-100"
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-xs text-tactical-300">ID</p>
              <p className="text-sm font-medium text-gray-100">{selectedUnit.id}</p>
            </div>
            
            <div>
              <p className="text-xs text-tactical-300">Position</p>
              <p className="text-sm font-mono text-gray-100">
                {selectedUnit.lat?.toFixed(6)}, {selectedUnit.lng?.toFixed(6)}
              </p>
            </div>
            
            {/* Unit-specific information */}
            {selectedUnit.unitType === 'soldier' && (
              <div>
                <p className="text-xs text-tactical-300">Status</p>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusConfig(selectedUnit.status).bgClass}`}></div>
                  <span className={`text-sm font-medium ${getStatusConfig(selectedUnit.status).bgClass.replace('bg-', 'text-')}`}>
                    {getStatusConfig(selectedUnit.status).label}
                  </span>
                </div>
              </div>
            )}
            
            {selectedUnit.unitType === 'tank' && (
              <>
                <div>
                  <p className="text-xs text-tactical-300">Type</p>
                  <p className="text-sm font-medium text-gray-100">{selectedUnit.type}</p>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Status</p>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getUnitStatusColor(selectedUnit.status)}`}></div>
                    <span className="text-sm font-medium text-gray-100 capitalize">{selectedUnit.status}</span>
                  </div>
                </div>
              </>
            )}
            
            {selectedUnit.unitType === 'drone' && (
              <>
                <div>
                  <p className="text-xs text-tactical-300">Model</p>
                  <p className="text-sm font-medium text-gray-100">{selectedUnit.model}</p>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Altitude</p>
                  <p className="text-sm font-medium text-gray-100">{selectedUnit.altitude}m</p>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Detection Radius</p>
                  <p className="text-sm font-medium text-gray-100">{selectedUnit.detectionRadius}m</p>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Status</p>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getUnitStatusColor(selectedUnit.status)}`}></div>
                    <span className="text-sm font-medium text-gray-100 capitalize">{selectedUnit.status}</span>
                  </div>
                </div>
              </>
            )}
            
            {selectedUnit.unitType === 'threat' && (
              <>
                <div>
                  <p className="text-xs text-tactical-300">Type</p>
                  <p className="text-sm font-medium text-gray-100">{selectedUnit.type}</p>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Strength</p>
                  <p className="text-sm font-medium text-gray-100 capitalize">{selectedUnit.strength}</p>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Threat Level</p>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={`w-3 h-3 ${getThreatLevelColor(selectedUnit.threatLevel)}`} />
                    <span className={`text-sm font-medium ${getThreatLevelColor(selectedUnit.threatLevel)} capitalize`}>
                      {selectedUnit.threatLevel}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-tactical-300">Status</p>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getUnitStatusColor(selectedUnit.status)}`}></div>
                    <span className="text-sm font-medium text-gray-100 capitalize">{selectedUnit.status}</span>
                  </div>
                </div>
              </>
            )}
            
            <div className="pt-2 border-t border-panel-border">
              <p className="text-xs text-tactical-300">Last Update</p>
              <p className="text-xs text-gray-100">
                {selectedUnit.lastUpdate ? new Date(selectedUnit.lastUpdate).toLocaleTimeString() : 'N/A'}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Connection Status */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
          connectionStatus === 'connected' 
            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
            : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          <div className={`w-2 h-2 rounded-full ${connectionStatus === 'connected' ? 'bg-green-400' : 'bg-red-400'}`}></div>
          {connectionStatus === 'connected' ? 'CONNECTED' : 'DISCONNECTED'}
        </div>
      </div>
    </div>
  );
};

export default FallbackTacticalMap;