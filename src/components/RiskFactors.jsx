import { AlertTriangle, CheckCircle, Clock, DollarSign } from 'lucide-react'

function RiskFactors({ project }) {
  const riskFactors = [
    {
      category: 'Vendor Risk',
      level: 'high',
      description: 'Vendor reliability score is below average',
      impact: 'High probability of delays due to vendor performance issues',
      mitigation: 'Consider alternative vendors or additional oversight'
    },
    {
      category: 'Permit Risk',
      level: 'high',
      description: 'Forest clearance permit delayed by 30+ days',
      impact: 'Construction start delayed, cascading to project completion',
      mitigation: 'Expedite permit process or adjust project timeline'
    },
    {
      category: 'Weather Risk',
      level: 'medium',
      description: 'Construction overlaps with monsoon season',
      impact: 'Weather delays during critical construction phases',
      mitigation: 'Implement weather protection measures or reschedule'
    },
    {
      category: 'Terrain Risk',
      level: 'medium',
      description: 'Hilly terrain increases construction complexity',
      impact: 'Slower progress and potential safety issues',
      mitigation: 'Additional equipment and specialized techniques required'
    }
  ]

  const getRiskIcon = (level) => {
    switch (level) {
      case 'high': return <AlertTriangle className="h-5 w-5 text-red-600" />
      case 'medium': return <Clock className="h-5 w-5 text-orange-600" />
      case 'low': return <CheckCircle className="h-5 w-5 text-green-600" />
      default: return <AlertTriangle className="h-5 w-5 text-gray-600" />
    }
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'border-red-200 bg-red-50'
      case 'medium': return 'border-orange-200 bg-orange-50'
      case 'low': return 'border-green-200 bg-green-50'
      default: return 'border-gray-200 bg-gray-50'
    }
  }

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <AlertTriangle className="h-5 w-5 text-orange-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Risk Factor Analysis</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {riskFactors.map((factor, index) => (
          <div key={index} className={`border rounded-lg p-4 ${getRiskColor(factor.level)}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                {getRiskIcon(factor.level)}
                <h4 className="font-medium text-gray-900 ml-2">{factor.category}</h4>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                factor.level === 'high' ? 'bg-red-100 text-red-800' :
                factor.level === 'medium' ? 'bg-orange-100 text-orange-800' :
                'bg-green-100 text-green-800'
              }`}>
                {factor.level.toUpperCase()}
              </span>
            </div>
            
            <p className="text-sm text-gray-700 mb-2">{factor.description}</p>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Impact:</strong> {factor.impact}
            </p>
            <p className="text-sm text-blue-700">
              <strong>Mitigation:</strong> {factor.mitigation}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Overall Risk Assessment</h4>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Project Risk Score</p>
            <p className="text-2xl font-bold text-red-600">78/100</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Recommended Actions</p>
            <p className="text-sm font-medium text-gray-900">Immediate intervention required</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RiskFactors
