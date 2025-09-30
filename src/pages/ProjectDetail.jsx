import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  AlertTriangle, 
  Clock, 
  DollarSign,
  MapPin,
  Calendar,
  TrendingUp,
  BarChart3
} from 'lucide-react'
import SHAPInsights from '../components/SHAPInsights'
import TimelineChart from '../components/TimelineChart'
import RiskFactors from '../components/RiskFactors'

// Mock project data
const mockProject = {
  id: 'P1001',
  name: 'Northern Transmission Line',
  type: 'overhead_line',
  region: 'North',
  plannedCost: 150000000,
  plannedStart: '2024-06-01',
  plannedEnd: '2025-01-20',
  riskLevel: 'high',
  delayProbability: 0.78,
  expectedDelay: 45,
  costVariance: 0.18,
  status: 'in_progress',
  vendor: 'PowerGrid Solutions',
  terrain: 'hilly',
  weather: {
    monsoonOverlap: true,
    avgRainfall: 320
  },
  permits: [
    { type: 'Forest Clearance', status: 'pending', appliedDate: '2023-12-01' },
    { type: 'Environmental', status: 'approved', appliedDate: '2023-11-15' }
  ],
  shapInsights: {
    topRiskFactors: [
      { feature: 'vendor_reliability_score', impact: 0.32, description: 'Vendor reliability is below average' },
      { feature: 'permit_delay_days', impact: 0.21, description: 'Forest clearance permit delayed by 30+ days' },
      { feature: 'monsoon_overlap', impact: 0.15, description: 'Construction overlaps with monsoon season' },
      { feature: 'terrain_difficulty_index', impact: 0.12, description: 'Hilly terrain increases complexity' },
      { feature: 'weather_risk_index', impact: 0.08, description: 'High rainfall expected during construction' }
    ]
  }
}

function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(mockProject)
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'insights', name: 'AI Insights', icon: TrendingUp },
    { id: 'timeline', name: 'Timeline', icon: Calendar },
    { id: 'documents', name: 'Documents', icon: MapPin }
  ]

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            to="/"
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
            <p className="text-gray-600">Project ID: {project.id}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(project.riskLevel)}`}>
            {project.riskLevel.toUpperCase()} RISK
          </span>
          <button className="btn-primary">Run What-If Analysis</button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <AlertTriangle className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Delay Probability</p>
              <p className="text-2xl font-bold text-gray-900">{(project.delayProbability * 100).toFixed(0)}%</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Expected Delay</p>
              <p className="text-2xl font-bold text-gray-900">{project.expectedDelay} days</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Cost Variance</p>
              <p className="text-2xl font-bold text-gray-900">+{(project.costVariance * 100).toFixed(1)}%</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <MapPin className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Planned Cost</p>
              <p className="text-2xl font-bold text-gray-900">₹{(project.plannedCost / 1000000).toFixed(0)}M</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Information</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Type</span>
                <span className="font-medium capitalize">{project.type.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Region</span>
                <span className="font-medium">{project.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Vendor</span>
                <span className="font-medium">{project.vendor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Terrain</span>
                <span className="font-medium capitalize">{project.terrain}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status</span>
                <span className="font-medium capitalize">{project.status.replace('_', ' ')}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Permits Status</h3>
            <div className="space-y-3">
              {project.permits.map((permit, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{permit.type}</p>
                    <p className="text-sm text-gray-600">Applied: {permit.appliedDate}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    permit.status === 'approved' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {permit.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'insights' && (
        <div className="space-y-6">
          <SHAPInsights insights={project.shapInsights} />
          <RiskFactors project={project} />
        </div>
      )}

      {activeTab === 'timeline' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Timeline</h3>
          <TimelineChart project={project} />
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Documents</h3>
          <p className="text-gray-600">Document management features coming soon...</p>
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
