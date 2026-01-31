import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Users, Clock, ShieldCheck, ArrowRight, Lock } from 'lucide-react'

const steps = [
  { icon: Target, title: 'Leader Creates Mission', description: 'Define objectives, timeline, and operational parameters' },
  { icon: Users, title: 'Leader Assigns Soldiers', description: 'Manually select and assign available personnel' },
  { icon: Clock, title: 'Mission Timeline Defined', description: 'Set start, checkpoints, and expected completion' },
  { icon: ShieldCheck, title: 'Leader Controls Status', description: 'Full authority over mission lifecycle' }
]

export default function MissionCentricSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-tactical-900" />
      <div className="absolute inset-0 hero-glow opacity-50" style={{ top: '50%', left: '20%' }} />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 mb-6">
            <Target className="w-4 h-4 text-accent-cyan" />
            <span className="text-sm text-accent-cyan font-medium">Core Philosophy</span>
          </div>
          <h2 className="section-title text-gray-100">Mission-Centric Control, Not Just Monitoring</h2>
          <p className="section-subtitle">SENTINEL puts mission command at the center, giving leaders full control over operations</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div key={step.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }} className="relative">
              <div className="card text-center py-8 h-full">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center text-tactical-900 font-bold text-sm">
                  {index + 1}
                </div>
                <div className="w-16 h-16 mx-auto rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center mb-4">
                  <step.icon className="w-8 h-8 text-accent-cyan" />
                </div>
                <h3 className="text-lg font-bold text-gray-100">{step.title}</h3>
                <p className="text-tactical-100 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-5 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-accent-cyan/50" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.6 }} className="max-w-3xl mx-auto">
          <div className="relative panel p-8 border-status-warning/30 bg-status-warning/5">
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-status-warning/50" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-status-warning/50" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-status-warning/50" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-status-warning/50" />
            
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-status-warning/20 border border-status-warning/30 flex items-center justify-center flex-shrink-0">
                <Lock className="w-7 h-7 text-status-warning" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-status-warning mb-2">Critical Security Rule</h3>
                <p className="text-lg text-gray-200">"Soldiers cannot browse missions to avoid intelligence leakage"</p>
                <p className="text-tactical-100 mt-2 text-sm">This ensures operational security by preventing unauthorized access to mission details. Soldiers only see missions they are explicitly assigned to.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
