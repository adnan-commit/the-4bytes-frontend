import { motion } from 'framer-motion'
import { Fuel, Package } from 'lucide-react'

const vehicles = [
  { id: '1', name: 'Tank 01', type: 'tank', fuel: 60, ammo: 120, status: 'operational' },
  { id: '2', name: 'Jet 02', type: 'jet', fuel: 75, missiles: 8, status: 'deployed' }
]

export default function VehicleStatusPanel() {
  return (
    <div className="panel flex flex-col">
      <div className="flex items-center justify-between p-3 border-b border-panel-border">
        <h2 className="text-sm font-semibold text-gray-100">Vehicle Status</h2>
      </div>

      <div className="p-2 space-y-2">
        {vehicles.map((vehicle) => (
          <motion.div key={vehicle.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="p-3 rounded-lg bg-tactical-700/50 hover:bg-tactical-600/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-12 h-10 rounded bg-tactical-600 flex items-center justify-center">
                {vehicle.type === 'tank' ? <span className="text-2xl">🚛</span> : <span className="text-2xl">✈️</span>}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-100 text-sm">{vehicle.name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-tactical-100">
                  <div className="flex items-center gap-1"><Fuel className="w-3 h-3" /><span>Fuel {vehicle.fuel}%</span></div>
                  {vehicle.ammo && <div className="flex items-center gap-1"><Package className="w-3 h-3" /><span>Ammo {vehicle.ammo}</span></div>}
                  {vehicle.missiles && <div className="flex items-center gap-1"><Package className="w-3 h-3" /><span>Missiles {vehicle.missiles}</span></div>}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
