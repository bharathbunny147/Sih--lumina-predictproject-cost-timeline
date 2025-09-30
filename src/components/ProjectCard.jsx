import { Link } from 'react-router-dom'
import { 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  MapPin,
  ArrowRight
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { formatIndianCurrency } from '../utils/currency'

function ProjectCard({ project }) {
  const { t } = useLanguage()
  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'risk-high'
      case 'medium': return 'risk-medium'
      case 'low': return 'risk-low'
      default: return 'risk-medium'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return 'bg-primary-100 text-primary-800'
      case 'planning': return 'bg-warning-100 text-warning-800'
      case 'completed': return 'bg-success-100 text-success-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
          <p className="text-sm text-gray-600">{project.id}</p>
        </div>
        <span className={`risk-indicator ${getRiskColor(project.riskLevel)}`}>
          {project.riskLevel.toUpperCase()} RISK
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2" />
          <span className="capitalize">{project.region} {t('region')}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign className="h-4 w-4 mr-2" />
          <span>{formatIndianCurrency(project.plannedCost)}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-2" />
          <span>{t('plannedEnd')} {new Date(project.plannedEnd).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">{t('delayProbability')}</span>
          <span className="font-medium">{(project.delayProbability * 100).toFixed(0)}%</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">{t('expectedDelay')}</span>
          <span className="font-medium">{project.expectedDelay} days</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">{t('costVariance')}</span>
          <span className="font-medium">+{(project.costVariance * 100).toFixed(1)}%</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
          {project.status.replace('_', ' ').toUpperCase()}
        </span>
        
        <Link 
          to={`/project/${project.id}`}
          className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          {t('viewDetails')}
          <ArrowRight className="h-4 w-4 ml-1" />
        </Link>
      </div>
    </div>
  )
}

export default ProjectCard
