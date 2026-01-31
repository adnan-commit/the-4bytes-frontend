import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Eye, HeartPulse, Radar, DollarSign, Gauge, AlertTriangle } from 'lucide-react'

const problems = [
  { icon: Eye, title: 'Lack of Real-Time Visibility', description: 'Leaders cannot track soldier positions during active missions', color: 'critical' },
  { icon: HeartPulse, title: 'No Centralized Health Data', description: 'Soldier health status is scattered and not readily available', color: 'warning' },
  { icon: Radar, title: 'Late Threat Detection', description: 'Drones and unknown objects are detected too late to respond', color: 'critical' },
  { icon: DollarSign, title: 'Expensive & Complex Systems', description: 'Existing defense solutions require heavy hardware investment', color: 'warning' },
  { icon: Gauge, title: 'Not Demo-Ready', description: 'Traditional systems are not suitable for quick deployments or demos', color: 'info' },
  { icon: AlertTriangle, title: 'Intelligence Leakage Risk', description: 'Uncontrolled mission browsing can compromise operational security', color: 'critical' }
]

const colorClasses = {
  critical: { bg: 'bg-status-critical/10', border: 'border-status-critical/30', icon: 'text-status-critical', glow: 'group-hover:shadow-glow-red' },
  warning: { bg: 'bg-status-warning/10', border: 'border-status-warning/30', icon: 'text-status-warning', glow: 'group-hover:shadow-glow-amber' },
  info: { bg: 'bg-status-info/10', border: 'border-status-info/30', icon: 'text-status-info', glow: 'group-hover:shadow-glow-cyan' }
}

export default function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-tactical-900 via-tactical-800 to-tactical-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-status-critical/10 border border-status-critical/30 mb-6">
            <AlertTriangle className="w-4 h-4 text-status-critical" />
            <span className="text-sm text-status-critical font-medium">The Challenge</span>
          </div>
          <h2 className="section-title text-gray-100">Challenges in Tactical Field Operations</h2>
          <p className="section-subtitle">Traditional systems fail to meet the demands of modern small-unit tactical operations</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => {
            const colors = colorClasses[problem.color]
            return (
              <motion.div key={problem.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }} className="group">
                <div className={`card h-full transition-all duration-300 ${colors.glow}`}>
                  <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-5`}>
                    <problem.icon className={`w-7 h-7 ${colors.icon}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-100 mb-2">{problem.title}</h3>
                  <p className="text-tactical-100 text-sm leading-relaxed">{problem.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
