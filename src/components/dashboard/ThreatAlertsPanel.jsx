import { motion } from 'framer-motion'
import { MoreHorizontal, AlertTriangle, AlertCircle, Info, Shield } from 'lucide-react'

const threats = [
  { id: '1', title: 'Drone Detected', location: '250m NW', severity: 'high', status: 'active' },
  { id: '2', title: 'Suspicious Vehicle', location: '130m SE', severity: 'medium', status: 'investigating' },
  { id: '3', title: 'Gunfire Detected', location: '200m E', severity: 'high', status: 'active' },
  { id: '4', title: 'Perimeter Breach', location: 'Zone Delta', severity: 'low', status: 'investigating' }
]

const severityConfig = {
  high: { bg: 'bg-status-critical/20', border: 'border-status-critical/50', text: 'text-status-critical', badge: 'bg-status-critical', icon: AlertTriangle },
  medium: { bg: 'bg-status-warning/20', border: 'border-status-warning/50', text: 'text-status-warning', badge: 'bg-orange-500', icon: AlertCircle },
  low: { bg: 'bg-status-info/20', border: 'border-status-info/50', text: 'text-status-info', badge: 'bg-status-info', icon: Info }
}

const statusLabels = { active: { text: 'Active', color: 'text-status-critical' }, investigating: { text: 'Monitor', color: 'text-status-warning' }, resolved: { text: 'Resolved', color: 'text-status-safe' } }

export default function ThreatAlertsPanel() {
  return (
    <div className="panel flex flex-col h-fit max-h-[350px]">
      <div className="flex items-center justify-between p-3 border-b border-panel-border">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-status-critical" />
          <h2 className="text-sm font-semibold text-gray-100">Threat Alerts</h2>
        </div>
        <button className="p-1 hover:bg-tactical-600 rounded transition-colors"><MoreHorizontal className="w-4 h-4 text-tactical-100" /></button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {threats.map((threat, index) => {
          const config = severityConfig[threat.severity]
          const Icon = config.icon
          const statusInfo = statusLabels[threat.status]
          
          return (
            <motion.div key={threat.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className={`p-3 rounded-lg ${config.bg} border ${config.border} hover:bg-opacity-30 transition-colors cursor-pointer`}>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-4 h-4 ${config.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-gray-100 truncate">{threat.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${config.badge} text-white`}>{threat.severity === 'high' ? 'High' : threat.severity === 'medium' ? 'Medium' : 'Low'}</span>
                  </div>
                  <p className={`text-xs ${config.text} mt-0.5`}>{threat.severity.toUpperCase()} - {statusInfo.text}</p>
                  <p className="text-xs text-tactical-200 mt-1">{threat.location}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
