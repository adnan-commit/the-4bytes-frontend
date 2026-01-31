import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Shield, MapPin, Heart, Thermometer, Battery } from 'lucide-react'

const SoldierModal = ({ soldier, isOpen, onClose }) => {
  if (!soldier || !isOpen) return null

  const getBatteryColor = (level) => {
    if (level >= 70) return 'text-status-safe'
    if (level >= 30) return 'text-status-warning'
    return 'text-status-critical'
  }

  const getHeartRateColor = (rate) => {
    if (rate >= 60 && rate <= 100) return 'text-status-safe'
    return 'text-status-warning'
  }

  const getTempColor = (temp) => {
    if (temp >= 36 && temp <= 38) return 'text-accent-cyan'
    return 'text-status-warning'
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-md z-40"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-tactical-800 border border-panel-border rounded-xl w-full max-w-md overflow-hidden shadow-2xl shadow-tactical-900/50 relative">
              {/* Modal Header */}
              <div className="bg-tactical-700 px-6 py-4 border-b border-panel-border flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-100 flex items-center gap-2">
                  <User className="w-5 h-5 text-accent-cyan" />
                  Soldier Details
                </h2>
                <button 
                  onClick={onClose}
                  className="p-1 hover:bg-tactical-600 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-tactical-200 hover:text-gray-100" />
                </button>
              </div>
              
              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Soldier Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg bg-tactical-600 flex items-center justify-center text-xl border-2 ${soldier.status === 'safe' ? 'border-status-safe' : soldier.status === 'warning' ? 'border-status-warning' : 'border-status-critical'}`}>
                      {soldier.avatar}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-100">{soldier.name}</h3>
                      <p className="text-gray-200">{soldier.rank} • {soldier.callsign}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-tactical-700/50 rounded-lg p-3">
                      <Shield className="w-5 h-5 text-accent-cyan mb-2" />
                      <p className="text-xs text-tactical-200">Unit</p>
                      <p className="text-gray-100 font-medium">{soldier.callsign.split(' ')[0]} Team</p>
                    </div>
                    
                    <div className="bg-tactical-700/50 rounded-lg p-3">
                      <MapPin className="w-5 h-5 text-status-safe mb-2" />
                      <p className="text-xs text-tactical-200">Status</p>
                      <p className="text-gray-100 font-medium">{soldier.available ? 'Available' : 'On Mission'}</p>
                    </div>
                  </div>
                </div>
                
                {/* Health Metrics */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-100 border-b border-panel-border pb-2 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-status-safe" />
                    Health Metrics
                  </h4>
                  
                  {/* Heart Rate */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <Heart className={`w-5 h-5 ${getHeartRateColor(soldier.heartRate)}`} />
                        <span className="text-gray-200">Heart Rate</span>
                      </div>
                      <span className={`font-bold text-lg ${getHeartRateColor(soldier.heartRate)}`}>
                        {soldier.heartRate} BPM
                      </span>
                    </div>
                    <div className="w-full bg-tactical-600 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${soldier.heartRate > 100 ? 'bg-status-warning' : 'bg-status-safe'} transition-all duration-500`}
                        style={{ width: `${Math.min(100, soldier.heartRate)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Temperature */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <Thermometer className={`w-5 h-5 ${getTempColor(soldier.temperature)}`} />
                        <span className="text-gray-200">Temperature</span>
                      </div>
                      <span className={`font-bold text-lg ${getTempColor(soldier.temperature)}`}>
                        {soldier.temperature}°C
                      </span>
                    </div>
                    <div className="w-full bg-tactical-600 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${soldier.temperature > 38 ? 'bg-status-warning' : 'bg-accent-cyan'} transition-all duration-500`}
                        style={{ width: `${Math.min(100, soldier.temperature * 3)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Battery */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <Battery className={`w-5 h-5 ${getBatteryColor(soldier.battery)}`} />
                        <span className="text-gray-200">Battery Level</span>
                      </div>
                      <span className={`font-bold text-lg ${getBatteryColor(soldier.battery)}`}>
                        {soldier.battery}%
                      </span>
                    </div>
                    <div className="w-full bg-tactical-600 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${soldier.battery < 30 ? 'bg-status-critical' : 'bg-status-safe'} transition-all duration-500`}
                        style={{ width: `${soldier.battery}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                {/* Location */}
                <div className="bg-tactical-700/50 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-accent-cyan mt-0.5 flex-shrink-0" />
                    <div>
                      <h5 className="text-gray-100 font-medium mb-1">Current Location</h5>
                      <p className="text-gray-200 text-sm font-mono">{soldier.coordinates}</p>
                      <p className="text-xs text-tactical-200 mt-1">Live GPS coordinates</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default SoldierModal