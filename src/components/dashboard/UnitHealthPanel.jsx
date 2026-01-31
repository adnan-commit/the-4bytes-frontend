import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, Heart, Thermometer, Battery, MapPin, User, Shield } from 'lucide-react'
import SoldierModal from './SoldierModal'

const allSoldiers = [
  { id: '1', name: 'Alpha 1', rank: 'SGT', callsign: 'Alpha 1', coordinates: '125.4, 98.7', heartRate: 72, temperature: 36.8, battery: 80, status: 'safe', avatar: '🎖️', available: true },
  { id: '2', name: 'Bravo 2', rank: 'CPL', callsign: 'Bravo 2', coordinates: '124.8, 98.2', heartRate: 110, temperature: 38.5, battery: 25, status: 'warning', avatar: '🎖️', available: true },
  { id: '3', name: 'Charlie 3', rank: 'PVT', callsign: 'Charlie 3', coordinates: '126.1, 99.0', heartRate: 65, temperature: 37.0, battery: 60, status: 'safe', avatar: '🎖️', available: true },
  { id: '4', name: 'Delta 4', rank: 'SGT', callsign: 'Delta 4', coordinates: '127.2, 97.5', heartRate: 88, temperature: 37.2, battery: 90, status: 'safe', avatar: '🎖️', available: true },
  { id: '5', name: 'Echo 5', rank: 'CPL', callsign: 'Echo 5', coordinates: '123.9, 99.3', heartRate: 95, temperature: 37.8, battery: 45, status: 'warning', avatar: '🎖️', available: true },
  { id: '6', name: 'Foxtrot 6', rank: 'PVT', callsign: 'Foxtrot 6', coordinates: '128.1, 96.8', heartRate: 75, temperature: 36.9, battery: 75, status: 'safe', avatar: '🎖️', available: true },
  { id: '7', name: 'Golf 7', rank: 'SGT', callsign: 'Golf 7', coordinates: '122.5, 100.1', heartRate: 102, temperature: 38.1, battery: 30, status: 'warning', avatar: '🎖️', available: true },
  { id: '8', name: 'Hotel 8', rank: 'CPL', callsign: 'Hotel 8', coordinates: '129.3, 95.7', heartRate: 68, temperature: 37.0, battery: 85, status: 'safe', avatar: '🎖️', available: true },
  { id: '9', name: 'India 9', rank: 'PVT', callsign: 'India 9', coordinates: '121.8, 101.2', heartRate: 92, temperature: 37.5, battery: 55, status: 'warning', avatar: '🎖️', available: true },
]

const statusColors = { 
  safe: 'border-status-safe', 
  warning: 'border-status-warning', 
  critical: 'border-status-critical' 
}

const statusBg = { 
  safe: 'bg-status-safe', 
  warning: 'bg-status-warning', 
  critical: 'bg-status-critical' 
}

export default function UnitHealthPanel({ selectedSoldiers = null }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSoldier, setSelectedSoldier] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filter soldiers based on mission selection
  const soldiers = useMemo(() => {
    if (selectedSoldiers && selectedSoldiers.length > 0) {
      // Show only selected soldiers for active mission
      return allSoldiers.filter(soldier => selectedSoldiers.includes(soldier.id))
    }
    // Show all available soldiers when no mission is active
    return allSoldiers
  }, [selectedSoldiers])

  const filteredSoldiers = useMemo(() => {
    return soldiers.filter(soldier => 
      soldier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      soldier.callsign.toLowerCase().includes(searchTerm.toLowerCase()) ||
      soldier.rank.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm, soldiers])

  const openModal = (soldier) => {
    setSelectedSoldier(soldier)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedSoldier(null)
  }

  return (
    <div className="panel flex-1 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-panel-border">
        <h2 className="text-sm font-semibold text-gray-100">Unit Health Status</h2>
        <div className="text-xs text-tactical-200">
          {filteredSoldiers.length}/{soldiers.length} soldiers
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-3 border-b border-panel-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tactical-200" />
          <input
            type="text"
            placeholder="Search soldiers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 text-sm focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan transition-all"
          />
        </div>
      </div>

      {/* Soldiers List - Fixed height with scroll */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2" style={{ maxHeight: '400px' }}>
        <AnimatePresence>
          {filteredSoldiers.map((soldier) => (
            <motion.div 
              key={soldier.id} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="rounded-lg bg-tactical-700/50 border border-panel-border hover:border-panel-border-glow transition-all"
            >
              {/* Main Soldier Card */}
              <div 
                className={`p-3 border-l-4 ${statusColors[soldier.status]} cursor-pointer hover:bg-tactical-600/50 transition-colors`}
                onClick={() => openModal(soldier)}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-10 h-10 rounded-lg bg-tactical-600 flex items-center justify-center text-lg border-2 ${statusColors[soldier.status]}`}>
                      {soldier.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-100 text-sm">{soldier.name}</span>
                        <span className={`w-2 h-2 rounded-full ${statusBg[soldier.status]}`} />
                      </div>
                    </div>
                    <ChevronDown className="w-4 h-4 text-tactical-200" />
                  </div>
                  <div className="flex justify-between">
                    <div className="flex items-center gap-1 text-xs">
                      <Heart className={`w-3 h-3 ${soldier.heartRate > 100 ? 'text-status-warning' : 'text-status-safe'}`} />
                      <span className={`${soldier.heartRate > 100 ? 'text-status-warning' : 'text-gray-200'}`}>{soldier.heartRate}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <Thermometer className={`w-3 h-3 ${soldier.temperature > 38 ? 'text-status-warning' : 'text-accent-cyan'}`} />
                      <span className={`${soldier.temperature > 38 ? 'text-status-warning' : 'text-gray-200'}`}>{soldier.temperature}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <Battery className={`w-3 h-3 ${soldier.battery < 30 ? 'text-status-critical' : 'text-status-safe'}`} />
                      <span className={`${soldier.battery < 30 ? 'text-status-critical' : 'text-gray-200'}`}>{soldier.battery}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredSoldiers.length === 0 && (
          <div className="text-center py-8 text-tactical-200">
            <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No soldiers found</p>
          </div>
        )}
      </div>
      
      {/* Soldier Modal */}
      <SoldierModal 
        soldier={selectedSoldier} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </div>
  )
}
