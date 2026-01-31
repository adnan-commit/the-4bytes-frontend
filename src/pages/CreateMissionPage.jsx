import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Clock, User, Shield, Target, ArrowRight, AlertCircle } from 'lucide-react'

const CreateMissionPage = () => {
  const navigate = useNavigate()

  const [missionData, setMissionData] = useState({
    missionName: '',
    missionId: '',
    missionArea: null,
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: ''
  })

  const [errors, setErrors] = useState({})
  const [isFormValid, setIsFormValid] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const generateMissionId = () => {
      const prefix = 'MS'
      const year = new Date().getFullYear()
      const randomNum = Math.floor(1000 + Math.random() * 9000)
      return `${prefix}-${year}-${randomNum}`
    }

    setMissionData(prev => ({
      ...prev,
      missionId: generateMissionId()
    }))
  }, [])

  useEffect(() => {
    const validateForm = () => {
      const newErrors = {}

      if (!missionData.missionName.trim()) {
        newErrors.missionName = 'Mission name is required'
      }

      if (!missionData.missionArea) {
        newErrors.missionArea = 'Mission area must be selected'
      }

      if (!missionData.startDate || !missionData.startTime) {
        newErrors.timeline = 'Start date and time are required'
      }

      if (!missionData.endDate || !missionData.endTime) {
        newErrors.timeline = 'End date and time are required'
      }

      if (
        missionData.startDate &&
        missionData.startTime &&
        missionData.endDate &&
        missionData.endTime
      ) {
        const startDateTime = new Date(`${missionData.startDate}T${missionData.startTime}`)
        const endDateTime = new Date(`${missionData.endDate}T${missionData.endTime}`)

        if (endDateTime <= startDateTime) {
          newErrors.timeline = 'End time must be after start time'
        }
      }

      setErrors(newErrors)
      setIsFormValid(Object.keys(newErrors).length === 0)
    }

    validateForm()
  }, [missionData])

  const handleInputChange = (field, value) => {
    setMissionData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // ✅ Backend integration
const handleProceed = async () => {
  if (!isFormValid || loading) return

  // Check for token
  const token = localStorage.getItem("token");
  if (!token) {
    alert("No authentication token found. Please log in.");
    navigate('/login');
    return;
  }

  try {
    setLoading(true)

    const startDateTime = new Date(
      `${missionData.startDate}T${missionData.startTime}`
    ).toISOString()

    const endDateTime = new Date(
      `${missionData.endDate}T${missionData.endTime}`
    ).toISOString()

    const response = await fetch(
      "http://localhost:3000/api/mission/create",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          missionName: missionData.missionName,
          startTime: startDateTime,
          endTime: endDateTime
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      alert(data.message || "Mission creation failed")
      return
    }

    // Store complete mission data in localStorage
    const completeMissionData = {
      missionId: data.missionId || missionData.missionId,
      missionName: missionData.missionName,
      startTime: startDateTime,
      endTime: endDateTime,
      createdAt: new Date().toISOString(),
      // Add initial soldiers for the mission
      soldiers: [
        { id: 'S-001', lat: 40.59, lng: -121.41, status: 'normal' },
        { id: 'S-002', lat: 40.595, lng: -121.405, status: 'injured' },
        { id: 'S-003', lat: 40.585, lng: -121.415, status: 'normal' },
        { id: 'S-004', lat: 40.60, lng: -121.40, status: 'critical' }
      ]
    };
    
    localStorage.setItem('activeMission', JSON.stringify(completeMissionData));

    // Mission saved in MongoDB
    alert("Mission created successfully")

    // Navigate to dashboard with tactical map
    navigate('/dashboard', { state: { mission: data, from: 'create-mission' } })

  } catch (err) {
    console.error(err);
    alert("Server error while creating mission");
  } finally {
    setLoading(false);
  }
}


  return (
    <div className="min-h-screen bg-tactical-900 text-gray-100">
      {/* Header */}
      <div className="bg-tactical-800 border-b border-panel-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
              <Target className="w-6 h-6 text-tactical-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-100">SENTINEL COMMAND</h1>
              <p className="text-sm text-tactical-200">Create New Mission</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-tactical-200">
            <Shield className="w-4 h-4" />
            <span>LEADER ACCESS</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Mission Overview */}
        <div className="bg-tactical-800/50 border border-panel-border rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-accent-cyan" />
            <h2 className="text-lg font-semibold text-gray-100">Mission Overview</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-tactical-200 mb-2">
                Mission Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={missionData.missionName}
                  onChange={(e) => handleInputChange('missionName', e.target.value)}
                  className="w-full bg-tactical-700 border border-panel-border rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  placeholder="Enter mission name..."
                />
                <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-tactical-400" />
              </div>
              {errors.missionName && (
                <p className="text-status-critical text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.missionName}
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-tactical-200 mb-2">
                Mission ID
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={missionData.missionId}
                  readOnly
                  className="w-full bg-tactical-700 border border-panel-border rounded-lg px-4 py-3 text-tactical-200 focus:outline-none cursor-not-allowed"
                />
                <Shield className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-tactical-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Mission Timeline */}
        <div className="bg-tactical-800/50 border border-panel-border rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-5 h-5 text-accent-cyan" />
            <h2 className="text-lg font-semibold text-gray-100">Mission Timeline</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-tactical-200 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Start Time
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-tactical-300 mb-1">Date</label>
                  <input
                    type="date"
                    value={missionData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    className="w-full bg-tactical-700 border border-panel-border rounded-lg px-3 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs text-tactical-300 mb-1">Time</label>
                  <input
                    type="time"
                    value={missionData.startTime}
                    onChange={(e) => handleInputChange('startTime', e.target.value)}
                    className="w-full bg-tactical-700 border border-panel-border rounded-lg px-3 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-tactical-200 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                End Time
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-tactical-300 mb-1">Date</label>
                  <input
                    type="date"
                    value={missionData.endDate}
                    onChange={(e) => handleInputChange('endDate', e.target.value)}
                    className="w-full bg-tactical-700 border border-panel-border rounded-lg px-3 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs text-tactical-300 mb-1">Time</label>
                  <input
                    type="time"
                    value={missionData.endTime}
                    onChange={(e) => handleInputChange('endTime', e.target.value)}
                    className="w-full bg-tactical-700 border border-panel-border rounded-lg px-3 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {errors.timeline && (
            <p className="text-status-critical text-sm mt-4 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.timeline}
            </p>
          )}
        </div>

        {/* Mission Area */}
        <div className="bg-tactical-800/50 border border-panel-border rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-accent-cyan" />
            <h2 className="text-lg font-semibold text-gray-100">Mission Area</h2>
          </div>
          
          <div className="h-64 bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg border border-panel-border flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-200 mb-2">3D Mission Area Map</div>
              <div className="text-gray-400 text-sm mb-4">Select mission area on map</div>
              <button 
                onClick={() => {
                  // Mock mission area selection
                  setMissionData(prev => ({
                    ...prev,
                    missionArea: { lat: 40.5911, lng: -121.4037, radius: 2500 }
                  }))
                }}
                className="px-4 py-2 bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 font-medium rounded-lg hover:shadow-glow-cyan transition-all"
              >
                Select Mission Area
              </button>
            </div>
          </div>
          
          {errors.missionArea && (
            <p className="text-status-critical text-sm mt-2 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.missionArea}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 border border-panel-border text-gray-100 rounded-lg hover:bg-tactical-700 transition-colors"
          >
            Cancel
          </button>
          
          <motion.button
            whileHover={{ scale: isFormValid ? 1.02 : 1 }}
            whileTap={{ scale: isFormValid ? 0.98 : 1 }}
            onClick={handleProceed}
            disabled={!isFormValid || loading}
            className={`px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all ${
              isFormValid
                ? 'bg-gradient-to-r from-accent-cyan to-accent-emerald text-tactical-900 hover:shadow-glow-cyan'
                : 'bg-tactical-700 text-tactical-400 cursor-not-allowed'
            }`}
          >
            {loading ? "Creating Mission..." : "Create Mission"}
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default CreateMissionPage
