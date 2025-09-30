import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  DollarSign,
  ArrowRight,
  Filter,
  Download,
  Cloud,
  Bot,
  RefreshCw,
  Search as SearchIcon,
  Map,
  Bell,
  PlusCircle,
  BarChart3,
  Package
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useApi } from '../hooks/useApi'
import { formatIndianCurrency, formatIndianUnits } from '../utils/currency'
import ProjectCard from '../components/ProjectCard'
import RiskChart from '../components/RiskChart'
import KPIStats from '../components/KPIStats'
import WeatherForecast from '../components/WeatherForecast'
import AIRiskAssistant from '../components/AIRiskAssistant'
import AutoReplanMode from '../components/AutoReplanMode'
import DelayPatternDetective from '../components/DelayPatternDetective'
import GeoRiskHeatmap from '../components/GeoRiskHeatmap'
import SmartDelayAlarm from '../components/SmartDelayAlarm'
import NewProjectAnalysis from '../components/NewProjectAnalysis'
import SmartProcurementPredictor from '../components/SmartProcurementPredictor'

// Mock data for demonstration
const mockProjects = [
  {
    id: 'P1001',
    name: 'Northern Transmission Line',
    type: 'overhead_line',
    region: 'North',
    plannedCost: 150000000,
    plannedEnd: '2025-01-20',
    riskLevel: 'high',
    delayProbability: 0.78,
    expectedDelay: 45,
    costVariance: 0.18,
    status: 'in_progress'
  },
  {
    id: 'P1002',
    name: 'Central Substation Upgrade',
    type: 'substation',
    region: 'Central',
    plannedCost: 80000000,
    plannedEnd: '2024-12-15',
    riskLevel: 'medium',
    delayProbability: 0.45,
    expectedDelay: 15,
    costVariance: 0.08,
    status: 'planning'
  },
  {
    id: 'P1003',
    name: 'Southern Underground Cable',
    type: 'underground_cable',
    region: 'South',
    plannedCost: 200000000,
    plannedEnd: '2025-06-30',
    riskLevel: 'low',
    delayProbability: 0.25,
    expectedDelay: 5,
    costVariance: 0.03,
    status: 'planning'
  }
]

function Dashboard() {
  const { t } = useLanguage()
  const { getProjects, loading, error } = useApi()
  const [projects, setProjects] = useState(mockProjects)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showWeatherForecast, setShowWeatherForecast] = useState(false)
  const [showAIAssistant, setShowAIAssistant] = useState(false)
  const [showAutoReplan, setShowAutoReplan] = useState(false)
  const [showPatternDetective, setShowPatternDetective] = useState(false)
  const [showGeoRiskMap, setShowGeoRiskMap] = useState(false)
  const [showDelayAlarm, setShowDelayAlarm] = useState(false)
  const [showNewProjectAnalysis, setShowNewProjectAnalysis] = useState(false)
  const [showProcurementPredictor, setShowProcurementPredictor] = useState(false)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects()
        setProjects(data || mockProjects)
      } catch (err) {
        console.error('Failed to fetch projects:', err)
        // Use mock data as fallback
      }
    }
    fetchProjects()
  }, [getProjects])

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.riskLevel === filter
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const highRiskProjects = projects.filter(p => p.riskLevel === 'high').length
  const totalPlannedCost = projects.reduce((sum, p) => sum + p.plannedCost, 0)
  const avgDelayProbability = projects.reduce((sum, p) => sum + p.delayProbability, 0) / projects.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('projectDashboard')}</h1>
          <p className="text-gray-600">{t('monitorAndPredict')}</p>
        </div>
        <div className="flex space-x-3">
          <button 
            className="btn-secondary flex items-center"
            onClick={() => {
              // Export functionality
              const dataStr = JSON.stringify(projects, null, 2)
              const dataBlob = new Blob([dataStr], {type: 'application/json'})
              const url = URL.createObjectURL(dataBlob)
              const link = document.createElement('a')
              link.href = url
              link.download = 'powerpredict-projects.json'
              link.click()
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            {t('export')} Report
          </button>
          <button 
            className="btn-primary flex items-center"
            onClick={() => setShowNewProjectAnalysis(true)}
          >
            <PlusCircle className="h-4 w-4 mr-2" />
            {t('newProjectAnalysis')}
          </button>
          <Link to="/what-if" className="btn-primary flex items-center">
            <ArrowRight className="h-4 w-4 mr-2" />
            {t('whatIfAnalysis')}
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <KPIStats 
        totalProjects={projects.length}
        highRiskProjects={highRiskProjects}
        totalPlannedCost={totalPlannedCost}
        avgDelayProbability={avgDelayProbability}
      />

      {/* Risk Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskChart projects={projects} />
        
        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('quickActions')}</h3>
          <div className="space-y-3">
            <Link to="/what-if" className="block p-3 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-primary-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">{t('whatIfAnalysis')}</p>
                  <p className="text-sm text-gray-600">{t('testDifferentScenarios')}</p>
                </div>
              </div>
            </Link>
            <button 
              onClick={() => setShowDelayAlarm(true)}
              className="w-full p-3 bg-warning-50 rounded-lg hover:bg-warning-100 transition-colors text-left"
            >
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-warning-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">{t('riskAlert')}</p>
                  <p className="text-sm text-gray-600">{t('reviewHighRiskProjects')}</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* AI-Powered Features */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">🧠 AI-Powered Intelligence</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button 
            onClick={() => setShowWeatherForecast(true)}
            className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all text-left border border-blue-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <Cloud className="w-6 h-6 text-blue-600" />
              <h4 className="font-semibold text-gray-900">{t('weatherForecast')}</h4>
            </div>
            <p className="text-sm text-gray-600">7-day risk predictions like weather forecast</p>
          </button>

          <button 
            onClick={() => setShowAIAssistant(true)}
            className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all text-left border border-purple-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <Bot className="w-6 h-6 text-purple-600" />
              <h4 className="font-semibold text-gray-900">{t('aiAssistant')}</h4>
            </div>
            <p className="text-sm text-gray-600">Ask questions about project risks and get AI insights</p>
          </button>

          <button 
            onClick={() => setShowAutoReplan(true)}
            className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:from-green-100 hover:to-green-200 transition-all text-left border border-green-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <RefreshCw className="w-6 h-6 text-green-600" />
              <h4 className="font-semibold text-gray-900">{t('autoReplan')}</h4>
            </div>
            <p className="text-sm text-gray-600">Auto-generate revised schedules when delays are detected</p>
          </button>

          <button 
            onClick={() => setShowPatternDetective(true)}
            className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg hover:from-orange-100 hover:to-orange-200 transition-all text-left border border-orange-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <SearchIcon className="w-6 h-6 text-orange-600" />
              <h4 className="font-semibold text-gray-900">{t('patternDetective')}</h4>
            </div>
            <p className="text-sm text-gray-600">Discover delay patterns from 1000+ historical projects</p>
          </button>

          <button 
            onClick={() => setShowGeoRiskMap(true)}
            className="p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg hover:from-red-100 hover:to-red-200 transition-all text-left border border-red-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <Map className="w-6 h-6 text-red-600" />
              <h4 className="font-semibold text-gray-900">{t('geoRiskMap')}</h4>
            </div>
            <p className="text-sm text-gray-600">Real-time risk heatmap across Indian states</p>
          </button>

          <button 
            onClick={() => setShowDelayAlarm(true)}
            className="p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg hover:from-yellow-100 hover:to-yellow-200 transition-all text-left border border-yellow-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <Bell className="w-6 h-6 text-yellow-600" />
              <h4 className="font-semibold text-gray-900">{t('delayAlarm')}</h4>
            </div>
            <p className="text-sm text-gray-600">Smart early warning system for project delays</p>
          </button>

          <button 
            onClick={() => setShowProcurementPredictor(true)}
            className="p-4 bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg hover:from-indigo-100 hover:to-indigo-200 transition-all text-left border border-indigo-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <Package className="w-6 h-6 text-indigo-600" />
              <h4 className="font-semibold text-gray-900">{t('procurementPredictor')}</h4>
            </div>
            <p className="text-sm text-gray-600">Predict material shortages and optimize procurement</p>
          </button>
        </div>
      </div>

      {/* Projects List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Projects</h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Projects</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Modal Components */}
      {showWeatherForecast && (
        <WeatherForecast 
          projectId="P1001" 
          onClose={() => setShowWeatherForecast(false)} 
        />
      )}
      
      {showAIAssistant && (
        <AIRiskAssistant 
          projectId="P1001" 
          onClose={() => setShowAIAssistant(false)} 
        />
      )}
      
      {showAutoReplan && (
        <AutoReplanMode 
          projectId="P1001" 
          onClose={() => setShowAutoReplan(false)} 
        />
      )}
      
      {showPatternDetective && (
        <DelayPatternDetective 
          onClose={() => setShowPatternDetective(false)} 
        />
      )}
      
      {showGeoRiskMap && (
        <GeoRiskHeatmap 
          onClose={() => setShowGeoRiskMap(false)} 
        />
      )}
      
      {showDelayAlarm && (
        <SmartDelayAlarm 
          onClose={() => setShowDelayAlarm(false)} 
        />
      )}
      
      {showNewProjectAnalysis && (
        <NewProjectAnalysis 
          onClose={() => setShowNewProjectAnalysis(false)} 
        />
      )}
      
      {showProcurementPredictor && (
        <SmartProcurementPredictor 
          onClose={() => setShowProcurementPredictor(false)} 
        />
      )}
    </div>
  )
}

export default Dashboard
