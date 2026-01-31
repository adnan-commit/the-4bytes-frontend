import { motion } from 'framer-motion'
import { AlertTriangle, MapPin } from 'lucide-react'

export default function GeofenceAlert() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="panel p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-status-critical/20 border border-status-critical/30 flex items-center justify-center flex-shrink-0">
          <MapPin className="w-5 h-5 text-status-critical" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-status-critical" />
            <h3 className="text-sm font-semibold text-status-critical">Geofence Breach</h3>
          </div>
          <p className="text-sm text-gray-200 font-medium">Bravo 2 <span className="text-tactical-100">Exited Zone Delta</span></p>
        </div>
      </div>
    </motion.div>
  )
}
