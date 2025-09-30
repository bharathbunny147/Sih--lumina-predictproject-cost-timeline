import { useState } from 'react'
import { Play, Save, Plus } from 'lucide-react'

function ScenarioBuilder({ project, onRunAnalysis, isAnalyzing }) {
  const [scenario, setScenario] = useState({
    name: '',
    vendor: project.vendor,
    manpowerIncrease: 0,
    startDate: '2024-06-01',
    permitExpedited: false,
    weatherProtection: false
  })

  const handleChange = (field, value) => {
    setScenario(prev => ({ ...prev, [field]: value }))
  }

  const handleRunAnalysis = () => {
    const changes = []
    
    if (scenario.vendor !== project.vendor) {
      changes.push({ parameter: 'Vendor', value: scenario.vendor })
    }
    if (scenario.manpowerIncrease > 0) {
      changes.push({ parameter: 'Manpower', value: `+${scenario.manpowerIncrease}%` })
    }
    if (scenario.permitExpedited) {
      changes.push({ parameter: 'Permits', value: 'Expedited' })
    }
    if (scenario.weatherProtection) {
      changes.push({ parameter: 'Weather', value: 'Protection Added' })
    }

    onRunAnalysis({
      ...scenario,
      changes,
      originalProject: project
    })
  }

  const vendorOptions = [
    'PowerGrid Solutions',
    'Alternative Vendor',
    'Premium Construction Co.',
    'Reliable Builders Ltd.'
  ]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Scenario Builder</h3>
        <button className="btn-secondary flex items-center">
          <Save className="h-4 w-4 mr-2" />
          Save Template
        </button>
      </div>

      <div className="space-y-6">
        {/* Scenario Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Scenario Name
          </label>
          <input
            type="text"
            value={scenario.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g., Optimistic Vendor Change"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Vendor Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vendor
          </label>
          <select
            value={scenario.vendor}
            onChange={(e) => handleChange('vendor', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {vendorOptions.map(vendor => (
              <option key={vendor} value={vendor}>{vendor}</option>
            ))}
          </select>
        </div>

        {/* Manpower Increase */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Manpower Increase
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="range"
              min="0"
              max="50"
              value={scenario.manpowerIncrease}
              onChange={(e) => handleChange('manpowerIncrease', parseInt(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm font-medium text-gray-900 w-12">
              +{scenario.manpowerIncrease}%
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Increasing manpower can reduce timeline risk but increase costs
          </p>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Start Date
          </label>
          <input
            type="date"
            value={scenario.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={scenario.permitExpedited}
              onChange={(e) => handleChange('permitExpedited', e.target.checked)}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Expedite permit process (reduces delay risk)
            </span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={scenario.weatherProtection}
              onChange={(e) => handleChange('weatherProtection', e.target.checked)}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Add weather protection measures
            </span>
          </label>
        </div>

        {/* Run Analysis Button */}
        <button
          onClick={handleRunAnalysis}
          disabled={isAnalyzing}
          className="w-full btn-primary flex items-center justify-center"
        >
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Run Analysis
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default ScenarioBuilder
