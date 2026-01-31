import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Monitor } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const navigate = useNavigate()

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-tactical-900" />
      <div className="absolute inset-0 grid-overlay opacity-30" />
      
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-3xl" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-tactical-400/20 overflow-hidden">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 w-1/2 h-0.5 origin-left bg-gradient-to-r from-status-safe/40 to-transparent" />
        </motion.div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-status-safe/10 border border-status-safe/30 mb-8">
            <span className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
            <span className="text-sm text-status-safe font-medium">Ready to Deploy</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 mb-6">
            Experience Mission Control<br /><span className="text-gradient">in Action</span>
          </h2>

          <p className="text-xl text-tactical-100 mb-12 max-w-2xl mx-auto">
            See how SENTINEL transforms tactical operations with real-time monitoring, threat detection, and mission control capabilities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/login')} className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-bold rounded-lg text-lg flex items-center justify-center gap-3 hover:shadow-glow-cyan transition-all">
              <Monitor className="w-6 h-6" />
              Enter Leader Dashboard
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/dashboard')} className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-status-safe text-status-safe font-bold rounded-lg text-lg flex items-center justify-center gap-3 hover:bg-status-safe/10 transition-all">
              <Play className="w-6 h-6" />
              View Live Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
