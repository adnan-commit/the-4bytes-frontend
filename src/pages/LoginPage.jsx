import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from "../context/AuthContext";

import { Shield, Users, ChevronRight, Radio, Target, Mail, Lock, ArrowLeft, Eye, EyeOff, Loader2, User } from 'lucide-react'

const API_URL = '/api/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState(null)
  const [showLeaderLogin, setShowLeaderLogin] = useState(false)
  const [showSoldierLogin, setShowSoldierLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLeaderLogin = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Please enter email and password')
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Check if user is a leader
      if (data.role !== 'LEADER') {
        throw new Error('Access denied. Leader credentials required.')
      }

      // Store token and user info
      localStorage.setItem('token', data.token)
      localStorage.setItem('userRole', data.role)
      localStorage.setItem('userEmail', email)

      // Redirect leader to regular dashboard
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSoldierLogin = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Please enter soldier ID and password')
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }), // Using email field for soldier ID
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Allow soldier login for any valid user - dashboard will handle role-specific UI

      // Store token and user info
      localStorage.setItem('token', data.token)
      localStorage.setItem('userRole', data.role)
      localStorage.setItem('userEmail', email)

      // Redirect soldier to regular dashboard
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Leader Login Form View
  if (showLeaderLogin) {
    return (
      <div className="min-h-screen bg-tactical-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-cyan/5 rounded-full blur-3xl" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-tactical-400/20">
          <div className="absolute inset-0 rounded-full animate-radar-sweep bg-radar-sweep opacity-30" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 w-full max-w-md mx-4"
        >
          <div className="panel p-8">
            {/* Back Button */}
            <button
              onClick={() => {
                setShowLeaderLogin(false)
                setError('')
                setEmail('')
                setPassword('')
              }}
              className="flex items-center gap-2 text-tactical-100 hover:text-accent-cyan transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to role selection</span>
            </button>

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-accent-emerald/20 border border-accent-cyan/30 flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-accent-cyan" />
              </div>
              <h2 className="text-2xl font-bold text-gray-100 mb-2">Mission Leader Login</h2>
              <p className="text-tactical-100 text-sm">Enter your credentials to access the command dashboard</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLeaderLogin} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-tactical-200" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="leader@sentinel.mil"
                    disabled={loading}
                    className="w-full pl-12 pr-4 py-3 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-tactical-200" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={loading}
                    className="w-full pl-12 pr-12 py-3 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan transition-all disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-tactical-200 hover:text-accent-cyan transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-status-critical/20 border border-status-critical/30 text-status-critical text-sm"
                >
                  {error}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-glow-cyan transition-all disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Access Command Dashboard
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Server Notice */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/30">
                <span className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
                <span className="text-xs text-accent-cyan">Connected to SENTINEL Server</span>
              </div>
            </div>

            {/* Register Link */}
            <div className="mt-4 text-center">
              <p className="text-tactical-100 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-accent-cyan hover:underline font-medium">
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  // Soldier Login Form View
  if (showSoldierLogin) {
    return (
      <div className="min-h-screen bg-tactical-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-status-safe/5 rounded-full blur-3xl" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-tactical-400/20">
          <div className="absolute inset-0 rounded-full animate-radar-sweep bg-radar-sweep opacity-30" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 w-full max-w-md mx-4"
        >
          <div className="panel p-8">
            {/* Back Button */}
            <button
              onClick={() => {
                setShowSoldierLogin(false)
                setError('')
                setEmail('')
                setPassword('')
              }}
              className="flex items-center gap-2 text-tactical-100 hover:text-accent-cyan transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to role selection</span>
            </button>

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-status-safe/20 to-accent-emerald/20 border border-status-safe/30 flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-status-safe" />
              </div>
              <h2 className="text-2xl font-bold text-gray-100 mb-2">Soldier Login</h2>
              <p className="text-tactical-100 text-sm">Enter your credentials to access the soldier dashboard</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSoldierLogin} className="space-y-5">
              {/* Soldier ID Field */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Soldier ID</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="w-5 h-5 text-tactical-200" />
                  </div>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} // Using email field for soldier ID
                    placeholder="e.g. SGT-001"
                    disabled={loading}
                    className="w-full pl-12 pr-4 py-3 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 focus:outline-none focus:border-status-safe focus:ring-1 focus:ring-status-safe transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-tactical-200" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={loading}
                    className="w-full pl-12 pr-12 py-3 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 focus:outline-none focus:border-status-safe focus:ring-1 focus:ring-status-safe transition-all disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-tactical-200 hover:text-status-safe transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-status-critical/20 border border-status-critical/30 text-status-critical text-sm"
                >
                  {error}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-status-safe to-accent-emerald text-tactical-900 font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-glow-green transition-all disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Access Soldier Dashboard
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Server Notice */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-status-safe/10 border border-status-safe/30">
                <span className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
                <span className="text-xs text-status-safe">Connected to SENTINEL Server</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  // Role Selection View
  return (
    <div className="min-h-screen bg-tactical-900 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-cyan/5 rounded-full blur-3xl" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-tactical-400/20">
        <div className="absolute inset-0 rounded-full animate-radar-sweep bg-radar-sweep opacity-30" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-5xl mx-4"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
              <Shield className="w-7 h-7 text-tactical-900" />
            </div>
            <span className="text-3xl font-bold tracking-wider text-gray-100">TSA</span>
          </motion.div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-200 mb-2">
            Tactical Situational Awareness
          </h1>
          <p className="text-tactical-100">Select your role to access the dashboard</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Mission Leader Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedRole('leader')}
            className={`relative cursor-pointer group ${selectedRole === 'leader' ? 'ring-2 ring-accent-cyan' : ''}`}
          >
            <div className="panel p-8 h-full transition-all duration-300 hover:border-accent-cyan/50 hover:shadow-glow-cyan">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-accent-emerald/20 border border-accent-cyan/30 flex items-center justify-center mb-6 group-hover:shadow-glow-cyan transition-all">
                <Target className="w-10 h-10 text-accent-cyan" />
              </div>

              <h2 className="text-2xl font-bold text-gray-100 mb-3">Mission Leader</h2>
              <p className="text-tactical-100 mb-6 leading-relaxed">
                Create and manage tactical missions. Monitor soldiers in real-time, 
                receive threat alerts, and make strategic decisions.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>Create & assign missions</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>Real-time soldier monitoring</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>Threat detection & alerts</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>Mission control & playback</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setShowLeaderLogin(true)
                }}
                className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-glow-cyan transition-all"
              >
                Login as Leader
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-lg">
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-cyan/50" />
            </div>
          </motion.div>

          {/* Soldier Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedRole('soldier')}
            className={`relative cursor-pointer group ${selectedRole === 'soldier' ? 'ring-2 ring-status-safe' : ''}`}
          >
            <div className="panel p-8 h-full transition-all duration-300 hover:border-status-safe/50 hover:shadow-glow-green">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-status-safe/20 to-accent-emerald/20 border border-status-safe/30 flex items-center justify-center mb-6 group-hover:shadow-glow-green transition-all">
                <Users className="w-10 h-10 text-status-safe" />
              </div>

              <h2 className="text-2xl font-bold text-gray-100 mb-3">Soldier</h2>
              <p className="text-tactical-100 mb-6 leading-relaxed">
                Receive mission assignments and updates. Your health and location 
                are monitored for safety during active missions.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>View assigned missions</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>Receive leader alerts</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-safe" />
                  <span>Health status reporting</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-tactical-100">
                  <div className="w-2 h-2 rounded-full bg-status-warning" />
                  <span>Cannot browse missions</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setShowSoldierLogin(true)
                }}
                className="w-full py-4 bg-gradient-to-r from-status-safe to-accent-emerald text-tactical-900 font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-glow-green transition-all"
              >
                Login as Soldier
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-lg">
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-status-safe/50" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-status-warning/10 border border-status-warning/30">
            <Radio className="w-4 h-4 text-status-warning" />
            <span className="text-sm text-status-warning">
              Secure Authentication Required
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 text-center space-y-3"
        >
          <p className="text-tactical-100 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent-cyan hover:underline font-medium">
              Register here
            </Link>
          </p>
          <button
            onClick={() => navigate('/')}
            className="text-tactical-100 hover:text-accent-cyan transition-colors text-sm"
          >
            ← Back to Landing Page
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
