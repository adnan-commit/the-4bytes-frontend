import { Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-panel-border">
      <div className="absolute inset-0 bg-tactical-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
              <Shield className="w-6 h-6 text-tactical-900" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-wider text-gray-100">SENTINEL</span>
              <p className="text-xs text-tactical-200">Mission Based Tactical Command</p>
            </div>
          </Link>

          <div className="text-center md:text-right">
            <p className="text-tactical-100 text-sm mb-1">Hackathon Demonstration Project</p>
            <p className="text-tactical-200 text-xs">All data shown is simulated for demonstration purposes</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-panel-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-tactical-200 text-sm">© 2024 SENTINEL. Built for tactical excellence.</p>
          <div className="flex items-center gap-6">
            <span className="text-tactical-200 text-sm">TSA - Tactical Situational Awareness</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
