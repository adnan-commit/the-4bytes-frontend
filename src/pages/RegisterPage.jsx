import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { Shield, User, Mail, Lock, Eye, EyeOff, ChevronRight, Loader2, Target, Users, ArrowLeft, CheckCircle } from 'lucide-react'

const API_URL = '/api/auth'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'LEADER'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRoleSelect = (role) => {
    setFormData({ ...formData, role })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      console.log('Registration attempt:', { name: formData.name, email: formData.email, role: formData.role })
      
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        }),
      })

      console.log('Response status:', response.status)

      const data = await response.json()
      console.log('Response data:', data)

      if (!response.ok) {
        throw new Error(data.message || data.error || `Registration failed (Status: ${response.status})`)
      }

      setSuccess(true)
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login')
      }, 2000)

    } catch (err) {
      console.error('Registration error:', err)
      setError(err.message || 'Registration failed. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  // Success View
  if (success) {
    return (
      <div className="min-h-screen bg-tactical-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-status-safe/5 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 mx-auto rounded-full bg-status-safe/20 border border-status-safe/30 flex items-center justify-center mb-6"
          >
            <CheckCircle className="w-12 h-12 text-status-safe" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-100 mb-3">Registration Successful!</h2>
          <p className="text-tactical-100 mb-6">Your account has been created. Redirecting to login...</p>
          <div className="flex items-center justify-center gap-2 text-accent-cyan">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Redirecting...</span>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-tactical-900 flex items-center justify-center relative overflow-hidden py-12">
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-cyan/5 rounded-full blur-3xl" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-tactical-400/20">
        <div className="absolute inset-0 rounded-full animate-radar-sweep bg-radar-sweep opacity-30" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg mx-4"
      >
        <div className="panel p-8">
          {/* Back Button */}
          <Link
            to="/login"
            className="flex items-center gap-2 text-tactical-100 hover:text-accent-cyan transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to login</span>
          </Link>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
                <Shield className="w-7 h-7 text-tactical-900" />
              </div>
              <span className="text-2xl font-bold tracking-wider text-gray-100">TSA</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-100 mb-2">Create Account</h2>
            <p className="text-tactical-100 text-sm">Register to access the SENTINEL system</p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-3">Select Role</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleRoleSelect('LEADER')}
                  className={`p-4 rounded-lg border transition-all ${
                    formData.role === 'LEADER'
                      ? 'bg-accent-cyan/20 border-accent-cyan text-accent-cyan'
                      : 'bg-tactical-700/50 border-panel-border text-tactical-100 hover:border-tactical-300'
                  }`}
                >
                  <Target className={`w-6 h-6 mx-auto mb-2 ${formData.role === 'LEADER' ? 'text-accent-cyan' : 'text-tactical-200'}`} />
                  <span className="text-sm font-medium">Leader</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleSelect('SOLDIER')}
                  className={`p-4 rounded-lg border transition-all ${
                    formData.role === 'SOLDIER'
                      ? 'bg-status-safe/20 border-status-safe text-status-safe'
                      : 'bg-tactical-700/50 border-panel-border text-tactical-100 hover:border-tactical-300'
                  }`}
                >
                  <Users className={`w-6 h-6 mx-auto mb-2 ${formData.role === 'SOLDIER' ? 'text-status-safe' : 'text-tactical-200'}`} />
                  <span className="text-sm font-medium">Soldier</span>
                </button>
              </div>
            </div>

            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-tactical-200" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  disabled={loading}
                  className="w-full pl-12 pr-4 py-3 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-tactical-200" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@sentinel.mil"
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
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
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

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-tactical-200" />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  disabled={loading}
                  className="w-full pl-12 pr-12 py-3 bg-tactical-700/50 border border-panel-border rounded-lg text-gray-100 placeholder-tactical-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan transition-all disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-tactical-200 hover:text-accent-cyan transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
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
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-tactical-100 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-accent-cyan hover:underline font-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
