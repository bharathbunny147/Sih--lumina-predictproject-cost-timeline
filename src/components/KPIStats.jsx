import { 
  FolderOpen, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp 
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { formatIndianUnits } from '../utils/currency'

function KPIStats({ totalProjects, highRiskProjects, totalPlannedCost, avgDelayProbability }) {
  const { t } = useLanguage()
  
  const stats = [
    {
      name: t('totalProjects'),
      value: totalProjects,
      icon: FolderOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: t('highRiskProjects'),
      value: highRiskProjects,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      name: t('totalPlannedCost'),
      value: formatIndianUnits(totalPlannedCost),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: t('avgDelayRisk'),
      value: `${(avgDelayProbability * 100).toFixed(0)}%`,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.name} className="card">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default KPIStats
