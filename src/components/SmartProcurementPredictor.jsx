import React, { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { formatIndianCurrency } from '../utils/currency'
import { 
  Package, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  DollarSign,
  Truck,
  BarChart3,
  Calendar,
  MapPin,
  Users,
  FileText,
  Download,
  Eye,
  Filter,
  Search,
  X
} from 'lucide-react'

const SmartProcurementPredictor = ({ onClose }) => {
  const { t } = useLanguage()
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    material: 'all',
    supplier: 'all',
    urgency: 'all',
    region: 'all'
  })
  const [selectedPrediction, setSelectedPrediction] = useState(null)

  // Mock data for demonstration
  const mockPredictions = [
    {
      id: 1,
      material: 'Steel Conductors',
      category: 'Electrical',
      currentStock: 150,
      requiredStock: 500,
      shortageRisk: 0.85,
      urgency: 'critical',
      supplier: 'Tata Steel',
      leadTime: 45,
      price: 85000, // per ton
      priceTrend: 'increasing',
      priceChange: 0.12,
      globalSupplyRisk: 0.70,
      regionalAvailability: 0.60,
      alternativeSuppliers: [
        { name: 'JSW Steel', leadTime: 30, price: 82000, reliability: 0.85 },
        { name: 'SAIL', leadTime: 60, price: 78000, reliability: 0.90 },
        { name: 'International Steel Corp', leadTime: 90, price: 95000, reliability: 0.75 }
      ],
      recommendations: [
        'Place emergency order within 3 days',
        'Consider alternative suppliers',
        'Implement just-in-time inventory',
        'Negotiate bulk pricing with primary supplier'
      ],
      predictedShortageDate: '2024-10-15',
      lastUpdated: '2024-09-28T10:30:00Z'
    },
    {
      id: 2,
      material: 'Transformers (500kV)',
      category: 'Electrical',
      currentStock: 8,
      requiredStock: 15,
      shortageRisk: 0.65,
      urgency: 'high',
      supplier: 'BHEL',
      leadTime: 120,
      price: 2500000, // per unit
      priceTrend: 'stable',
      priceChange: 0.02,
      globalSupplyRisk: 0.45,
      regionalAvailability: 0.80,
      alternativeSuppliers: [
        { name: 'ABB India', leadTime: 90, price: 2800000, reliability: 0.95 },
        { name: 'Siemens', leadTime: 100, price: 2600000, reliability: 0.90 },
        { name: 'Crompton Greaves', leadTime: 110, price: 2400000, reliability: 0.85 }
      ],
      recommendations: [
        'Advance order placement recommended',
        'Consider modular transformer approach',
        'Evaluate rental options for short-term needs',
        'Coordinate with multiple suppliers'
      ],
      predictedShortageDate: '2024-11-20',
      lastUpdated: '2024-09-28T09:15:00Z'
    },
    {
      id: 3,
      material: 'Insulators (Porcelain)',
      category: 'Electrical',
      currentStock: 2000,
      requiredStock: 3000,
      shortageRisk: 0.45,
      urgency: 'medium',
      supplier: 'NGK Insulators',
      leadTime: 30,
      price: 2500, // per unit
      priceTrend: 'decreasing',
      priceChange: -0.05,
      globalSupplyRisk: 0.30,
      regionalAvailability: 0.85,
      alternativeSuppliers: [
        { name: 'Hindalco', leadTime: 25, price: 2300, reliability: 0.80 },
        { name: 'Bharat Heavy Electricals', leadTime: 35, price: 2400, reliability: 0.85 },
        { name: 'International Insulators', leadTime: 45, price: 2600, reliability: 0.90 }
      ],
      recommendations: [
        'Monitor inventory levels closely',
        'Consider price advantage with current supplier',
        'Plan procurement for next quarter',
        'Evaluate quality vs cost trade-offs'
      ],
      predictedShortageDate: '2024-12-10',
      lastUpdated: '2024-09-28T08:45:00Z'
    },
    {
      id: 4,
      material: 'Cable (XLPE)',
      category: 'Electrical',
      currentStock: 5000, // meters
      requiredStock: 8000,
      shortageRisk: 0.30,
      urgency: 'low',
      supplier: 'Polycab',
      leadTime: 15,
      price: 450, // per meter
      priceTrend: 'stable',
      priceChange: 0.01,
      globalSupplyRisk: 0.20,
      regionalAvailability: 0.95,
      alternativeSuppliers: [
        { name: 'Finolex Cables', leadTime: 12, price: 430, reliability: 0.88 },
        { name: 'Havells India', leadTime: 18, price: 460, reliability: 0.92 },
        { name: 'RR Kabel', leadTime: 20, price: 440, reliability: 0.85 }
      ],
      recommendations: [
        'Standard procurement timeline sufficient',
        'Consider bulk purchase for cost savings',
        'Monitor copper price fluctuations',
        'Maintain supplier relationships'
      ],
      predictedShortageDate: '2025-01-15',
      lastUpdated: '2024-09-28T07:30:00Z'
    }
  ]

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setPredictions(mockPredictions)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredPredictions = predictions.filter(prediction => {
    const matchesMaterial = filters.material === 'all' || prediction.material.toLowerCase().includes(filters.material.toLowerCase())
    const matchesSupplier = filters.supplier === 'all' || prediction.supplier.toLowerCase().includes(filters.supplier.toLowerCase())
    const matchesUrgency = filters.urgency === 'all' || prediction.urgency === filters.urgency
    const matchesRegion = filters.region === 'all' || prediction.regionalAvailability > 0.7
    
    return matchesMaterial && matchesSupplier && matchesUrgency && matchesRegion
  })

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200'
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low': return 'text-green-600 bg-green-50 border-green-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getRiskColor = (risk) => {
    if (risk >= 0.8) return 'text-red-600'
    if (risk >= 0.6) return 'text-orange-600'
    if (risk >= 0.4) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getPriceTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-red-500" />
      case 'decreasing': return <TrendingUp className="w-4 h-4 text-green-500 transform rotate-180" />
      case 'stable': return <BarChart3 className="w-4 h-4 text-blue-500" />
      default: return <BarChart3 className="w-4 h-4 text-gray-500" />
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center space-x-3">
            <Package className="w-6 h-6 animate-pulse text-blue-500" />
            <span className="text-lg font-medium">Analyzing procurement needs...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Package className="w-8 h-8 text-blue-500" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{t('procurementPredictor')}</h3>
              <p className="text-gray-600">AI-powered material shortage prediction and procurement optimization</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Filters */}
          <div className="mb-6 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search materials, suppliers, or categories..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <select
                value={filters.material}
                onChange={(e) => setFilters(prev => ({ ...prev, material: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Materials</option>
                <option value="steel">Steel</option>
                <option value="transformer">Transformers</option>
                <option value="insulator">Insulators</option>
                <option value="cable">Cables</option>
              </select>

              <select
                value={filters.supplier}
                onChange={(e) => setFilters(prev => ({ ...prev, supplier: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Suppliers</option>
                <option value="tata">Tata Steel</option>
                <option value="bhel">BHEL</option>
                <option value="ngk">NGK Insulators</option>
                <option value="polycab">Polycab</option>
              </select>

              <select
                value={filters.urgency}
                onChange={(e) => setFilters(prev => ({ ...prev, urgency: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Urgency</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                value={filters.region}
                onChange={(e) => setFilters(prev => ({ ...prev, region: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Regions</option>
                <option value="high">High Availability</option>
                <option value="medium">Medium Availability</option>
                <option value="low">Low Availability</option>
              </select>
            </div>
          </div>

          {/* Predictions List */}
          <div className="space-y-4">
            {filteredPredictions.map((prediction) => (
              <div key={prediction.id} className="border border-gray-200 rounded-lg overflow-hidden">
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setSelectedPrediction(selectedPrediction?.id === prediction.id ? null : prediction)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold text-gray-900">{prediction.material}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(prediction.urgency)}`}>
                          {prediction.urgency.toUpperCase()}
                        </span>
                        <span className="text-sm text-gray-500">{prediction.category}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Current Stock:</span> {prediction.currentStock}
                        </div>
                        <div>
                          <span className="font-medium">Required:</span> {prediction.requiredStock}
                        </div>
                        <div>
                          <span className="font-medium">Supplier:</span> {prediction.supplier}
                        </div>
                        <div>
                          <span className="font-medium">Lead Time:</span> {prediction.leadTime} days
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getRiskColor(prediction.shortageRisk)}`}>
                        {Math.round(prediction.shortageRisk * 100)}%
                      </div>
                      <div className="text-sm text-gray-500">Shortage Risk</div>
                      <div className="flex items-center space-x-1 mt-1">
                        {getPriceTrendIcon(prediction.priceTrend)}
                        <span className="text-sm text-gray-600">
                          {prediction.priceChange > 0 ? '+' : ''}{Math.round(prediction.priceChange * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedPrediction?.id === prediction.id && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Material Details */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Material Analysis</h5>
                        <div className="space-y-3">
                          <div className="flex justify-between p-2 bg-white rounded">
                            <span className="text-sm text-gray-600">Price per Unit:</span>
                            <span className="font-medium">{formatIndianCurrency(prediction.price)}</span>
                          </div>
                          <div className="flex justify-between p-2 bg-white rounded">
                            <span className="text-sm text-gray-600">Price Trend:</span>
                            <div className="flex items-center space-x-1">
                              {getPriceTrendIcon(prediction.priceTrend)}
                              <span className="text-sm capitalize">{prediction.priceTrend}</span>
                            </div>
                          </div>
                          <div className="flex justify-between p-2 bg-white rounded">
                            <span className="text-sm text-gray-600">Global Supply Risk:</span>
                            <span className={`font-medium ${getRiskColor(prediction.globalSupplyRisk)}`}>
                              {Math.round(prediction.globalSupplyRisk * 100)}%
                            </span>
                          </div>
                          <div className="flex justify-between p-2 bg-white rounded">
                            <span className="text-sm text-gray-600">Regional Availability:</span>
                            <span className={`font-medium ${getRiskColor(1 - prediction.regionalAvailability)}`}>
                              {Math.round(prediction.regionalAvailability * 100)}%
                            </span>
                          </div>
                          <div className="flex justify-between p-2 bg-white rounded">
                            <span className="text-sm text-gray-600">Predicted Shortage:</span>
                            <span className="font-medium text-red-600">{prediction.predictedShortageDate}</span>
                          </div>
                        </div>
                      </div>

                      {/* Alternative Suppliers */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Alternative Suppliers</h5>
                        <div className="space-y-2">
                          {prediction.alternativeSuppliers.map((supplier, index) => (
                            <div key={index} className="p-2 bg-white rounded border border-gray-200">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium text-gray-900">{supplier.name}</span>
                                <span className="text-sm text-gray-500">{supplier.leadTime} days</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">{formatIndianCurrency(supplier.price)}</span>
                                <span className="text-green-600">{Math.round(supplier.reliability * 100)}% reliable</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="mt-4">
                      <h5 className="font-semibold text-gray-900 mb-3">AI Recommendations</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {prediction.recommendations.map((rec, index) => (
                          <div key={index} className="flex items-start space-x-2 p-2 bg-blue-50 rounded">
                            <AlertTriangle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-blue-800">{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 flex justify-end space-x-2">
                      <button className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                      <button className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                        <Package className="w-4 h-4" />
                        <span>Place Order</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredPredictions.length === 0 && (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No predictions found</h3>
              <p className="text-gray-600">Try adjusting your filters or search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SmartProcurementPredictor
