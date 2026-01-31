import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Map, HeartPulse, Radar, MapPin, Lightbulb, FileWarning, RotateCcw, Zap } from 'lucide-react'

const features = [
  { icon: Map, title: 'Live Unit Map', description: 'Color-coded soldier positions with real-time movement tracking on tactical map', color: 'cyan' },
  { icon: HeartPulse, title: 'Health Monitoring', description: 'Heart rate, temperature, and battery status for all active soldiers', color: 'green' },
  { icon: Radar, title: 'Threat Detection', description: 'Drone and unknown object detection with severity classification', color: 'red' },
  { icon: MapPin, title: 'Geofence Breach', description: 'Automatic alerts when soldiers exit designated operational zones', color: 'amber' },
  { icon: Lightbulb, title: 'Tactical Actions', description: 'AI-powered recommended actions based on real-time situation analysis', color: 'violet' },
  { icon: FileWarning, title: 'Incident Management', description: 'Create incident reports and upload evidence during missions', color: 'orange' },
  { icon: RotateCcw, title: 'Mission Playback', description: 'Review last 5 minutes of mission activity for tactical analysis', color: 'blue' },
  { icon: Zap, title: 'Instant Alerts', description: 'Push notifications for critical events to all stakeholders', color: 'yellow' }
]

const colorMap = {
  cyan: { bg: 'bg-accent-cyan/10', border: 'border-accent-cyan/30', text: 'text-accent-cyan', glow: 'group-hover:shadow-glow-cyan' },
  green: { bg: 'bg-status-safe/10', border: 'border-status-safe/30', text: 'text-status-safe', glow: 'group-hover:shadow-glow-green' },
  red: { bg: 'bg-status-critical/10', border: 'border-status-critical/30', text: 'text-status-critical', glow: 'group-hover:shadow-glow-red' },
  amber: { bg: 'bg-status-warning/10', border: 'border-status-warning/30', text: 'text-status-warning', glow: 'group-hover:shadow-glow-amber' },
  violet: { bg: 'bg-accent-violet/10', border: 'border-accent-violet/30', text: 'text-accent-violet', glow: 'group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', glow: 'group-hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]' },
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', glow: 'group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]' },
  yellow: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', glow: 'group-hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]' }
}

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-tactical-900" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-status-safe/10 border border-status-safe/30 mb-6">
            <Zap className="w-4 h-4 text-status-safe" />
            <span className="text-sm text-status-safe font-medium">Core Features</span>
          </div>
          <h2 className="section-title text-gray-100">Live Mission Capabilities</h2>
          <p className="section-subtitle">Comprehensive real-time monitoring and control features for tactical operations</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const colors = colorMap[feature.color]
            return (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 * index }} className="group">
                <div className={`card h-full transition-all duration-300 ${colors.glow}`}>
                  <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-5 transition-all group-hover:scale-110`}>
                    <feature.icon className={`w-7 h-7 ${colors.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-100 mb-2">{feature.title}</h3>
                  <p className="text-tactical-100 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
