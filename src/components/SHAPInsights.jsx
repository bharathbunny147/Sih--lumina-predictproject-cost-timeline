import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'

function SHAPInsights({ insights }) {
  const getImpactColor = (impact) => {
    if (impact > 0.2) return 'text-red-600'
    if (impact > 0.1) return 'text-orange-600'
    return 'text-yellow-600'
  }

  const getImpactIcon = (impact) => {
    if (impact > 0.2) return <AlertTriangle className="h-4 w-4" />
    return <TrendingUp className="h-4 w-4" />
  }

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <TrendingUp className="h-5 w-5 text-primary-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">AI Risk Insights</h3>
      </div>
      
      <p className="text-gray-600 mb-6">
        Top risk factors identified by our AI model that are most likely to impact this project's timeline and cost.
      </p>

      <div className="space-y-4">
        {insights.topRiskFactors.map((factor, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center">
                <span className={`${getImpactColor(factor.impact)} mr-2`}>
                  {getImpactIcon(factor.impact)}
                </span>
                <h4 className="font-medium text-gray-900 capitalize">
                  {factor.feature.replace(/_/g, ' ')}
                </h4>
              </div>
              <span className={`text-sm font-medium ${getImpactColor(factor.impact)}`}>
                {(factor.impact * 100).toFixed(0)}% impact
              </span>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{factor.description}</p>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  factor.impact > 0.2 ? 'bg-red-500' : 
                  factor.impact > 0.1 ? 'bg-orange-500' : 'bg-yellow-500'
                }`}
                style={{ width: `${Math.min(factor.impact * 500, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Recommendations</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Expedite forest clearance permit application</li>
          <li>• Consider alternative vendor with higher reliability score</li>
          <li>• Adjust construction timeline to avoid monsoon overlap</li>
          <li>• Implement additional weather protection measures</li>
        </ul>
      </div>
    </div>
  )
}

export default SHAPInsights
