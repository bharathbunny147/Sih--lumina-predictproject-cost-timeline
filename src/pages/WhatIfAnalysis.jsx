import { useState } from 'react'
import { 
  Play, 
  RotateCcw, 
  TrendingUp, 
  AlertTriangle,
  DollarSign,
  Clock,
  Users,
  Settings
} from 'lucide-react'
import WhatIfResults from '../components/WhatIfResults'
import ScenarioBuilder from '../components/ScenarioBuilder'

function WhatIfAnalysis() {
  const [scenarios, setScenarios] = useState([])
  const [currentScenario, setCurrentScenario] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const defaultProject = {
    id: 'P1001',
    name: 'Northern Transmission Line',
    plannedCost: 150000000,
    plannedDuration: 230,
    vendor: 'PowerGrid Solutions',
    terrain: 'hilly',
    weather: {
      monsoonOverlap: true,
      avgRainfall: 320
    },
    permits: {
      forestClearance: 'pending',
      environmental: 'approved'
    }
  }

  const runAnalysis = async (scenario) => {
    setIsAnalyzing(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock results based on scenario changes
    const results = {
      original: {
        delayProbability: 0.78,
        expectedDelay: 45,
        costVariance: 0.18,
        riskLevel: 'high'
      },
      predicted: {
        delayProbability: scenario.vendor === 'Alternative Vendor' ? 0.45 : 0.78,
        expectedDelay: scenario.manpowerIncrease ? 25 : 45,
        costVariance: scenario.manpowerIncrease ? 0.12 : 0.18,
        riskLevel: scenario.vendor === 'Alternative Vendor' ? 'medium' : 'high'
      },
      changes: {
        delayProbability: scenario.vendor === 'Alternative Vendor' ? -0.33 : 0,
        expectedDelay: scenario.manpowerIncrease ? -20 : 0,
        costVariance: scenario.manpowerIncrease ? -0.06 : 0
      }
    }
    
    setCurrentScenario({ ...scenario, results })
    setIsAnalyzing(false)
  }

  const resetAnalysis = () => {
    setCurrentScenario(null)
    setScenarios([])
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">What-If Analysis</h1>
          <p className="text-gray-600">Test different scenarios and see their impact on project outcomes</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={resetAnalysis}
            className="btn-secondary flex items-center"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Builder */}
        <div className="space-y-6">
          <ScenarioBuilder 
            project={defaultProject}
            onRunAnalysis={runAnalysis}
            isAnalyzing={isAnalyzing}
          />
          
          {/* Saved Scenarios */}
          {scenarios.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Saved Scenarios</h3>
              <div className="space-y-2">
                {scenarios.map((scenario, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{scenario.name}</p>
                      <p className="text-sm text-gray-600">
                        {scenario.changes.map(change => `${change.parameter}: ${change.value}`).join(', ')}
                      </p>
                    </div>
                    <button 
                      onClick={() => runAnalysis(scenario)}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      Run Again
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div>
          {currentScenario ? (
            <WhatIfResults scenario={currentScenario} />
          ) : (
            <div className="card text-center py-12">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Analysis Yet</h3>
              <p className="text-gray-600 mb-4">
                Configure a scenario and run the analysis to see predicted outcomes
              </p>
              <p className="text-sm text-gray-500">
                Try changing vendor, increasing manpower, or adjusting timeline parameters
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Tips */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Analysis Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start">
            <Users className="h-5 w-5 text-blue-600 mr-3 mt-1" />
            <div>
              <h4 className="font-medium text-gray-900">Manpower Changes</h4>
              <p className="text-sm text-gray-600">Increase team size to reduce timeline risk</p>
            </div>
          </div>
          <div className="flex items-start">
            <Settings className="h-5 w-5 text-green-600 mr-3 mt-1" />
            <div>
              <h4 className="font-medium text-gray-900">Vendor Selection</h4>
              <p className="text-sm text-gray-600">Compare different vendor reliability scores</p>
            </div>
          </div>
          <div className="flex items-start">
            <Clock className="h-5 w-5 text-orange-600 mr-3 mt-1" />
            <div>
              <h4 className="font-medium text-gray-900">Timeline Adjustments</h4>
              <p className="text-sm text-gray-600">Avoid monsoon season for better outcomes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhatIfAnalysis
