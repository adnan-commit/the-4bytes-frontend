import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cloud, Cpu, Users, Target, Rocket, Check, X } from 'lucide-react'

const benefits = [
  { icon: Cloud, title: 'Lightweight & Web-Based', description: 'Runs in any modern browser, no installation required' },
  { icon: Cpu, title: 'No Special Hardware', description: 'Works with standard devices and infrastructure' },
  { icon: Users, title: 'Small Unit Optimized', description: 'Designed specifically for tactical team operations' },
  { icon: Target, title: 'Mission-Focused', description: 'Clean interface without data overload' },
  { icon: Rocket, title: 'Demo Ready', description: 'Perfect for hackathons and quick deployments' }
]

const comparison = [
  { feature: 'Real-time soldier tracking', sentinel: true, traditional: false },
  { feature: 'Health monitoring dashboard', sentinel: true, traditional: false },
  { feature: 'Threat detection & alerts', sentinel: true, traditional: true },
  { feature: 'Web-based access', sentinel: true, traditional: false },
  { feature: 'No hardware requirements', sentinel: true, traditional: false },
  { feature: 'Quick deployment', sentinel: true, traditional: false },
  { feature: 'Mission-centric workflow', sentinel: true, traditional: false },
]

export default function WhySentinelSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="why-sentinel" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-tactical-900 via-tactical-800 to-tactical-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 mb-6">
            <Rocket className="w-4 h-4 text-accent-cyan" />
            <span className="text-sm text-accent-cyan font-medium">Why Choose Us</span>
          </div>
          <h2 className="section-title text-gray-100">Why SENTINEL?</h2>
          <p className="section-subtitle">Built for modern tactical operations with simplicity and effectiveness in mind</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div key={benefit.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 * index }}>
              <div className="card text-center py-8 h-full hover:border-accent-cyan/30 transition-all">
                <div className="w-14 h-14 mx-auto rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-accent-cyan" />
                </div>
                <h3 className="text-lg font-semibold text-gray-100 mb-2">{benefit.title}</h3>
                <p className="text-tactical-100 text-sm">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="max-w-3xl mx-auto">
          <div className="panel overflow-hidden">
            <div className="p-6 border-b border-panel-border">
              <h3 className="text-xl font-bold text-gray-100 text-center">SENTINEL vs Traditional Systems</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-panel-border">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-accent-cyan">SENTINEL</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-tactical-200">Traditional</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, index) => (
                    <tr key={row.feature} className={index < comparison.length - 1 ? 'border-b border-panel-border/50' : ''}>
                      <td className="px-6 py-4 text-sm text-tactical-100">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        {row.sentinel ? <Check className="w-5 h-5 text-status-safe mx-auto" /> : <X className="w-5 h-5 text-status-critical mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.traditional ? <Check className="w-5 h-5 text-status-safe mx-auto" /> : <X className="w-5 h-5 text-status-critical mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
