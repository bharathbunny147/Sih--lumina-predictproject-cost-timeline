import React, { useState, useEffect } from 'react'
import { useApi } from '../hooks/useApi'
import { useLanguage } from '../context/LanguageContext'
import { formatIndianCurrency } from '../utils/currency'
import { 
  Plus, 
  FileText, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign,
  Cloud,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  BarChart3,
  Save,
  Send,
  Edit3,
  X,
  Clock
} from 'lucide-react'

const NewProjectAnalysis = ({ onClose }) => {
  // Save analysis to localStorage and dashboard
  const handleSaveAnalysis = () => {
    if (!analysis) return
    // Save to localStorage (can be replaced with API call for real backend)
    const savedAnalyses = JSON.parse(localStorage.getItem('savedProjectAnalyses') || '[]')
    const newAnalysis = {
      id: Date.now(),
      projectName: formData.projectName,
      projectId: formData.projectId,
      region: formData.region,
      projectType: formData.projectType,
      plannedStartDate: formData.plannedStartDate,
      plannedEndDate: formData.plannedEndDate,
      plannedCost: formData.plannedCost,
      analysis,
    }
    localStorage.setItem('savedProjectAnalyses', JSON.stringify([...savedAnalyses, newAnalysis]))
    // Optionally, show a toast or notification
    alert('Analysis saved to dashboard!')
    onClose()
  }
  // Validation function for required fields
  const validateForm = () => {
    const newErrors = {}
    if (!formData.projectName) newErrors.projectName = 'Project name is required.'
    if (!formData.projectId) newErrors.projectId = 'Project ID is required.'
    if (!formData.region) newErrors.region = 'Region is required.'
    if (!formData.projectType) newErrors.projectType = 'Project type is required.'
    if (!formData.plannedStartDate) newErrors.plannedStartDate = 'Planned start date is required.'
    if (!formData.plannedEndDate) newErrors.plannedEndDate = 'Planned end date is required.'
    if (!formData.plannedCost || isNaN(formData.plannedCost)) newErrors.plannedCost = 'Planned cost is required and must be a number.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Input handler for all fields
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: undefined }))
  }
  const vendors = [
    'ABC Construction Ltd',
    'XYZ Infrastructure',
    'PowerGrid Engineering',
    'L&T Construction',
    'Reliance Infrastructure',
    'New Vendor'
  ];
  const weatherZones = [
    'Tropical',
    'Subtropical',
    'Temperate',
    'Arid',
    'Monsoon',
    'Coastal'
  ];
  const terrains = [
    'Plain',
    'Hilly',
    'Forest',
    'Desert',
    'Coastal',
    'Urban',
    'Rural',
    'Mountain'
  ];
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    projectName: '',
    projectId: '',
    region: '',
    projectType: '',
    plannedStartDate: '',
    plannedEndDate: '',
    plannedCost: '',
    terrain: '',
    weatherZone: '',
    vendor: '',
    manpower: '',
    equipment: '',
    materials: '',
    permits: '',
    description: ''
  })
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})
  const { predictProject, error: apiError } = useApi()

  const projectTypes = [
    'Transmission Line',
    'Substation',
    'Distribution Network',
    'Renewable Energy',
    'Grid Modernization',
    'Rural Electrification'
  ]

  const regions = [
    'North Zone',
    'South Zone',
    'East Zone',
    'West Zone',
    'North East Zone',
    'Central Zone'
  ]

  const handleAnalyze = async () => {
    if (!validateForm()) {
      return
    }
    setLoading(true)
    setErrors({})
    try {
      // Map formData to backend expected format
      const payload = {
        project_id: formData.projectId,
        project_type: formData.projectType,
        planned_start: formData.plannedStartDate,
        planned_end: formData.plannedEndDate,
        planned_cost: Number(formData.plannedCost) || 0,
        region: formData.region,
        terrain_type: formData.terrain,
        vendor_id: formData.vendor,
        manpower: formData.manpower,
        equipment: formData.equipment,
        materials: formData.materials,
        permits: formData.permits,
        description: formData.description,
        weather_features: {
          avg_rainfall_mm: formData.avgRainfallMm || 0,
          monsoon_overlap: formData.weatherZone === 'Monsoon',
        },
        material_cost_index: {},
      }

      const backendResult = await predictProject(payload)
      if (!backendResult || backendResult.error) {
        setErrors({ api: backendResult?.error || 'Prediction failed. Please check backend connection.' })
        setStep(2)
        return
      }
      // Response adapter: map backend response to frontend structure
      const adaptedResult = {
        riskAssessment: {
          overallRisk: backendResult.prob_delay ?? 0,
          delayRisk: backendResult.prob_delay ?? 0,
          costOverrunRisk: backendResult.expected_cost_variance ?? 0,
          confidence: backendResult.explainability?.confidence_score ?? 0,
        },
        predictions: {
          expectedDelay: backendResult.expected_days_overrun ?? 0,
          expectedCostOverrun: backendResult.expected_cost_variance ?? 0,
          timeline: {
            optimistic: backendResult.expected_days_overrun ? Math.max(0, backendResult.expected_days_overrun - 10) : 0,
            realistic: backendResult.expected_days_overrun ?? 0,
            pessimistic: backendResult.expected_days_overrun ? backendResult.expected_days_overrun + 10 : 0,
          },
          cost: {
            optimistic: payload.planned_cost,
            realistic: payload.planned_cost * (1 + (backendResult.expected_cost_variance ?? 0)),
            pessimistic: payload.planned_cost * (1 + ((backendResult.expected_cost_variance ?? 0) + 0.1)),
          },
        },
        riskFactors: (backendResult.top_risk_features || []).map(f => ({
          name: f.factor || 'Unknown',
          impact: 0.5,
          description: f.impact || '',
          recommendation: backendResult.explainability?.recommendations?.[0] || '',
        })),
        recommendations: backendResult.explainability?.recommendations || [],
        mitigationStrategies: [],
        successProbability: {
          onTime: 1 - (backendResult.prob_delay ?? 0),
          onBudget: 1 - (backendResult.expected_cost_variance ?? 0),
          both: 1 - ((backendResult.prob_delay ?? 0) + (backendResult.expected_cost_variance ?? 0)) / 2,
        },
      }
      setAnalysis(adaptedResult)
      setStep(3)
    } catch (err) {
      setErrors({ api: apiError || err.message })
      setStep(2)
    } finally {
      setLoading(false)
    }
  }
  // ...existing code...

// ...existing code...

  const getRiskColor = (risk) => {
    if (risk >= 0.8) return 'text-red-600 bg-red-50'
    if (risk >= 0.6) return 'text-orange-600 bg-orange-50'
    if (risk >= 0.4) return 'text-yellow-600 bg-yellow-50'
    return 'text-green-600 bg-green-50'
  }

  const getRiskLevel = (risk) => {
    if (risk >= 0.8) return 'Critical'
    if (risk >= 0.6) return 'High'
    if (risk >= 0.4) return 'Medium'
    return 'Low'
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-6 h-6 animate-pulse text-blue-500" />
            <span className="text-lg font-medium">Analyzing project risks...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Plus className="w-8 h-8 text-blue-500" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{t('newProjectAnalysis')}</h3>
              <p className="text-gray-600">AI-powered risk assessment for new projects</p>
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
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                step >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                <FileText className="w-4 h-4" />
                <span>Project Details</span>
              </div>
              <div className={`w-8 h-0.5 ${step >= 2 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                step >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                <BarChart3 className="w-4 h-4" />
                <span>Risk Analysis</span>
              </div>
              <div className={`w-8 h-0.5 ${step >= 3 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                step >= 3 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                <CheckCircle className="w-4 h-4" />
                <span>Results</span>
              </div>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-gray-900">Project Information</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={formData.projectName}
                    onChange={(e) => handleInputChange('projectName', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.projectName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter project name"
                  />
                  {errors.projectName && (
                    <p className="mt-1 text-sm text-red-600">{errors.projectName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project ID *
                  </label>
                  <input
                    type="text"
                    value={formData.projectId}
                    onChange={(e) => handleInputChange('projectId', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.projectId ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., PG-2024-001"
                  />
                  {errors.projectId && (
                    <p className="mt-1 text-sm text-red-600">{errors.projectId}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Region *
                  </label>
                  <select
                    value={formData.region}
                    onChange={(e) => handleInputChange('region', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.region ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select region</option>
                    {regions.map(region => (
                      <option key={region} value={region}>{region}</option>
                    ))}
                  </select>
                  {errors.region && (
                    <p className="mt-1 text-sm text-red-600">{errors.region}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Type *
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => handleInputChange('projectType', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.projectType ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1 text-sm text-red-600">{errors.projectType}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Planned Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.plannedStartDate}
                    onChange={(e) => handleInputChange('plannedStartDate', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.plannedStartDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.plannedStartDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.plannedStartDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Planned End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.plannedEndDate}
                    onChange={(e) => handleInputChange('plannedEndDate', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.plannedEndDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.plannedEndDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.plannedEndDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Planned Cost (₹) *
                  </label>
                  <input
                    type="number"
                    value={formData.plannedCost}
                    onChange={(e) => handleInputChange('plannedCost', parseFloat(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.plannedCost ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter cost in rupees"
                  />
                  {errors.plannedCost && (
                    <p className="mt-1 text-sm text-red-600">{errors.plannedCost}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Terrain
                  </label>
                  <select
                    value={formData.terrain}
                    onChange={(e) => handleInputChange('terrain', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select terrain</option>
                    {terrains.map(terrain => (
                      <option key={terrain} value={terrain}>{terrain}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weather Zone
                  </label>
                  <select
                    value={formData.weatherZone}
                    onChange={(e) => handleInputChange('weatherZone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select weather zone</option>
                    {weatherZones.map(zone => (
                      <option key={zone} value={zone}>{zone}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Vendor
                  </label>
                  <select
                    value={formData.vendor}
                    onChange={(e) => handleInputChange('vendor', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select vendor</option>
                    {vendors.map(vendor => (
                      <option key={vendor} value={vendor}>{vendor}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Manpower (workers)
                  </label>
                  <input
                    type="number"
                    value={formData.manpower}
                    onChange={(e) => handleInputChange('manpower', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Number of workers"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the project scope, objectives, and key requirements..."
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Next: Risk Analysis
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-gray-900">Risk Analysis Parameters</h4>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-semibold text-blue-900 mb-2">AI Analysis Preview</h5>
                <p className="text-blue-800 text-sm">
                  Our AI will analyze your project against 1000+ historical projects to identify:
                </p>
                <ul className="list-disc list-inside text-blue-800 text-sm mt-2 space-y-1">
                  <li>Delay probability based on similar projects</li>
                  <li>Cost overrun risk factors</li>
                  <li>Weather and terrain impact assessment</li>
                  <li>Vendor performance analysis</li>
                  <li>Permit processing timeline</li>
                  <li>Resource requirement optimization</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-3">Project Summary</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Project:</span>
                      <span className="font-medium">{formData.projectName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{formData.projectType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Region:</span>
                      <span className="font-medium">{formData.region}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">
                        {formData.plannedStartDate && formData.plannedEndDate ? 
                          Math.ceil((new Date(formData.plannedEndDate) - new Date(formData.plannedStartDate)) / (1000 * 60 * 60 * 24)) + ' days' : 
                          'N/A'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cost:</span>
                      <span className="font-medium">{formatIndianCurrency(formData.plannedCost)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-3">Risk Factors</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Terrain:</span>
                      <span className="font-medium">{formData.terrain || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weather:</span>
                      <span className="font-medium">{formData.weatherZone || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Vendor:</span>
                      <span className="font-medium">{formData.vendor || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Manpower:</span>
                      <span className="font-medium">{formData.manpower || 'Not specified'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className={`px-6 py-3 rounded-lg transition-colors flex items-center ${
                    loading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-blue-500 hover:bg-blue-600'
                  } text-white`}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Project'
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && analysis && (
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-gray-900">Analysis Results</h4>
              
              {/* Risk Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Risk</span>
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className={`text-2xl font-bold ${getRiskColor(analysis.riskAssessment.overallRisk)}`}>
                    {Math.round(analysis.riskAssessment.overallRisk * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">{getRiskLevel(analysis.riskAssessment.overallRisk)}</div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Delay Risk</span>
                    <Clock className="w-5 h-5 text-red-500" />
                  </div>
                  <div className={`text-2xl font-bold ${getRiskColor(analysis.riskAssessment.delayRisk)}`}>
                    {Math.round(analysis.riskAssessment.delayRisk * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">+{analysis.predictions.expectedDelay} days</div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Cost Risk</span>
                    <DollarSign className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className={`text-2xl font-bold ${getRiskColor(analysis.riskAssessment.costOverrunRisk)}`}>
                    {Math.round(analysis.riskAssessment.costOverrunRisk * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">+{Math.round(analysis.predictions.expectedCostOverrun * 100)}%</div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Confidence</span>
                    <BarChart3 className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {Math.round(analysis.riskAssessment.confidence * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">AI Confidence</div>
                </div>
              </div>

              {/* Risk Factors */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Risk Factors Analysis</h5>
                <div className="space-y-4">
                  {analysis.riskFactors.map((factor, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="font-medium text-gray-900">{factor.name}</h6>
                        <span className={`px-2 py-1 rounded-full text-sm font-medium ${getRiskColor(factor.impact)}`}>
                          {Math.round(factor.impact * 100)}%
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{factor.description}</p>
                      <p className="text-sm text-blue-600 font-medium">{factor.recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Predictions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h5 className="font-semibold text-gray-900 mb-4">Timeline Predictions</h5>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Optimistic:</span>
                      <span className="font-medium text-green-600">{analysis.predictions.timeline.optimistic} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Realistic:</span>
                      <span className="font-medium text-orange-600">{analysis.predictions.timeline.realistic} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pessimistic:</span>
                      <span className="font-medium text-red-600">{analysis.predictions.timeline.pessimistic} days</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h5 className="font-semibold text-gray-900 mb-4">Cost Predictions</h5>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Optimistic:</span>
                      <span className="font-medium text-green-600">{formatIndianCurrency(analysis.predictions.cost.optimistic)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Realistic:</span>
                      <span className="font-medium text-orange-600">{formatIndianCurrency(analysis.predictions.cost.realistic)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pessimistic:</span>
                      <span className="font-medium text-red-600">{formatIndianCurrency(analysis.predictions.cost.pessimistic)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">AI Recommendations</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {analysis.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start space-x-2 p-3 bg-blue-50 rounded">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mitigation Strategies */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Mitigation Strategies</h5>
                <div className="space-y-4">
                  {analysis.mitigationStrategies.map((strategy, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="font-medium text-gray-900">{strategy.strategy}</h6>
                        <span className="text-sm font-medium text-green-600">{formatIndianCurrency(strategy.cost)}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{strategy.impact}</p>
                      <p className="text-sm text-blue-600">{strategy.implementation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Success Probability */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Success Probability</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {Math.round(analysis.successProbability.onTime * 100)}%
                    </div>
                    <div className="text-sm text-gray-600">On Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {Math.round(analysis.successProbability.onBudget * 100)}%
                    </div>
                    <div className="text-sm text-gray-600">On Budget</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {Math.round(analysis.successProbability.both * 100)}%
                    </div>
                    <div className="text-sm text-gray-600">Both</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  New Analysis
                </button>
                <button
                  onClick={handleSaveAnalysis}
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Save className="w-4 h-4 inline mr-2" />
                  Save Analysis
                </button>
                <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Send className="w-4 h-4 inline mr-2" />
                  Submit Project
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
// ...existing code...

}
export default NewProjectAnalysis