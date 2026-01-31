import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

const incidents = [
  { id: '1', time: '12:45', title: 'Wounded Soldier Bravo 2', type: 'wounded', icon: '🩹' },
  { id: '2', time: '11:30', title: 'Drone Encounter', type: 'drone', icon: '✈️' },
  { id: '3', time: '10:50', title: 'Suspicious Activity SE Sector', type: 'activity', icon: '👁️' }
]

export default function IncidentTimelinePanel() {
  return (
    <div className="panel">
      <div className="flex items-center justify-between p-3 border-b border-panel-border">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-accent-cyan" />
          <h2 className="text-sm font-semibold text-gray-100">Incident Timeline</h2>
        </div>
      </div>

      <div className="p-3 overflow-x-auto">
        <div className="flex items-center gap-6 min-w-max">
          {incidents.map((incident, index) => (
            <motion.div key={incident.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${incident.type === 'wounded' ? 'bg-status-critical' : incident.type === 'drone' ? 'bg-status-warning' : 'bg-status-info'}`} />
                <span className="text-xs text-accent-cyan font-mono mt-1">{incident.time}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-tactical-700/50 border border-panel-border">
                <span className="text-lg">{incident.icon}</span>
                <span className="text-sm text-gray-200">{incident.title}</span>
              </div>
              {index < incidents.length - 1 && <div className="w-8 h-px bg-tactical-400/50" />}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
