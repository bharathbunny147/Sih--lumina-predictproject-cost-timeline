import React, { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { 
  Search, 
  Filter, 
  TrendingUp, 
  AlertTriangle, 
  BarChart3,
  MapPin,
  Calendar,
  Users,
  Cloud,
  FileText,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle
} from 'lucide-react'

const DelayPatternDetective = ({ onClose }) => {
  const { t } = useLanguage()
  const [patterns, setPatterns] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    region: 'all',
    projectType: 'all',
    vendor: 'all',
    season: 'all',
    terrain: 'all'
  })
  const [expandedPattern, setExpandedPattern] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data for demonstration
  const mockPatterns = [
    {
      id: 1,
      pattern: 'Monsoon + Forest Terrain + Vendor X',
      confidence: 0.78,
      delayProbability: 0.78,
      sampleSize: 45,
      avgDelay: 23,
      costImpact: 0.15,
      factors: [
        { name: 'Monsoon Season', impact: 0.35, type: 'weather' },
        { name: 'Forest Terrain', impact: 0.25, type: 'terrain' },
        { name: 'Vendor X Performance', impact: 0.18, type: 'vendor' }
      ],
      projects: [
        { id: 'PG-2023-001', name: 'Kerala Forest Line', delay: 28, cost: 0.18 },
        { id: 'PG-2023-015', name: 'Karnataka Forest Project', delay: 19, cost: 0.12 },
        { id: 'PG-2023-028', name: 'Tamil Nadu Forest Line', delay: 22, cost: 0.16 }
      ],
      recommendations: [
        'Switch to monsoon-resistant materials',
        'Use experienced forest terrain contractors',
        'Implement modular construction approach',
        'Add 20% buffer time for monsoon delays'
      ],
      lastUpdated: '2024-09-28'
    },
    {
      id: 2,
      pattern: 'Urban + High Traffic + Vendor Y',
      confidence: 0.82,
      delayProbability: 0.65,
      sampleSize: 32,
      avgDelay: 18,
      costImpact: 0.12,
      factors: [
        { name: 'Urban Traffic', impact: 0.28, type: 'logistics' },
        { name: 'Vendor Y Reliability', impact: 0.22, type: 'vendor' },
        { name: 'Permit Delays', impact: 0.15, type: 'administrative' }
      ],
      projects: [
        { id: 'PG-2023-005', name: 'Mumbai Urban Project', delay: 15, cost: 0.10 },
        { id: 'PG-2023-012', name: 'Delhi Metro Line', delay: 21, cost: 0.14 },
        { id: 'PG-2023-019', name: 'Bangalore Urban Line', delay: 18, cost: 0.11 }
      ],
      recommendations: [
        'Plan night-time construction activities',
        'Use pre-approved vendor network',
        'Implement traffic management protocols',
        'Coordinate with local authorities early'
      ],
      lastUpdated: '2024-09-27'
    },
    {
      id: 3,
      pattern: 'Mountain + Winter + New Vendor',
      confidence: 0.75,
      delayProbability: 0.70,
      sampleSize: 28,
      avgDelay: 31,
      costImpact: 0.22,
      factors: [
        { name: 'Mountain Terrain', impact: 0.30, type: 'terrain' },
        { name: 'Winter Weather', impact: 0.25, type: 'weather' },
        { name: 'New Vendor Learning Curve', impact: 0.15, type: 'vendor' }
      ],
      projects: [
        { id: 'PG-2023-008', name: 'Himachal Mountain Line', delay: 35, cost: 0.25 },
        { id: 'PG-2023-022', name: 'Uttarakhand Mountain Project', delay: 28, cost: 0.20 },
        { id: 'PG-2023-031', name: 'Jammu Mountain Line', delay: 30, cost: 0.21 }
      ],
      recommendations: [
        'Use experienced mountain terrain specialists',
        'Plan construction during favorable weather windows',
        'Provide extensive training to new vendors',
        'Implement safety protocols for high-altitude work'
      ],
      lastUpdated: '2024-09-26'
    },
    {
      id: 4,
      pattern: 'Coastal + Cyclone Season + Material Shortage',
      confidence: 0.88,
      delayProbability: 0.85,
      sampleSize: 38,
      avgDelay: 42,
      costImpact: 0.28,
      factors: [
        { name: 'Cyclone Season', impact: 0.40, type: 'weather' },
        { name: 'Coastal Corrosion', impact: 0.20, type: 'environmental' },
        { name: 'Material Shortage', impact: 0.25, type: 'supply' }
      ],
      projects: [
        { id: 'PG-2023-003', name: 'Odisha Coastal Line', delay: 45, cost: 0.30 },
        { id: 'PG-2023-017', name: 'Andhra Coastal Project', delay: 38, cost: 0.25 },
        { id: 'PG-2023-025', name: 'Tamil Nadu Coastal Line', delay: 43, cost: 0.29 }
      ],
      recommendations: [
        'Avoid construction during cyclone season',
        'Use corrosion-resistant materials',
        'Maintain material buffer stock',
        'Implement weather monitoring systems'
      ],
      lastUpdated: '2024-09-25'
    }
  ]

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setPatterns(mockPatterns)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredPatterns = patterns.filter(pattern => {
    const matchesSearch = pattern.pattern.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pattern.projects.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesFilters = (
      (filters.region === 'all' || pattern.projects.some(p => p.name.includes(filters.region))) &&
      (filters.projectType === 'all' || pattern.pattern.includes(filters.projectType)) &&
      (filters.vendor === 'all' || pattern.pattern.includes(filters.vendor)) &&
      (filters.season === 'all' || pattern.pattern.includes(filters.season)) &&
      (filters.terrain === 'all' || pattern.pattern.includes(filters.terrain))
    )
    
    return matchesSearch && matchesFilters
  })

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-green-600 bg-green-50'
    if (confidence >= 0.6) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getDelayColor = (probability) => {
    if (probability >= 0.7) return 'text-red-600'
    if (probability >= 0.5) return 'text-orange-600'
    return 'text-green-600'
  }

  const getFactorIcon = (type) => {
    switch (type) {
      case 'weather': return <Cloud className="w-4 h-4" />
      case 'terrain': return <MapPin className="w-4 h-4" />
      case 'vendor': return <Users className="w-4 h-4" />
      case 'logistics': return <BarChart3 className="w-4 h-4" />
      case 'administrative': return <FileText className="w-4 h-4" />
      case 'supply': return <TrendingUp className="w-4 h-4" />
      case 'environmental': return <AlertTriangle className="w-4 h-4" />
      default: return <BarChart3 className="w-4 h-4" />
    }
  }

  const togglePattern = (patternId) => {
    setExpandedPattern(expandedPattern === patternId ? null : patternId)
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center space-x-3">
            <Search className="w-6 h-6 animate-pulse text-blue-500" />
            <span className="text-lg font-medium">Analyzing delay patterns...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Search className="w-8 h-8 text-blue-500" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{t('patternDetective')}</h3>
              <p className="text-gray-600">AI-powered delay pattern analysis across 1000+ projects</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search patterns, projects, or factors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>
            </div>

            {/* Filter Options */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <select
                value={filters.region}
                onChange={(e) => setFilters(prev => ({ ...prev, region: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Regions</option>
                <option value="Kerala">Kerala</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
              </select>

              <select
                value={filters.projectType}
                onChange={(e) => setFilters(prev => ({ ...prev, projectType: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="Forest">Forest</option>
                <option value="Urban">Urban</option>
                <option value="Mountain">Mountain</option>
                <option value="Coastal">Coastal</option>
              </select>

              <select
                value={filters.vendor}
                onChange={(e) => setFilters(prev => ({ ...prev, vendor: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Vendors</option>
                <option value="Vendor X">Vendor X</option>
                <option value="Vendor Y">Vendor Y</option>
                <option value="New Vendor">New Vendor</option>
              </select>

              <select
                value={filters.season}
                onChange={(e) => setFilters(prev => ({ ...prev, season: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Seasons</option>
                <option value="Monsoon">Monsoon</option>
                <option value="Winter">Winter</option>
                <option value="Cyclone">Cyclone</option>
              </select>

              <select
                value={filters.terrain}
                onChange={(e) => setFilters(prev => ({ ...prev, terrain: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Terrain</option>
                <option value="Forest">Forest</option>
                <option value="Mountain">Mountain</option>
                <option value="Coastal">Coastal</option>
                <option value="Urban">Urban</option>
              </select>
            </div>
          </div>

          {/* Patterns List */}
          <div className="space-y-4">
            {filteredPatterns.map((pattern) => (
              <div key={pattern.id} className="border border-gray-200 rounded-lg overflow-hidden">
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => togglePattern(pattern.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{pattern.pattern}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Sample Size: {pattern.sampleSize} projects</span>
                        <span>Avg Delay: {pattern.avgDelay} days</span>
                        <span>Cost Impact: {Math.round(pattern.costImpact * 100)}%</span>
                        <span>Last Updated: {pattern.lastUpdated}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Confidence</p>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getConfidenceColor(pattern.confidence)}`}>
                          {Math.round(pattern.confidence * 100)}%
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Delay Risk</p>
                        <p className={`font-semibold ${getDelayColor(pattern.delayProbability)}`}>
                          {Math.round(pattern.delayProbability * 100)}%
                        </p>
                      </div>
                      {expandedPattern === pattern.id ? 
                        <ChevronUp className="w-5 h-5 text-gray-400" /> : 
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      }
                    </div>
                  </div>
                </div>

                {expandedPattern === pattern.id && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Risk Factors */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Risk Factors</h5>
                        <div className="space-y-2">
                          {pattern.factors.map((factor, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-white rounded">
                              <div className="flex items-center space-x-2">
                                {getFactorIcon(factor.type)}
                                <span className="text-sm font-medium">{factor.name}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-blue-500 h-2 rounded-full" 
                                    style={{ width: `${factor.impact * 100}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm text-gray-600">{Math.round(factor.impact * 100)}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sample Projects */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Sample Projects</h5>
                        <div className="space-y-2">
                          {pattern.projects.map((project, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-white rounded">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{project.name}</p>
                                <p className="text-xs text-gray-500">{project.id}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm text-red-600">+{project.delay} days</p>
                                <p className="text-xs text-gray-500">+{Math.round(project.cost * 100)}% cost</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="mt-4">
                      <h5 className="font-semibold text-gray-900 mb-3">AI Recommendations</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {pattern.recommendations.map((rec, index) => (
                          <div key={index} className="flex items-start space-x-2 p-2 bg-blue-50 rounded">
                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-blue-800">{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex justify-end space-x-2">
                      <button className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                      <button className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredPatterns.length === 0 && (
            <div className="text-center py-8">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No patterns found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DelayPatternDetective