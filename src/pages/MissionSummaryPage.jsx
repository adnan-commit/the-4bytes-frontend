import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, AlertTriangle, XCircle, Target, Clock, User, Shield, RotateCcw } from 'lucide-react'

const MissionSummaryPage = () => {
  const navigate = useNavigate()
  const [missionResults, setMissionResults] = useState(null)

  useEffect(() => {
    const storedResults = localStorage.getItem('completedMission')
    if (storedResults) {
      setMissionResults(JSON.parse(storedResults))
    } else {
      navigate('/create-mission')
    }
  }, [navigate])

  const handleNewMission = () => {
    localStorage.removeItem('completedMission')
    navigate('/create-mission')
  }

  if (!missionResults) {
    return (
      <div className="min-h-screen bg-tactical-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-cyan mx-auto mb-4"></div>
          <p className="text-tactical-200">Loading mission results...</p>
        </div>
      </div>
    )
  }

  const safeCount = missionResults.finalSoldierStatus?.filter(s => s.status === 'safe').length || 0
  const warningCount = missionResults.finalSoldierStatus?.filter(s => s.status === 'warning').length || 0
  const criticalCount = missionResults.finalSoldierStatus?.filter(s => s.status === 'critical').length || 0
  const totalCount = missionResults.finalSoldierStatus?.length || 0

  return (
    <div className="min-h-screen bg-tactical-900 text-gray-100">
      {/* Header */}
      <div className="bg-tactical-800 border-b border-panel-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-status-safe to-accent-emerald flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-tactical-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-100">MISSION COMPLETE</h1>
              <p className="text-sm text-tactical-200">Mission Summary Report</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-status-safe"></div>
            <span className="text-sm font-medium text-gray-100">COMPLETED</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Mission Overview Card */}
        <div className="panel p-8 mb-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-status-safe/20 border border-status-safe flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-status-safe" />
            </div>
            <h2 className="text-2xl font-bold text-gray-100 mb-2">{missionResults.missionName}</h2>
            <p className="text-tactical-200">{missionResults.missionId}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-tactical-700/30 rounded-lg">
              <Clock className="w-8 h-8 text-accent-cyan mx-auto mb-2" />
              <p className="text-sm text-tactical-200">Duration</p>
              <p className="text-lg font-mono font-bold text-gray-100">
                {Math.floor(missionResults.duration / 3600)}h {(Math.floor(missionResults.duration / 60) % 60)}m {missionResults.duration % 60}s
              </p>
            </div>
            
            <div className="text-center p-4 bg-tactical-700/30 rounded-lg">
              <User className="w-8 h-8 text-accent-cyan mx-auto mb-2" />
              <p className="text-sm text-tactical-200">Soldiers Assigned</p>
              <p className="text-lg font-bold text-gray-100">{totalCount}</p>
            </div>
            
            <div className="text-center p-4 bg-tactical-700/30 rounded-lg">
              <Target className="w-8 h-8 text-accent-cyan mx-auto mb-2" />
              <p className="text-sm text-tactical-200">Status</p>
              <p className="text-lg font-bold text-status-safe">SUCCESS</p>
            </div>
          </div>
        </div>

        {/* Soldier Status Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Safe Soldiers */}
          <div className="panel p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-status-safe/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-status-safe" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-100">Safe</h3>
                <p className="text-sm text-tactical-200">{safeCount} soldiers</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {missionResults.finalSoldierStatus?.filter(s => s.status === 'safe').map((soldier) => (
                <div key={soldier.id} className="flex items-center justify-between p-2 bg-status-safe/10 rounded">
                  <span className="text-sm font-medium text-gray-100">{soldier.name}</span>
                  <CheckCircle className="w-4 h-4 text-status-safe" />
                </div>
              ))}
            </div>
          </div>

          {/* Warning Soldiers */}
          <div className="panel p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-status-warning/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-status-warning" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-100">Warning</h3>
                <p className="text-sm text-tactical-200">{warningCount} soldiers</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {missionResults.finalSoldierStatus?.filter(s => s.status === 'warning').map((soldier) => (
                <div key={soldier.id} className="flex items-center justify-between p-2 bg-status-warning/10 rounded">
                  <span className="text-sm font-medium text-gray-100">{soldier.name}</span>
                  <AlertTriangle className="w-4 h-4 text-status-warning" />
                </div>
              ))}
            </div>
          </div>

          {/* Critical Soldiers */}
          <div className="panel p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-status-critical/20 flex items-center justify-center">
                <XCircle className="w-6 h-6 text-status-critical" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-100">Critical</h3>
                <p className="text-sm text-tactical-200">{criticalCount} soldiers</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {missionResults.finalSoldierStatus?.filter(s => s.status === 'critical').map((soldier) => (
                <div key={soldier.id} className="flex items-center justify-between p-2 bg-status-critical/10 rounded">
                  <span className="text-sm font-medium text-gray-100">{soldier.name}</span>
                  <XCircle className="w-4 h-4 text-status-critical" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Soldier Data */}
        <div className="panel p-6">
          <h3 className="text-xl font-bold text-gray-100 mb-6">Final Soldier Status</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-panel-border">
                  <th className="text-left py-3 px-4 text-tactical-200 font-medium">Soldier</th>
                  <th className="text-left py-3 px-4 text-tactical-200 font-medium">Code</th>
                  <th className="text-left py-3 px-4 text-tactical-200 font-medium">Final Heart Rate</th>
                  <th className="text-left py-3 px-4 text-tactical-200 font-medium">Final Temperature</th>
                  <th className="text-left py-3 px-4 text-tactical-200 font-medium">Final Battery</th>
                  <th className="text-left py-3 px-4 text-tactical-200 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {missionResults.finalSoldierStatus?.map((soldier, index) => (
                  <motion.tr 
                    key={soldier.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-panel-border/50 hover:bg-tactical-700/30"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{soldier.avatar}</span>
                        <span className="font-medium text-gray-100">{soldier.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-tactical-200">{soldier.code}</td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${soldier.heartRate > 100 ? 'text-status-warning' : 'text-gray-200'}`}>
                        {soldier.heartRate} BPM
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${parseFloat(soldier.temperature) > 38 ? 'text-status-warning' : 'text-gray-200'}`}>
                        {soldier.temperature}°C
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${soldier.battery < 30 ? 'text-status-critical' : 'text-gray-200'}`}>
                        {soldier.battery}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        soldier.status === 'safe' ? 'bg-status-safe/20 text-status-safe' :
                        soldier.status === 'warning' ? 'bg-status-warning/20 text-status-warning' :
                        'bg-status-critical/20 text-status-critical'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          soldier.status === 'safe' ? 'bg-status-safe' :
                          soldier.status === 'warning' ? 'bg-status-warning' :
                          'bg-status-critical'
                        }`}></div>
                        {soldier.status.toUpperCase()}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNewMission}
            className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-semibold rounded-lg flex items-center gap-2 hover:shadow-glow-cyan transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Create New Mission
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default MissionSummaryPage