import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Shield, MapPin, Calendar, Clock, Target, ArrowLeft, Play, AlertCircle, CheckCircle } from 'lucide-react'

const MissionPlanningPage = () => {
  const navigate = useNavigate()
  
  // Get mission data from localStorage
  const [missionData, setMissionData] = useState(null)
  const [selectedSoldiers, setSelectedSoldiers] = useState([])
  
  // Dummy soldier data
  const [soldiers] = useState([
    { id: '1', name: 'Alpha 1', code: 'SGT-A1', rank: 'SGT', status: 'AVAILABLE' },
    { id: '2', name: 'Bravo 2', code: 'CPL-B2', rank: 'CPL', status: 'ACTIVE' },
    { id: '3', name: 'Charlie 3', code: 'PVT-C3', rank: 'PVT', status: 'AVAILABLE' },
    { id: '4', name: 'Delta 4', code: 'SGT-D4', rank: 'SGT', status: 'UNAVAILABLE' },
    { id: '5', name: 'Echo 5', code: 'CPL-E5', rank: 'CPL', status: 'AVAILABLE' },
    { id: '6', name: 'Foxtrot 6', code: 'PVT-F6', rank: 'PVT', status: 'AVAILABLE' },
    { id: '7', name: 'Golf 7', code: 'SGT-G7', rank: 'SGT', status: 'ACTIVE' },
    { id: '8', name: 'Hotel 8', code: 'CPL-H8', rank: 'CPL', status: 'AVAILABLE' }
  ])

  useEffect(() => {
    const storedMission = localStorage.getItem('currentMission')
    if (storedMission) {
      setMissionData(JSON.parse(storedMission))
    } else {
      // Redirect to create mission if no mission data
      navigate('/create-mission')
    }
  }, [navigate])

  const getStatusColor = (status) => {
    switch (status) {
      case 'AVAILABLE': return 'bg-status-safe/20 text-status-safe border-status-safe/30'
      case 'ACTIVE': return 'bg-status-warning/20 text-status-warning border-status-warning/30'
      case 'UNAVAILABLE': return 'bg-status-critical/20 text-status-critical border-status-critical/30'
      default: return 'bg-tactical-700/50 text-tactical-200 border-panel-border'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'AVAILABLE': return <CheckCircle className="w-4 h-4" />
      case 'ACTIVE': 
      case 'UNAVAILABLE': return <AlertCircle className="w-4 h-4" />
      default: return null
    }
  }

  const handleSoldierSelection = (soldierId) => {
    const soldier = soldiers.find(s => s.id === soldierId)
    if (soldier.status === 'AVAILABLE') {
      setSelectedSoldiers(prev => 
        prev.includes(soldierId) 
          ? prev.filter(id => id !== soldierId)
          : [...prev, soldierId]
      )
    }
  }

  const handleStartMission = () => {
    if (selectedSoldiers.length > 0 && missionData) {
      // Update mission status to ACTIVE
      const activeMission = {
        ...missionData,
        status: 'ACTIVE',
        selectedSoldiers: selectedSoldiers,
        startTime: new Date().toISOString()
      }
      
      localStorage.setItem('activeMission', JSON.stringify(activeMission))
      navigate('/dashboard')
    }
  }

  const handleBackToEdit = () => {
    navigate('/create-mission')
  }

  if (!missionData) {
    return (
      <div className="min-h-screen bg-tactical-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-cyan mx-auto mb-4"></div>
          <p className="text-tactical-200">Loading mission data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-tactical-900 text-gray-100">
      {/* Header */}
      <div className="bg-tactical-800 border-b border-panel-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
              <Target className="w-6 h-6 text-tactical-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-100">MISSION PLANNING</h1>
              <p className="text-sm text-tactical-200">Assign Soldiers & Finalize Mission</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-100">{missionData.missionName}</p>
              <p className="text-xs text-tactical-200">{missionData.missionId}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-status-warning animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mission Overview */}
          <div className="lg:col-span-1">
            <div className="panel p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-accent-cyan" />
                Mission Overview
              </h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-tactical-200">Mission Name</p>
                  <p className="text-gray-100 font-medium">{missionData.missionName}</p>
                </div>
                
                <div>
                  <p className="text-sm text-tactical-200">Mission ID</p>
                  <p className="text-gray-100 font-mono">{missionData.missionId}</p>
                </div>
                
                <div>
                  <p className="text-sm text-tactical-200">Timeline</p>
                  <div className="text-gray-100">
                    <p className="text-sm">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      {missionData.startDate} to {missionData.endDate}
                    </p>
                    <p className="text-sm">
                      <Clock className="w-4 h-4 inline mr-1" />
                      {missionData.startTime} - {missionData.endTime}
                    </p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-tactical-200">Status</p>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-status-warning/20 text-status-warning text-xs rounded-full">
                    <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse"></div>
                    PLANNED
                  </span>
                </div>
              </div>
            </div>

            {/* Mission Area Preview */}
            <div className="panel p-6">
              <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent-cyan" />
                Mission Area
              </h2>
              
              <div className="bg-tactical-700/30 border border-panel-border rounded-lg h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-tactical-400 mx-auto mb-2" />
                  <p className="text-tactical-200 text-sm">
                    Mission Area Preview
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Soldier Selection */}
          <div className="lg:col-span-2">
            <div className="panel p-6">
              <h2 className="text-xl font-bold text-gray-100 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-accent-cyan" />
                Soldier Assignment
              </h2>
              
              <div className="mb-4">
                <p className="text-tactical-200 text-sm">
                  Select available soldiers for this mission ({selectedSoldiers.length} selected)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {soldiers.map((soldier) => (
                  <motion.div
                    key={soldier.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${
                      soldier.status === 'AVAILABLE'
                        ? selectedSoldiers.includes(soldier.id)
                          ? 'border-accent-cyan bg-accent-cyan/10'
                          : 'border-panel-border hover:border-accent-cyan/50 hover:bg-tactical-700/30'
                        : 'border-panel-border opacity-60 cursor-not-allowed'
                    }`}
                    onClick={() => handleSoldierSelection(soldier.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-100">{soldier.name}</h3>
                          {getStatusIcon(soldier.status)}
                        </div>
                        <p className="text-sm text-tactical-200 mb-1">{soldier.code}</p>
                        <p className="text-xs text-tactical-300">{soldier.rank}</p>
                      </div>
                      
                      <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(soldier.status)}`}>
                        {soldier.status}
                      </div>
                    </div>
                    
                    {soldier.status !== 'AVAILABLE' && (
                      <div className="mt-2 text-xs text-tactical-300">
                        {soldier.status === 'ACTIVE' ? 'Currently on another mission' : 'Unavailable for assignment'}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-between">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBackToEdit}
            className="px-6 py-3 bg-tactical-700 hover:bg-tactical-600 text-gray-200 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Edit Mission
          </motion.button>
          
          <motion.button
            whileHover={{ scale: selectedSoldiers.length > 0 ? 1.02 : 1 }}
            whileTap={{ scale: selectedSoldiers.length > 0 ? 0.98 : 1 }}
            onClick={handleStartMission}
            disabled={selectedSoldiers.length === 0}
            className={`px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all ${
              selectedSoldiers.length > 0
                ? 'bg-gradient-to-r from-status-safe to-accent-emerald text-tactical-900 hover:shadow-glow-green'
                : 'bg-tactical-700 text-tactical-400 cursor-not-allowed'
            }`}
          >
            <Play className="w-5 h-5" />
            Start Mission
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default MissionPlanningPage