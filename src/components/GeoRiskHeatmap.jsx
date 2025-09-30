import React, { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { 
  Map, 
  MapPin, 
  AlertTriangle, 
  TrendingUp, 
  Cloud, 
  Users,
  FileText,
  Filter,
  Layers,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Download,
  Eye,
  X
} from 'lucide-react'

const GeoRiskHeatmap = ({ onClose }) => {
  const { t } = useLanguage()
  const [mapData, setMapData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [selectedState, setSelectedState] = useState(null)
  const [riskLayers, setRiskLayers] = useState({
    weather: true,
    terrain: true,
    vendor: true,
    permits: true,
    overall: true
  })
  const [zoomLevel, setZoomLevel] = useState(1)
  const [timeRange, setTimeRange] = useState('30days')

  // Mock data for demonstration
  const mockMapData = {
    states: [
      {
        id: 'kerala',
        name: 'Kerala',
        coordinates: { x: 200, y: 400 },
        riskLevel: 'high',
        overallRisk: 0.85,
        factors: {
          weather: 0.90,
          terrain: 0.75,
          vendor: 0.60,
          permits: 0.70
        },
        projects: [
          { id: 'PG-2024-001', name: 'Kerala Forest Line', risk: 0.88, status: 'high-risk' },
          { id: 'PG-2024-002', name: 'Kerala Coastal Project', risk: 0.82, status: 'high-risk' }
        ],
        alerts: 3,
        lastUpdated: '2024-09-28'
      },
      {
        id: 'karnataka',
        name: 'Karnataka',
        coordinates: { x: 150, y: 350 },
        riskLevel: 'medium',
        overallRisk: 0.65,
        factors: {
          weather: 0.70,
          terrain: 0.60,
          vendor: 0.55,
          permits: 0.70
        },
        projects: [
          { id: 'PG-2024-003', name: 'Karnataka Urban Line', risk: 0.62, status: 'medium-risk' },
          { id: 'PG-2024-004', name: 'Karnataka Forest Project', risk: 0.68, status: 'medium-risk' }
        ],
        alerts: 1,
        lastUpdated: '2024-09-28'
      },
      {
        id: 'tamil-nadu',
        name: 'Tamil Nadu',
        coordinates: { x: 250, y: 380 },
        riskLevel: 'high',
        overallRisk: 0.80,
        factors: {
          weather: 0.85,
          terrain: 0.70,
          vendor: 0.65,
          permits: 0.75
        },
        projects: [
          { id: 'PG-2024-005', name: 'Tamil Nadu Coastal Line', risk: 0.85, status: 'high-risk' },
          { id: 'PG-2024-006', name: 'Tamil Nadu Forest Line', risk: 0.75, status: 'high-risk' }
        ],
        alerts: 2,
        lastUpdated: '2024-09-28'
      },
      {
        id: 'mumbai',
        name: 'Mumbai',
        coordinates: { x: 100, y: 300 },
        riskLevel: 'medium',
        overallRisk: 0.60,
        factors: {
          weather: 0.55,
          terrain: 0.45,
          vendor: 0.70,
          permits: 0.80
        },
        projects: [
          { id: 'PG-2024-007', name: 'Mumbai Urban Project', risk: 0.58, status: 'medium-risk' }
        ],
        alerts: 1,
        lastUpdated: '2024-09-28'
      },
      {
        id: 'delhi',
        name: 'Delhi',
        coordinates: { x: 180, y: 200 },
        riskLevel: 'low',
        overallRisk: 0.45,
        factors: {
          weather: 0.40,
          terrain: 0.30,
          vendor: 0.50,
          permits: 0.60
        },
        projects: [
          { id: 'PG-2024-008', name: 'Delhi Metro Line', risk: 0.42, status: 'low-risk' }
        ],
        alerts: 0,
        lastUpdated: '2024-09-28'
      },
      {
        id: 'bihar',
        name: 'Bihar',
        coordinates: { x: 300, y: 250 },
        riskLevel: 'critical',
        overallRisk: 0.92,
        factors: {
          weather: 0.95,
          terrain: 0.80,
          vendor: 0.75,
          permits: 0.85
        },
        projects: [
          { id: 'PG-2024-009', name: 'Bihar Transmission Line', risk: 0.90, status: 'critical' },
          { id: 'PG-2024-010', name: 'Bihar Rural Project', risk: 0.94, status: 'critical' }
        ],
        alerts: 5,
        lastUpdated: '2024-09-28'
      }
    ],
    riskTrends: {
      '7days': { overall: 0.72, weather: 0.80, terrain: 0.65, vendor: 0.60, permits: 0.70 },
      '30days': { overall: 0.68, weather: 0.75, terrain: 0.62, vendor: 0.58, permits: 0.68 },
      '90days': { overall: 0.65, weather: 0.70, terrain: 0.60, vendor: 0.55, permits: 0.65 }
    }
  }

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setMapData(mockMapData)
      setLoading(false)
    }, 1000)
  }, [])

  const getRiskColor = (riskLevel, riskValue) => {
    if (riskLevel === 'critical' || riskValue >= 0.9) return 'bg-red-600'
    if (riskLevel === 'high' || riskValue >= 0.7) return 'bg-red-500'
    if (riskLevel === 'medium' || riskValue >= 0.5) return 'bg-yellow-500'
    if (riskLevel === 'low' || riskValue >= 0.3) return 'bg-green-500'
    return 'bg-green-400'
  }

  const getRiskTextColor = (riskLevel, riskValue) => {
    if (riskLevel === 'critical' || riskValue >= 0.9) return 'text-red-600'
    if (riskLevel === 'high' || riskValue >= 0.7) return 'text-red-500'
    if (riskLevel === 'medium' || riskValue >= 0.5) return 'text-yellow-500'
    if (riskLevel === 'low' || riskValue >= 0.3) return 'text-green-500'
    return 'text-green-400'
  }

  const getRiskSize = (riskValue) => {
    const baseSize = 20
    const maxSize = 60
    return Math.max(baseSize, Math.min(maxSize, baseSize + (riskValue * 40)))
  }

  const toggleLayer = (layer) => {
    setRiskLayers(prev => ({
      ...prev,
      [layer]: !prev[layer]
    }))
  }

  const handleStateClick = (state) => {
    setSelectedState(selectedState?.id === state.id ? null : state)
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center space-x-3">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
            <span className="text-lg font-medium">Loading risk heatmap...</span>
          </div>
        </div>
      </div>
    )
  }

  if (!mapData) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Map className="w-8 h-8 text-blue-500" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{t('geoRiskMap')}</h3>
              <p className="text-gray-600">Real-time project risk visualization across India</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row h-[calc(90vh-120px)]">
          {/* Map Area */}
          <div className="flex-1 relative bg-gray-100 min-h-[400px] lg:min-h-0">
            {/* Map Controls */}
            <div className="absolute top-4 left-4 z-10 space-y-2">
              <button 
                onClick={() => setZoomLevel(prev => Math.min(3, prev + 0.5))}
                className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.5))}
                className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>

            {/* Time Range Selector */}
            <div className="absolute top-4 right-4 z-10">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 bg-white rounded-lg shadow-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
              </select>
            </div>

            {/* Map SVG */}
            <div className="w-full h-full flex items-center justify-center p-4">
              <svg 
                width="100%" 
                height="100%" 
                viewBox="0 0 500 500" 
                className="transform transition-transform duration-300"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                {/* India Outline (simplified) */}
                <path
                  d="M100,200 L150,180 L200,200 L250,190 L300,200 L350,180 L400,200 L420,250 L400,300 L350,320 L300,310 L250,320 L200,310 L150,320 L100,300 Z"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="2"
                />
                
                {/* State Risk Points */}
                {mapData.states.map((state) => (
                  <g key={state.id}>
                    {/* Risk Circle */}
                    <circle
                      cx={state.coordinates.x}
                      cy={state.coordinates.y}
                      r={getRiskSize(state.overallRisk)}
                      fill={getRiskColor(state.riskLevel, state.overallRisk)}
                      fillOpacity="0.7"
                      stroke="white"
                      strokeWidth="2"
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => handleStateClick(state)}
                    />
                    
                    {/* State Name */}
                    <text
                      x={state.coordinates.x}
                      y={state.coordinates.y + 5}
                      textAnchor="middle"
                      className="text-sm font-semibold fill-white pointer-events-none"
                    >
                      {state.name}
                    </text>
                    
                    {/* Risk Percentage */}
                    <text
                      x={state.coordinates.x}
                      y={state.coordinates.y - 5}
                      textAnchor="middle"
                      className="text-xs font-bold fill-white pointer-events-none"
                    >
                      {Math.round(state.overallRisk * 100)}%
                    </text>
                    
                    {/* Alert Indicator */}
                    {state.alerts > 0 && (
                      <circle
                        cx={state.coordinates.x + getRiskSize(state.overallRisk) - 5}
                        cy={state.coordinates.y - getRiskSize(state.overallRisk) + 5}
                        r="8"
                        fill="red"
                        stroke="white"
                        strokeWidth="2"
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Risk Levels</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-600 rounded"></div>
                  <span className="text-sm text-gray-700">Critical (90%+)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-sm text-gray-700">High (70-89%)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span className="text-sm text-gray-700">Medium (50-69%)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-700">Low (30-49%)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-400 rounded"></div>
                  <span className="text-sm text-gray-700">Very Low (&lt;30%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-gray-200 bg-gray-50 overflow-y-auto">
            {/* Layer Controls */}
            <div className="p-4 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Risk Layers</h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(riskLayers).map(([layer, enabled]) => (
                  <label key={layer} className="flex items-center space-x-2 cursor-pointer p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => toggleLayer(layer)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">{layer} Risk</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Risk Trends */}
            <div className="p-4 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Risk Trends</h4>
              <div className="space-y-2">
                {Object.entries(mapData.riskTrends[timeRange]).map(([factor, value]) => (
                  <div key={factor} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 capitalize">{factor}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getRiskColor('', value)}`}
                          style={{ width: `${value * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {Math.round(value * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected State Details */}
            {selectedState ? (
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-3">{selectedState.name}</h4>
                
                {/* Overall Risk */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Risk</span>
                    <span className={`font-semibold ${getRiskTextColor(selectedState.riskLevel, selectedState.overallRisk)}`}>
                      {Math.round(selectedState.overallRisk * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getRiskColor(selectedState.riskLevel, selectedState.overallRisk)}`}
                      style={{ width: `${selectedState.overallRisk * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Risk Factors */}
                <div className="mb-4">
                  <h5 className="font-medium text-gray-900 mb-2">Risk Factors</h5>
                  <div className="space-y-2">
                    {Object.entries(selectedState.factors).map(([factor, value]) => (
                      <div key={factor} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 capitalize">{factor}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-12 bg-gray-200 rounded-full h-1.5">
                            <div 
                              className={`h-1.5 rounded-full ${getRiskColor('', value)}`}
                              style={{ width: `${value * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-900">{Math.round(value * 100)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="mb-4">
                  <h5 className="font-medium text-gray-900 mb-2">Projects ({selectedState.projects.length})</h5>
                  <div className="space-y-2">
                    {selectedState.projects.map((project) => (
                      <div key={project.id} className="p-3 bg-white rounded-lg border border-gray-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{project.name}</p>
                            <p className="text-xs text-gray-500">{project.id}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm font-semibold ${getRiskTextColor('', project.risk)}`}>
                              {Math.round(project.risk * 100)}%
                            </p>
                            <p className="text-xs text-gray-500 capitalize">{project.status}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alerts */}
                {selectedState.alerts > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-sm font-medium text-red-900">
                        {selectedState.alerts} Active Alert{selectedState.alerts > 1 ? 's' : ''}
                      </span>
                    </div>
                    <p className="text-xs text-red-700 mt-1">
                      Immediate attention required
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-600">Click on a state to view details</p>
                <p className="text-sm text-gray-500 mt-1">Risk levels are shown by circle size and color</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GeoRiskHeatmap