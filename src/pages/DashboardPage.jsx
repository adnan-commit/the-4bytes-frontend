import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Shield, Bell, User, Settings, LogOut, Menu, Play, Pause, Eye, EyeOff } from 'lucide-react'
import UnitHealthPanel from '../components/dashboard/UnitHealthPanel'
import RealTimeTacticalMap from '../components/maps/RealTimeTacticalMap'
import FallbackTacticalMap from '../components/maps/FallbackTacticalMap'
import ThreatAlertsPanel from '../components/dashboard/ThreatAlertsPanel'
import VehicleStatusPanel from '../components/dashboard/VehicleStatusPanel'
import IncidentTimelinePanel from '../components/dashboard/IncidentTimelinePanel'
import IncidentReportsPanel from '../components/dashboard/IncidentReportsPanel'
import GeofenceAlert from '../components/dashboard/GeofenceAlert'
import RecommendedActions from '../components/dashboard/RecommendedActions'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [userRole, setUserRole] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [activeMission, setActiveMission] = useState(null)
  const [missionTimer, setMissionTimer] = useState(0)
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [simulationMode, setSimulationMode] = useState('planning')
  const [showMissionArea, setShowMissionArea] = useState(true)
  const [showGeofence, setShowGeofence] = useState(true)
  const [showAlertRadius, setShowAlertRadius] = useState(true)
  const [useFallbackMap, setUseFallbackMap] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }
    
    const storedRole = localStorage.getItem('userRole')
    setUserRole(storedRole || '')
    
    // Check for active mission from localStorage
    const storedMission = localStorage.getItem('activeMission')
    if (storedMission) {
      const mission = JSON.parse(storedMission)
      setActiveMission(mission)
      if (mission.startTime) {
        setMissionTimer(Math.floor((Date.now() - new Date(mission.startTime).getTime()) / 1000))
      }
    }
    
    // Check for mission data passed from create mission page
    const locationState = window.history.state?.usr || {}
    if (locationState.mission && locationState.from === 'create-mission') {
      const newMission = locationState.mission
      setActiveMission(newMission)
      localStorage.setItem('activeMission', JSON.stringify(newMission))
      if (newMission.startTime) {
        setMissionTimer(Math.floor((Date.now() - new Date(newMission.startTime).getTime()) / 1000))
      }
    }
    
    setIsLoading(false)
    
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      // Update mission timer if active
      if (activeMission && activeMission.startTime) {
        setMissionTimer(Math.floor((Date.now() - new Date(activeMission.startTime).getTime()) / 1000))
      }
    }, 1000)
    
    return () => clearInterval(timer)
  }, [navigate, activeMission])

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('activeMission')
    navigate('/login')
  }

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleCreateMission = () => {
    navigate('/create-mission')
  }

  // Sample tactical data for the map
  const missionData = useMemo(() => ({
    missionArea: {
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-121.45, 40.57],
          [-121.35, 40.57],
          [-121.35, 40.61],
          [-121.45, 40.61],
          [-121.45, 40.57]
        ]]
      }
    },
    geofence: {
      geometry: {
        type: 'Point',
        coordinates: [-121.4037, 40.5911]
      },
      radius: 2500
    },
    alertRadius: {
      geometry: {
        type: 'Point',
        coordinates: [-121.42, 40.595]
      },
      level: 'warning'
    },
    soldiers: [
      { id: 'S-001', lat: 40.59, lng: -121.41, status: 'normal' },
      { id: 'S-002', lat: 40.595, lng: -121.405, status: 'injured' },
      { id: 'S-003', lat: 40.585, lng: -121.415, status: 'normal' },
      { id: 'S-004', lat: 40.60, lng: -121.40, status: 'critical' }
    ],
    tanks: [
      { id: 'T-01', lat: 40.592, lng: -121.408, type: 'M1 Abrams' },
      { id: 'T-02', lat: 40.588, lng: -121.412, type: 'Challenger 2' }
    ],
    drones: [
      { id: 'D-01', lat: 40.593, lng: -121.405, model: 'MQ-9 Reaper', detectionRadius: 2000 },
      { id: 'D-02', lat: 40.597, lng: -121.41, model: 'RQ-4 Global Hawk', detectionRadius: 3000 }
    ]
  }), []);

  // Simulate unit movement in execution mode
  useEffect(() => {
    if (simulationMode === 'execution') {
      const interval = setInterval(() => {
        // This would normally update the missionData state
        // For demo purposes, we'll just log the movement
        console.log('Units moving in execution mode...');
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [simulationMode]);

  const handleMarkerClick = (unitType, unitData) => {
    setSelectedUnit({ type: unitType, data: unitData });
  };

  const toggleOverlay = (overlayType) => {
    switch (overlayType) {
      case 'missionArea':
        setShowMissionArea(!showMissionArea);
        break;
      case 'geofence':
        setShowGeofence(!showGeofence);
        break;
      case 'alertRadius':
        setShowAlertRadius(!showAlertRadius);
        break;
      default:
        break;
    }
  };

  const getStatusColorClass = (status) => {
    switch (status) {
      case 'normal': return 'text-status-safe';
      case 'injured': return 'text-status-warning';
      case 'critical': return 'text-status-critical';
      default: return 'text-status-safe';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-tactical-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-accent-cyan/20 border border-accent-cyan/30 flex items-center justify-center mb-4 animate-spin">
            <Shield className="w-8 h-8 text-accent-cyan" />
          </div>
          <p className="text-tactical-100">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-tactical-900 flex flex-col">
      <header className="h-14 bg-navy-900 border-b border-panel-border flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
              <Shield className="w-5 h-5 text-tactical-900" />
            </div>
            <span className="text-lg font-bold tracking-wider text-gray-100">TSA</span>
          </div>
          
          <button className="p-2 hover:bg-tactical-700 rounded transition-colors">
            <Menu className="w-5 h-5 text-tactical-100" />
          </button>
          
          {/* Mission Info for Leaders */}
          {userRole === 'LEADER' && activeMission && (
            <div className="hidden md:flex items-center gap-4 bg-tactical-700/50 px-3 py-1 rounded-lg border border-panel-border">
              <div className="text-sm">
                <span className="text-tactical-100">Mission:</span>
                <span className="text-gray-100 font-medium ml-1">{activeMission.missionName}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-status-safe animate-pulse"></div>
                <span className="text-sm text-status-safe font-medium">ACTIVE</span>
              </div>
              <div className="text-sm font-mono text-gray-100">
                {formatTime(missionTimer)}
              </div>
            </div>
          )}
        </div>

        <h1 className="text-lg font-semibold text-gray-100 hidden md:block">
          {userRole === 'LEADER' 
            ? activeMission 
              ? 'Mission Command Dashboard' 
              : 'Tactical Situational Awareness Dashboard'
            : 'Soldier Mission Dashboard'}
        </h1>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-sm text-tactical-100 font-mono">
            {currentTime.toLocaleTimeString()}
          </div>
          
          <button className="relative p-2 hover:bg-tactical-700 rounded transition-colors">
            <Bell className="w-5 h-5 text-tactical-100" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-status-critical rounded-full" />
          </button>
          
          <button className="p-2 hover:bg-tactical-700 rounded transition-colors">
            <User className="w-5 h-5 text-tactical-100" />
          </button>
          
          <button className="p-2 hover:bg-tactical-700 rounded transition-colors">
            <Settings className="w-5 h-5 text-tactical-100" />
          </button>
          
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-tactical-700 rounded transition-colors"
          >
            <LogOut className="w-5 h-5 text-tactical-100" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-3 overflow-auto">
        {/* Mission Creation Prompt for Leaders */}
        {userRole === 'LEADER' && !activeMission && (
          <div className="mb-4 panel p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-100 mb-1">No Active Mission</h2>
                <p className="text-tactical-200 text-sm">Create a new mission to begin tactical operations</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCreateMission}
                className="px-4 py-2 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-medium rounded-lg flex items-center gap-2 hover:shadow-glow-cyan transition-all"
              >
                <Shield className="w-4 h-4" />
                Create Mission
              </motion.button>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-12 gap-3 h-full min-h-[calc(100vh-80px)]">
          <div className="col-span-12 lg:col-span-3 xl:col-span-2 flex flex-col gap-3">
            <UnitHealthPanel selectedSoldiers={activeMission?.selectedSoldiers || null} />
            <VehicleStatusPanel />
          </div>

          <div className="col-span-12 lg:col-span-6 xl:col-span-7 flex flex-col gap-3">
            <div className="flex-1 min-h-[400px] panel relative">
              {/* Map Toggle Button */}
              <div className="absolute top-3 right-3 z-20">
                <button
                  onClick={() => setUseFallbackMap(!useFallbackMap)}
                  className="px-3 py-1 bg-tactical-800/80 backdrop-blur-sm rounded-lg text-xs text-gray-100 border border-panel-border hover:bg-tactical-700 transition-colors"
                >
                  {useFallbackMap ? 'Real Map' : 'Fallback Map' }
                </button>
              </div>
              <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap gap-2">
                {/* Mode Toggle */}
                <div className="flex bg-tactical-800/80 backdrop-blur-sm rounded-lg p-1 border border-panel-border">
                  <button
                    onClick={() => setSimulationMode('planning')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                      simulationMode === 'planning' 
                        ? 'bg-accent-cyan text-tactical-900' 
                        : 'text-tactical-200 hover:bg-tactical-700'
                    }`}
                  >
                    PLANNING
                  </button>
                  <button
                    onClick={() => setSimulationMode('execution')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                      simulationMode === 'execution' 
                        ? 'bg-green-500 text-tactical-900' 
                        : 'text-tactical-200 hover:bg-tactical-700'
                    }`}
                  >
                    EXECUTION
                  </button>
                </div>
                
                {/* Overlay Controls */}
                <div className="flex bg-tactical-800/80 backdrop-blur-sm rounded-lg p-1 border border-panel-border">
                  <button
                    onClick={() => toggleOverlay('missionArea')}
                    className={`p-1.5 rounded text-xs ${showMissionArea ? 'text-blue-400 bg-blue-900/30' : 'text-tactical-400'}`}
                    title="Toggle Mission Area"
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => toggleOverlay('geofence')}
                    className={`p-1.5 rounded text-xs ${showGeofence ? 'text-white bg-gray-700/50' : 'text-tactical-400'}`}
                    title="Toggle Geofence"
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => toggleOverlay('alertRadius')}
                    className={`p-1.5 rounded text-xs ${showAlertRadius ? 'text-red-400 bg-red-900/30' : 'text-tactical-400'}`}
                    title="Toggle Alert Radius"
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                </div>
              </div>
              
              {useFallbackMap ? (
                <FallbackTacticalMap
                  missionCode={activeMission?.missionId || "default"}
                  missionData={activeMission}
                  onSoldierSelect={handleMarkerClick}
                  showControls={true}
                />
              ) : (
                <RealTimeTacticalMap
                  missionCode={activeMission?.missionId || "default"}
                  missionData={activeMission}
                  onSoldierSelect={handleMarkerClick}
                  showControls={true}
                />
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <GeofenceAlert />
              <RecommendedActions />
            </div>
            
            <IncidentTimelinePanel />
          </div>

          <div className="col-span-12 lg:col-span-3 flex flex-col gap-3">
            {/* Selected Unit Panel */}
            {selectedUnit && (
              <div className="panel p-3">
                <h3 className="text-sm font-bold text-gray-100 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent-cyan"></div>
                  SELECTED UNIT
                </h3>
                <div className="bg-tactical-800/50 rounded-lg p-3 mb-2">
                  <div className="text-xs text-tactical-200 mb-1">
                    {selectedUnit.type.toUpperCase()} {selectedUnit.data.id}
                  </div>
                  <div className="text-sm font-medium text-gray-100">
                    {selectedUnit.type === 'soldier' && (
                      <>
                        <div>Status: <span className={`font-bold ${getStatusColorClass(selectedUnit.data.status)}`}>
                          {selectedUnit.data.status.toUpperCase()}
                        </span></div>
                        <div className="mt-1 text-xs text-tactical-300">
                          Position: {selectedUnit.data.lat.toFixed(4)}, {selectedUnit.data.lng.toFixed(4)}
                        </div>
                      </>
                    )}
                    {selectedUnit.type === 'tank' && (
                      <>
                        <div>Type: {selectedUnit.data.type}</div>
                        <div className="mt-1 text-xs text-tactical-300">
                          Position: {selectedUnit.data.lat.toFixed(4)}, {selectedUnit.data.lng.toFixed(4)}
                        </div>
                      </>
                    )}
                    {selectedUnit.type === 'drone' && (
                      <>
                        <div>Model: {selectedUnit.data.model}</div>
                        <div className="mt-1 text-xs text-tactical-300">
                          Detection Range: {selectedUnit.data.detectionRadius}m
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedUnit(null)}
                  className="w-full py-1.5 text-xs bg-tactical-700 hover:bg-tactical-600 text-tactical-200 rounded transition-colors"
                >
                  CLEAR SELECTION
                </button>
              </div>
            )}
            
            <ThreatAlertsPanel />
            <IncidentReportsPanel />
          </div>
        </div>
      </main>
    </div>
  )
}
