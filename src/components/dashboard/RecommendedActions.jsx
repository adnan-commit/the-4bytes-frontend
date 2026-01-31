import { motion } from 'framer-motion'
import { Lightbulb, Check } from 'lucide-react'

export default function RecommendedActions() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="panel p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-status-safe/20 border border-status-safe/30 flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-5 h-5 text-status-safe" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-gray-100 mb-2">Recommended Actions</h3>
          <div className="flex items-center gap-2 text-sm text-status-safe">
            <Check className="w-4 h-4" />
            <span>Deploy Cover and Administer Aid to Bravo 2</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
