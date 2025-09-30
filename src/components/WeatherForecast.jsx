import React, { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { formatIndianCurrency } from '../utils/currency'
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  MapPin,
  Clock,
  BarChart3
} from 'lucide-react'

const WeatherForecast = ({ projectId }) => {
  const { t } = useLanguage()
  const [forecastData, setForecastData] = useState(null)
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const [loading, setLoading] = useState(false)

  // Mock data for demonstration
  const mockForecastData = {
    week: {
      delayRisk: 0.75,
      costOverrunRisk: 0.60,
      confidence: 0.85,
      weatherImpact: 0.40,
      vendorRisk: 0.30,
      permitRisk: 0.20,
      predictions: [
        { day: 'Mon', delayRisk: 0.60, costRisk: 0.45, weather: 'sunny', temp: 32 },
        { day: 'Tue', delayRisk: 0.70, costRisk: 0.50, weather: 'cloudy', temp: 28 },
        { day: 'Wed', delayRisk: 0.85, costRisk: 0.65, weather: 'rainy', temp: 24 },
        { day: 'Thu', delayRisk: 0.80, costRisk: 0.60, weather: 'rainy', temp: 26 },
        { day: 'Fri', delayRisk: 0.65, costRisk: 0.55, weather: 'cloudy', temp: 29 },
        { day: 'Sat', delayRisk: 0.55, costRisk: 0.40, weather: 'sunny', temp: 31 },
        { day: 'Sun', delayRisk: 0.50, costRisk: 0.35, weather: 'sunny', temp: 33 }
      ]
    },
    month: {
      delayRisk: 0.68,
      costOverrunRisk: 0.55,
      confidence: 0.78,
      weatherImpact: 0.35,
      vendorRisk: 0.25,
      permitRisk: 0.15,
      predictions: [
        { week: 'Week 1', delayRisk: 0.60, costRisk: 0.45, weather: 'mixed' },
        { week: 'Week 2', delayRisk: 0.70, costRisk: 0.55, weather: 'rainy' },
        { week: 'Week 3', delayRisk: 0.75, costRisk: 0.60, weather: 'stormy' },
        { week: 'Week 4', delayRisk: 0.65, costRisk: 0.50, weather: 'sunny' }
      ]
    },
    quarter: {
      delayRisk: 0.72,
      costOverrunRisk: 0.58,
      confidence: 0.82,
      weatherImpact: 0.30,
      vendorRisk: 0.20,
      permitRisk: 0.10,
      predictions: [
        { month: 'Month 1', delayRisk: 0.65, costRisk: 0.50, weather: 'monsoon' },
        { month: 'Month 2', delayRisk: 0.75, costRisk: 0.60, weather: 'post-monsoon' },
        { month: 'Month 3', delayRisk: 0.70, costRisk: 0.55, weather: 'winter' }
      ]
    }
  }

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setForecastData(mockForecastData[selectedPeriod])
      setLoading(false)
    }, 1000)
  }, [selectedPeriod])

  const getRiskColor = (risk) => {
    if (risk >= 0.8) return 'text-red-600 bg-red-50'
    if (risk >= 0.6) return 'text-orange-600 bg-orange-50'
    if (risk >= 0.4) return 'text-yellow-600 bg-yellow-50'
    return 'text-green-600 bg-green-50'
  }

  const getRiskLevel = (risk) => {
    if (risk >= 0.8) return t('critical')
    if (risk >= 0.6) return t('high')
    if (risk >= 0.4) return t('medium')
    return t('low')
  }

  const getWeatherIcon = (weather) => {
    switch (weather) {
      case 'sunny': return <Sun className="w-5 h-5 text-yellow-500" />
      case 'cloudy': return <Cloud className="w-5 h-5 text-gray-500" />
      case 'rainy': return <CloudRain className="w-5 h-5 text-blue-500" />
      case 'stormy': return <AlertTriangle className="w-5 h-5 text-red-500" />
      default: return <Sun className="w-5 h-5 text-yellow-500" />
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!forecastData) return null

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Cloud className="w-6 h-6 text-blue-500" />
          <h3 className="text-xl font-semibold text-gray-900">{t('weatherForecast')}</h3>
        </div>
        
        <div className="flex space-x-2">
          {['week', 'month', 'quarter'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {period === 'week' ? t('nextWeek') : 
               period === 'month' ? t('nextMonth') : t('nextQuarter')}
            </button>
          ))}
        </div>
      </div>

      {/* Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('delayRisk')}</p>
              <p className="text-2xl font-bold text-red-600">
                {Math.round(forecastData.delayRisk * 100)}%
              </p>
              <p className="text-xs text-gray-500">{getRiskLevel(forecastData.delayRisk)}</p>
            </div>
            <Clock className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('costOverrunRisk')}</p>
              <p className="text-2xl font-bold text-orange-600">
                {Math.round(forecastData.costOverrunRisk * 100)}%
              </p>
              <p className="text-xs text-gray-500">{getRiskLevel(forecastData.costOverrunRisk)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('confidenceLevel')}</p>
              <p className="text-2xl font-bold text-blue-600">
                {Math.round(forecastData.confidence * 100)}%
              </p>
              <p className="text-xs text-gray-500">AI Confidence</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Risk Factors Breakdown */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Risk Factors</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <CloudRain className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium">Weather Impact</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${forecastData.weatherImpact * 100}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600">{Math.round(forecastData.weatherImpact * 100)}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium">Vendor Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${forecastData.vendorRisk * 100}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600">{Math.round(forecastData.vendorRisk * 100)}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-purple-500" />
              <span className="text-sm font-medium">Permit Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{ width: `${forecastData.permitRisk * 100}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600">{Math.round(forecastData.permitRisk * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily/Weekly/Monthly Predictions */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">
          {selectedPeriod === 'week' ? '7-Day Forecast' : 
           selectedPeriod === 'month' ? '4-Week Forecast' : '3-Month Forecast'}
        </h4>
        <div className="space-y-2">
          {forecastData.predictions.map((prediction, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getWeatherIcon(prediction.weather)}
                <div>
                  <p className="font-medium text-gray-900">
                    {prediction.day || prediction.week || prediction.month}
                  </p>
                  {prediction.temp && (
                    <p className="text-sm text-gray-500">{prediction.temp}°C</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-xs text-gray-500">Delay Risk</p>
                  <p className={`text-sm font-semibold ${getRiskColor(prediction.delayRisk).split(' ')[0]}`}>
                    {Math.round(prediction.delayRisk * 100)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Cost Risk</p>
                  <p className={`text-sm font-semibold ${getRiskColor(prediction.costRisk).split(' ')[0]}`}>
                    {Math.round(prediction.costRisk * 100)}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-lg font-semibold text-blue-900 mb-2">AI Recommendations</h4>
        <ul className="space-y-1 text-sm text-blue-800">
          <li>• Monitor weather forecasts closely for the next 3 days</li>
          <li>• Consider rescheduling outdoor activities during predicted rainy periods</li>
          <li>• Prepare backup vendors for critical materials</li>
          <li>• Expedite permit applications to reduce administrative delays</li>
        </ul>
      </div>
    </div>
  )
}

export default WeatherForecast
