import React, { useState, useEffect } from 'react'
import { 
  Bell, 
  AlertTriangle, 
  Clock, 
  Calendar,
  TrendingUp,
  MapPin,
  Users,
  Cloud,
  FileText,
  Filter,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Eye,
  Download,
  Play,
  Pause,
  RefreshCw,
  CheckCircle
} from 'lucide-react'

// Fallback translation function
const useLanguage = () => {
  return {
    t: (key) => {
      const translations = {
        'smartAlarm': 'Smart Delay Alarm',
        'activeAlerts': 'Active Alerts',
        'alarmHistory': 'Alarm History',
        'riskLevel': 'Risk Level',
        'triggerConditions': 'Trigger Conditions',
        'recommendedActions': 'Recommended Actions',
        // Add other translations as needed
      }
      return translations[key] || key
    }
  }
}

const SmartDelayAlarm = ({ onClose }) => {
  const { t } = useLanguage()
  const [alarms, setAlarms] = useState([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('active') // 'active' or 'history'
  const [filters, setFilters] = useState({
    riskLevel: 'all',
    projectType: 'all',
    status: 'all',
    priority: 'all'
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedAlarm, setExpandedAlarm] = useState(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  // Mock data for demonstration
  const mockAlarms = [
    {
      id: 1,
      projectId: 'PG-2024-045',
      projectName: 'Kerala Forest Transmission Line',
      riskLevel: 'high',
      probability: 0.85,
      expectedDelay: 25,
      costImpact: 0.18,
      triggerConditions: [
        { condition: 'Monsoon season started early', type: 'weather' },
        { condition: 'Vendor X has 3 delayed deliveries', type: 'vendor' },
        { condition: 'Forest clearance pending > 30 days', type: 'regulatory' }
      ],
      triggeredAt: '2024-09-28 14:30',
      status: 'active',
      priority: 'critical',
      assignedTo: 'Project Manager - Rajesh Kumar',
      recommendedActions: [
        'Activate monsoon contingency plan',
        'Escalate vendor performance issues',
        'Expedite forest clearance with authorities',
        'Allocate additional resources to critical path'
      ],
      similarPastCases: 12,
      confidence: 0.92
    },
    {
      id: 2,
      projectId: 'PG-2024-067',
      projectName: 'Mumbai Urban Metro Extension',
      riskLevel: 'medium',
      probability: 0.65,
      expectedDelay: 15,
      costImpact: 0.12,
      triggerConditions: [
        { condition: 'Traffic management permits delayed', type: 'logistics' },
        { condition: 'Material delivery schedule slipping', type: 'supply' },
        { condition: 'Labor availability below threshold', type: 'resources' }
      ],
      triggeredAt: '2024-09-28 09:15',
      status: 'active',
      priority: 'high',
      assignedTo: 'Site Manager - Priya Sharma',
      recommendedActions: [
        'Coordinate with traffic police for night work permits',
        'Source alternative material suppliers',
        'Hire additional skilled labor',
        'Optimize work shifts for better productivity'
      ],
      similarPastCases: 8,
      confidence: 0.78
    },
    {
      id: 3,
      projectId: 'PG-2024-089',
      projectName: 'Himachal Mountain Grid Project',
      riskLevel: 'high',
      probability: 0.88,
      expectedDelay: 35,
      costImpact: 0.25,
      triggerConditions: [
        { condition: 'Heavy snowfall forecast for next week', type: 'weather' },
        { condition: 'Equipment transportation delayed', type: 'logistics' },
        { condition: 'Altitude sickness affecting workforce', type: 'safety' }
      ],
      triggeredAt: '2024-09-27 16:45',
      status: 'acknowledged',
      priority: 'critical',
      assignedTo: 'Mountain Ops - Vikram Singh',
      recommendedActions: [
        'Pre-position emergency supplies at site',
        'Arrange helicopter transport for critical equipment',
        'Implement altitude acclimatization protocol',
        'Activate winter construction procedures'
      ],
      similarPastCases: 15,
      confidence: 0.95
    },
    {
      id: 4,
      projectId: 'PG-2024-102',
      projectName: 'Chennai Coastal Power Plant',
      riskLevel: 'medium',
      probability: 0.58,
      expectedDelay: 12,
      costImpact: 0.08,
      triggerConditions: [
        { condition: 'Coastal erosion protection work behind schedule', type: 'environmental' },
        { condition: 'Import clearance for specialized equipment delayed', type: 'regulatory' },
        { condition: 'Tidal patterns affecting construction window', type: 'environmental' }
      ],
      triggeredAt: '2024-09-27 11:20',
      status: 'resolved',
      priority: 'medium',
      assignedTo: 'Marine Engineer - Arjun Patel',
      recommendedActions: [
        'Accelerate erosion protection work',
        'Expedite customs clearance process',
        'Adjust work schedule based on tidal patterns',
        'Monitor coastal weather conditions closely'
      ],
      similarPastCases: 6,
      confidence: 0.72
    }
  ]

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setAlarms(mockAlarms)
      setLoading(false)
    }, 1000)
  }, [])

  // Auto-refresh effect
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      // Simulate real-time updates
      console.log('Refreshing alarms...')
    }, 30000) // Refresh every 30 seconds

    return () => clearInterval(interval)
  }, [autoRefresh])

  const filteredAlarms = alarms.filter(alarm => {
    const matchesSearch = alarm.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alarm.projectId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alarm.assignedTo.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFilters = (
      (filters.riskLevel === 'all' || alarm.riskLevel === filters.riskLevel) &&
      (filters.status === 'all' || alarm.status === filters.status) &&
      (filters.priority === 'all' || alarm.priority === filters.priority) &&
      (filters.projectType === 'all' || alarm.projectName.includes(filters.projectType))
    )
    
    const matchesTab = activeTab === 'active' ? alarm.status !== 'resolved' : alarm.status === 'resolved'
    
    return matchesSearch && matchesFilters && matchesTab
  })

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-50'
      case 'high': return 'text-orange-600 bg-orange-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'low': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-red-600 bg-red-50'
      case 'acknowledged': return 'text-blue-600 bg-blue-50'
      case 'resolved': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getConditionIcon = (type) => {
    switch (type) {
      case 'weather': return <Cloud className="w-4 h-4" />
      case 'vendor': return <Users className="w-4 h-4" />
      case 'regulatory': return <FileText className="w-4 h-4" />
      case 'logistics': return <TrendingUp className="w-4 h-4" />
      case 'supply': return <AlertTriangle className="w-4 h-4" />
      case 'resources': return <Users className="w-4 h-4" />
      case 'safety': return <AlertTriangle className="w-4 h-4" />
      case 'environmental': return <MapPin className="w-4 h-4" />
      default: return <AlertTriangle className="w-4 h-4" />
    }
  }

  const toggleAlarm = (alarmId) => {
    setExpandedAlarm(expandedAlarm === alarmId ? null : alarmId)
  }

  const acknowledgeAlarm = (alarmId) => {
    setAlarms(prev => prev.map(alarm => 
      alarm.id === alarmId ? { ...alarm, status: 'acknowledged' } : alarm
    ))
  }

  const resolveAlarm = (alarmId) => {
    setAlarms(prev => prev.map(alarm => 
      alarm.id === alarmId ? { ...alarm, status: 'resolved' } : alarm
    ))
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center space-x-3">
            <Bell className="w-6 h-6 animate-pulse text-blue-500" />
            <span className="text-lg font-medium">Loading alarm system...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <div className="flex items-center space-x-3">
            <Bell className="w-8 h-8 text-red-500" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{t('smartAlarm')}</h3>
              <p className="text-gray-600">Real-time delay risk monitoring and early warnings</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                autoRefresh 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {autoRefresh ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="text-sm">Auto-refresh</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Tabs */}
          <div className="flex space-x-1 mb-6">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'active'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t('activeAlerts')} ({alarms.filter(a => a.status !== 'resolved').length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'history'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t('alarmHistory')} ({alarms.filter(a => a.status === 'resolved').length})
            </button>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects, IDs, or assigned personnel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>
            </div>

            {/* Filter Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <select
                value={filters.riskLevel}
                onChange={(e) => setFilters(prev => ({ ...prev, riskLevel: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Risk Levels</option>
                <option value="high">High Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="low">Low Risk</option>
              </select>

              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="acknowledged">Acknowledged</option>
                <option value="resolved">Resolved</option>
              </select>

              <select
                value={filters.priority}
                onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Priorities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                value={filters.projectType}
                onChange={(e) => setFilters(prev => ({ ...prev, projectType: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Project Types</option>
                <option value="Forest">Forest</option>
                <option value="Urban">Urban</option>
                <option value="Mountain">Mountain</option>
                <option value="Coastal">Coastal</option>
              </select>
            </div>
          </div>

          {/* Alarms List */}
          <div className="space-y-4">
            {filteredAlarms.map((alarm) => (
              <div key={alarm.id} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleAlarm(alarm.id)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold border ${getRiskLevelColor(alarm.riskLevel)}`}>
                          {alarm.riskLevel.toUpperCase()} RISK
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(alarm.status)}`}>
                          {alarm.status.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(alarm.priority)}`}>
                          {alarm.priority.toUpperCase()}
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-lg">{alarm.projectName}</h4>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>Triggered: {alarm.triggeredAt}</span>
                        </span>
                        <span>Project ID: {alarm.projectId}</span>
                        <span>Assigned: {alarm.assignedTo}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Delay Probability</p>
                        <span className="text-lg font-bold text-red-600">
                          {Math.round(alarm.probability * 100)}%
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Expected Delay</p>
                        <span className="text-lg font-bold text-orange-600">
                          +{alarm.expectedDelay} days
                        </span>
                      </div>
                      {expandedAlarm === alarm.id ? 
                        <ChevronUp className="w-5 h-5 text-gray-400" /> : 
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      }
                    </div>
                  </div>
                </div>

                {expandedAlarm === alarm.id && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Trigger Conditions */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">{t('triggerConditions')}</h5>
                        <div className="space-y-2">
                          {alarm.triggerConditions.map((condition, index) => (
                            <div key={index} className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                              {getConditionIcon(condition.type)}
                              <span className="text-sm text-gray-700">{condition.condition}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-blue-700">Similar past cases:</span>
                            <span className="font-semibold">{alarm.similarPastCases} projects</span>
                          </div>
                          <div className="flex items-center justify-between text-sm mt-1">
                            <span className="text-blue-700">AI Confidence:</span>
                            <span className="font-semibold">{Math.round(alarm.confidence * 100)}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Recommended Actions */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">{t('recommendedActions')}</h5>
                        <div className="space-y-2">
                          {alarm.recommendedActions.map((action, index) => (
                            <div key={index} className="flex items-start space-x-2 p-3 bg-green-50 rounded-lg border border-green-200">
                              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-green-800">{action}</span>
                            </div>
                          ))}
                        </div>
                        
                        {/* Cost Impact */}
                        <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
                          <div className="flex items-center justify-between">
                            <span className="text-orange-700 text-sm">Estimated Cost Impact:</span>
                            <span className="font-semibold text-orange-700">
                              +{Math.round(alarm.costImpact * 100)}% (₹{(alarm.costImpact * 50000000).toLocaleString()})
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap justify-end gap-2">
                      {alarm.status === 'active' && (
                        <button 
                          onClick={() => acknowledgeAlarm(alarm.id)}
                          className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Acknowledge</span>
                        </button>
                      )}
                      {alarm.status !== 'resolved' && (
                        <button 
                          onClick={() => resolveAlarm(alarm.id)}
                          className="flex items-center space-x-2 px-4 py-2 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Mark Resolved</span>
                        </button>
                      )}
                      <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        <Download className="w-4 h-4" />
                        <span>Export Report</span>
                      </button>
                      <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
                        <RefreshCw className="w-4 h-4" />
                        <span>Create Mitigation Plan</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredAlarms.length === 0 && !loading && (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                {activeTab === 'active' ? 'No active alarms' : 'No alarm history'}
              </h3>
              <p className="text-gray-600 mb-4">All systems are running smoothly</p>
              {activeTab === 'active' && (
                <button 
                  onClick={() => {
                    setSearchQuery('')
                    setFilters({
                      riskLevel: 'all',
                      projectType: 'all',
                      status: 'all',
                      priority: 'all'
                    })
                  }}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SmartDelayAlarm