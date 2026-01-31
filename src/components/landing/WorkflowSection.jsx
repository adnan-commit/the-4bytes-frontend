import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { UserPlus, FileEdit, Play, Radio, AlertCircle, FileText, Trash2, CheckCircle2 } from 'lucide-react'

const phases = [
  { number: '01', icon: UserPlus, title: 'Soldier Registration', items: ['Soldier registers in the system', 'Status becomes AVAILABLE', 'No mission visible yet'], statusColor: 'status-info' },
  { number: '02', icon: FileEdit, title: 'Mission Planning', items: ['Leader creates mission', 'Adds soldiers to mission', 'Static map, no movement tracking'], statusColor: 'status-warning' },
  { number: '03', icon: Play, title: 'Mission Execution', items: ['Leader starts the mission', 'Mission becomes ACTIVE', 'Real-time simulation begins'], statusColor: 'status-safe' },
  { number: '04', icon: Radio, title: 'Live Operations', items: ['Soldier movement on map', 'Health monitoring active', 'Threat detection enabled'], statusColor: 'accent-cyan' },
  { number: '05', icon: AlertCircle, title: 'Alerts & Recommendations', items: ['Automatic threat alerts', 'Leader-generated alerts', 'Tactical recommendations'], statusColor: 'status-critical' },
  { number: '06', icon: FileText, title: 'Incident & Playback', items: ['Create incident reports', 'Upload evidence files', 'Last 5 minutes playback'], statusColor: 'accent-violet' },
  { number: '07', icon: Trash2, title: 'Mission End & Auto Deletion', items: ['Mission ends (manual or auto)', 'Data archived securely', 'Mission removed from active system'], statusColor: 'tactical-300' }
]

export default function WorkflowSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="workflow" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-tactical-900 via-tactical-800 to-tactical-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-emerald/10 border border-accent-emerald/30 mb-6">
            <CheckCircle2 className="w-4 h-4 text-accent-emerald" />
            <span className="text-sm text-accent-emerald font-medium">System Workflow</span>
          </div>
          <h2 className="section-title text-gray-100">How SENTINEL Works</h2>
          <p className="section-subtitle">A streamlined 7-phase workflow from soldier registration to mission completion</p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan via-status-safe to-tactical-400" />
          
          <div className="space-y-8 lg:space-y-0">
            {phases.map((phase, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.div key={phase.number} initial={{ opacity: 0, x: isLeft ? -50 : 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 * index }} className={`relative lg:flex items-center ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-[calc(50%-40px)] ${isLeft ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="card relative overflow-hidden group hover:border-accent-cyan/30 transition-all">
                      <div className="absolute -right-4 -top-4 text-8xl font-bold text-tactical-500/10">{phase.number}</div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`w-12 h-12 rounded-xl bg-${phase.statusColor}/10 border border-${phase.statusColor}/30 flex items-center justify-center`}>
                            <phase.icon className={`w-6 h-6 text-${phase.statusColor}`} />
                          </div>
                          <div>
                            <span className={`text-xs font-semibold text-${phase.statusColor} uppercase tracking-wider`}>Phase {phase.number}</span>
                            <h3 className="text-lg font-bold text-gray-100">{phase.title}</h3>
                          </div>
                        </div>
                        <ul className="space-y-2">
                          {phase.items.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-tactical-100 text-sm">
                              <div className={`w-1.5 h-1.5 rounded-full bg-${phase.statusColor}`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-tactical-700 border-4 border-tactical-900 items-center justify-center z-10">
                    <div className={`w-4 h-4 rounded-full bg-${phase.statusColor}`} />
                  </div>
                  <div className="hidden lg:block lg:w-[calc(50%-40px)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
