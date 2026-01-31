import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, Play, Crosshair } from 'lucide-react'

export default function HeroSection() {
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-tactical-gradient" />
      <div className="absolute inset-0 grid-overlay opacity-40" />
      
      <motion.div
        style={{ y }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-status-safe/10 rounded-full blur-3xl"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <TacticalMapVisualization />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
          <span className="text-sm text-accent-cyan font-medium">Mission-Critical Defense System</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-gradient">SENTINEL</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-tactical-100 font-medium mb-4"
        >
          Mission Based Tactical Command System
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-tactical-200 max-w-3xl mx-auto mb-12"
        >
          From mission planning to real-time execution — one lightweight command dashboard for small army units
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-bold rounded-lg text-lg flex items-center gap-2 hover:shadow-glow-cyan transition-all"
          >
            <Play className="w-5 h-5" />
            Launch Demo
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#workflow"
            className="px-8 py-4 bg-transparent border-2 border-accent-cyan text-accent-cyan font-semibold rounded-lg text-lg hover:bg-accent-cyan/10 transition-all"
          >
            View System Workflow
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-tactical-200"
        >
          <span className="text-sm">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function TacticalMapVisualization() {
  const [markers, setMarkers] = useState([
    { id: 1, x: 30, y: 40, type: 'soldier', status: 'safe' },
    { id: 2, x: 50, y: 35, type: 'soldier', status: 'safe' },
    { id: 3, x: 45, y: 55, type: 'soldier', status: 'warning' },
    { id: 4, x: 65, y: 45, type: 'threat', status: 'critical' },
    { id: 5, x: 70, y: 30, type: 'drone', status: 'warning' },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkers(prev => prev.map(marker => ({
        ...marker,
        x: marker.x + (Math.random() - 0.5) * 2,
        y: marker.y + (Math.random() - 0.5) * 2,
      })))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-4xl h-[500px] opacity-30">
      <div className="absolute inset-0 rounded-2xl border border-tactical-400/30 overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-50" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 w-full h-1 origin-left"
              style={{ transform: 'translateY(-50%)' }}
            >
              <div className="h-full w-1/2 bg-gradient-to-r from-status-safe/40 to-transparent" />
            </motion.div>
          </div>
        </div>

        {[1, 2, 3].map((ring) => (
          <div
            key={ring}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-tactical-400/20"
            style={{
              width: `${ring * 30}%`,
              height: `${ring * 30}%`,
            }}
          />
        ))}

        {markers.map((marker) => (
          <motion.div
            key={marker.id}
            animate={{
              x: `${marker.x}%`,
              y: `${marker.y}%`,
            }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="absolute"
            style={{ left: 0, top: 0 }}
          >
            <div className={`relative ${
              marker.type === 'soldier' ? 'text-status-safe' :
              marker.type === 'drone' ? 'text-status-warning' :
              'text-status-critical'
            }`}>
              <Crosshair className="w-6 h-6" />
              <div className="absolute inset-0 animate-ping opacity-50">
                <Crosshair className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
