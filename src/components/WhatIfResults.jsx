import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  DollarSign,
  Clock,
  BarChart3
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function WhatIfResults({ scenario }) {
  const { original, predicted, changes } = scenario.results

  const getChangeIcon = (value) => {
    if (value > 0) return <TrendingUp className="h-4 w-4 text-red-600" />
    if (value < 0) return <TrendingDown className="h-4 w-4 text-green-600" />
    return <CheckCircle className="h-4 w-4 text-gray-600" />
  }

  const getChangeColor = (value) => {
    if (value > 0) return 'text-red-600'
    if (value < 0) return 'text-green-600'
    return 'text-gray-600'
  }

  const formatChange = (value, isPercentage = false) => {
    const sign = value > 0 ? '+' : ''
    const formatted = isPercentage ? `${sign}${(value * 100).toFixed(1)}%` : `${sign}${value.toFixed(1)}`
    return formatted
  }

  const chartData = [
    { metric: 'Delay Probability', original: original.delayProbability * 100, predicted: predicted.delayProbability * 100 },
    { metric: 'Expected Delay', original: original.expectedDelay, predicted: predicted.expectedDelay },
    { metric: 'Cost Variance', original: original.costVariance * 100, predicted: predicted.costVariance * 100 }
  ]

  return (
    <div className="space-y-6">
      {/* Scenario Summary */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Analysis Results</h3>
          <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
            {scenario.name || 'Unnamed Scenario'}
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
            </div>
            <p className="text-sm text-gray-600">Delay Probability</p>
            <p className="text-2xl font-bold text-gray-900">
              {(predicted.delayProbability * 100).toFixed(0)}%
            </p>
            <p className={`text-sm ${getChangeColor(changes.delayProbability)}`}>
              {getChangeIcon(changes.delayProbability)}
              {formatChange(changes.delayProbability, true)}
            </p>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600">Expected Delay</p>
            <p className="text-2xl font-bold text-gray-900">
              {predicted.expectedDelay} days
            </p>
            <p className={`text-sm ${getChangeColor(changes.expectedDelay)}`}>
              {getChangeIcon(changes.expectedDelay)}
              {formatChange(changes.expectedDelay)}
            </p>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-600">Cost Variance</p>
            <p className="text-2xl font-bold text-gray-900">
              +{(predicted.costVariance * 100).toFixed(1)}%
            </p>
            <p className={`text-sm ${getChangeColor(changes.costVariance)}`}>
              {getChangeIcon(changes.costVariance)}
              {formatChange(changes.costVariance, true)}
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Before vs After Comparison</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [name === 'original' ? `${value.toFixed(1)}${value < 10 ? '%' : ''}` : `${value.toFixed(1)}${value < 10 ? '%' : ''}`, name === 'original' ? 'Original' : 'Predicted']}
              />
              <Bar dataKey="original" fill="#3b82f6" name="Original" />
              <Bar dataKey="predicted" fill="#f59e0b" name="Predicted" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Impact Analysis */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Impact Analysis</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-orange-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Risk Level Change</p>
                <p className="text-sm text-gray-600">
                  {original.riskLevel.toUpperCase()} → {predicted.riskLevel.toUpperCase()}
                </p>
              </div>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              predicted.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
              predicted.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {predicted.riskLevel.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-green-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Cost Impact</p>
                <p className="text-sm text-gray-600">
                  {changes.costVariance > 0 ? 'Increased' : 'Reduced'} cost variance by {Math.abs(changes.costVariance * 100).toFixed(1)}%
                </p>
              </div>
            </div>
            <span className={`text-sm font-medium ${getChangeColor(changes.costVariance)}`}>
              {formatChange(changes.costVariance, true)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Timeline Impact</p>
                <p className="text-sm text-gray-600">
                  {changes.expectedDelay > 0 ? 'Increased' : 'Reduced'} expected delay by {Math.abs(changes.expectedDelay)} days
                </p>
              </div>
            </div>
            <span className={`text-sm font-medium ${getChangeColor(changes.expectedDelay)}`}>
              {formatChange(changes.expectedDelay)}
            </span>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
        <div className="space-y-3">
          {changes.delayProbability < -0.1 && (
            <div className="flex items-start p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
              <div>
                <p className="font-medium text-green-900">Positive Impact Detected</p>
                <p className="text-sm text-green-700">
                  This scenario shows significant improvement in delay probability. Consider implementing these changes.
                </p>
              </div>
            </div>
          )}
          
          {changes.expectedDelay < -10 && (
            <div className="flex items-start p-3 bg-blue-50 rounded-lg">
              <TrendingDown className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900">Timeline Improvement</p>
                <p className="text-sm text-blue-700">
                  Significant reduction in expected delay. This scenario is highly recommended for timeline-sensitive projects.
                </p>
              </div>
            </div>
          )}
          
          {changes.costVariance > 0.05 && (
            <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-900">Cost Consideration</p>
                <p className="text-sm text-yellow-700">
                  This scenario may increase cost variance. Evaluate if the timeline benefits justify the additional costs.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default WhatIfResults
