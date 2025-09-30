import React, { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { formatIndianCurrency } from '../utils/currency'
import { 
  RefreshCw, 
  Calendar, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  MapPin,
  Truck,
  FileText,
  Save,
  Edit3,
  X
} from 'lucide-react'

const AutoReplanMode = ({ projectId, onClose }) => {
  const { t } = useLanguage()
  const [replanData, setReplanData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  const [editableData, setEditableData] = useState(null)

  // Mock data for demonstration
  const mockReplanData = {
    projectId: 'PG-2024-001',
    projectName: 'Bihar Transmission Line Project',
    currentStatus: {
      delayRisk: 0.85,
      costOverrunRisk: 0.70,
      expectedDelay: 45, // days
      expectedOverrun: 25000000, // ₹2.5 Cr
      completionDate: '2024-12-15',
      totalCost: 150000000 // ₹15 Cr
    },
    replanSuggestions: {
      newTimeline: {
        startDate: '2024-10-01',
        endDate: '2024-11-30',
        duration: 60, // days
        delayReduction: 25 // days saved
      },
      resourceAdjustments: {
        manpower: {
          current: 45,
          suggested: 60,
          increase: 15,
          cost: 1800000 // ₹18 Lakhs
        },
        equipment: {
          current: 8,
          suggested: 12,
          increase: 4,
          cost: 2400000 // ₹24 Lakhs
        }
      },
      vendorChanges: [
        {
          current: 'ABC Construction Ltd',
          suggested: 'XYZ Infrastructure',
          reason: 'Better monsoon performance',
          costImpact: 500000, // ₹5 Lakhs
          timeImpact: -15 // days saved
        },
        {
          current: 'Local Material Supplier',
          suggested: 'National Material Corp',
          reason: 'Faster delivery, better quality',
          costImpact: 800000, // ₹8 Lakhs
          timeImpact: -10 // days saved
        }
      ],
      backupPlans: [
        {
          scenario: 'Monsoon extends beyond October',
          action: 'Switch to modular construction',
          cost: 1200000, // ₹12 Lakhs
          timeImpact: 5 // days added
        },
        {
          scenario: 'Primary vendor fails to deliver',
          action: 'Activate backup vendor network',
          cost: 600000, // ₹6 Lakhs
          timeImpact: 0 // no delay
        }
      ],
      totalCost: {
        current: 150000000, // ₹15 Cr
        replan: 157500000, // ₹15.75 Cr
        increase: 7500000, // ₹75 Lakhs
        roi: 0.25 // 25% ROI due to early completion
      }
    },
    approvalStatus: 'pending',
    lastUpdated: '2024-09-28T10:30:00Z'
  }

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setReplanData(mockReplanData)
      setEditableData(mockReplanData)
      setLoading(false)
    }, 1500)
  }, [])

  const handleApprove = () => {
    // Simulate approval
    setReplanData(prev => ({
      ...prev,
      approvalStatus: 'approved'
    }))
  }

  const handleReject = () => {
    // Simulate rejection
    setReplanData(prev => ({
      ...prev,
      approvalStatus: 'rejected'
    }))
  }

  const handleEdit = () => {
    setEditing(true)
  }

  const handleSave = () => {
    // Simulate save
    setReplanData(editableData)
    setEditing(false)
  }

  const handleCancel = () => {
    setEditableData(replanData)
    setEditing(false)
  }

  const getRiskColor = (risk) => {
    if (risk >= 0.8) return 'text-red-600 bg-red-50'
    if (risk >= 0.6) return 'text-orange-600 bg-orange-50'
    if (risk >= 0.4) return 'text-yellow-600 bg-yellow-50'
    return 'text-green-600 bg-green-50'
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center space-x-3">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
            <span className="text-lg font-medium">Generating replan...</span>
          </div>
        </div>
      </div>
    )
  }

  if (!replanData) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <RefreshCw className="w-8 h-8 text-blue-500" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{t('autoReplan')}</h3>
              <p className="text-gray-600">{replanData.projectName}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {editing ? (
              <>
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEdit}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Current Status Alert */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h4 className="font-semibold text-red-900">Critical Delay Detected</h4>
            </div>
            <p className="text-red-800">
              Project is at {Math.round(replanData.currentStatus.delayRisk * 100)}% delay risk. 
              Auto-replan suggests {replanData.replanSuggestions.newTimeline.delayReduction} days can be saved.
            </p>
          </div>

          {/* Timeline Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Current Timeline</span>
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Date:</span>
                  <span className="font-medium">2024-09-01</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">End Date:</span>
                  <span className="font-medium text-red-600">{replanData.currentStatus.completionDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">90 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delay Risk:</span>
                  <span className={`px-2 py-1 rounded-full text-sm ${getRiskColor(replanData.currentStatus.delayRisk)}`}>
                    {Math.round(replanData.currentStatus.delayRisk * 100)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Suggested Timeline</span>
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Date:</span>
                  <span className="font-medium">{replanData.replanSuggestions.newTimeline.startDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">End Date:</span>
                  <span className="font-medium text-green-600">{replanData.replanSuggestions.newTimeline.endDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{replanData.replanSuggestions.newTimeline.duration} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time Saved:</span>
                  <span className="font-medium text-green-600">
                    {replanData.replanSuggestions.newTimeline.delayReduction} days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Resource Adjustments */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Resource Adjustments</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-gray-700 mb-3">Manpower</h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current:</span>
                    <span>{replanData.replanSuggestions.resourceAdjustments.manpower.current} workers</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Suggested:</span>
                    <span className="text-green-600">
                      {replanData.replanSuggestions.resourceAdjustments.manpower.suggested} workers
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Additional Cost:</span>
                    <span className="font-medium">
                      {formatIndianCurrency(replanData.replanSuggestions.resourceAdjustments.manpower.cost)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-medium text-gray-700 mb-3">Equipment</h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current:</span>
                    <span>{replanData.replanSuggestions.resourceAdjustments.equipment.current} units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Suggested:</span>
                    <span className="text-green-600">
                      {replanData.replanSuggestions.resourceAdjustments.equipment.suggested} units
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Additional Cost:</span>
                    <span className="font-medium">
                      {formatIndianCurrency(replanData.replanSuggestions.resourceAdjustments.equipment.cost)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vendor Changes */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Truck className="w-5 h-5" />
              <span>Vendor Changes</span>
            </h4>
            <div className="space-y-4">
              {replanData.replanSuggestions.vendorChanges.map((change, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Current:</span>
                        <span className="font-medium">{change.current}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Suggested:</span>
                        <span className="font-medium text-green-600">{change.suggested}</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Reason:</span>
                        <span className="text-sm text-gray-700">{change.reason}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time Impact:</span>
                        <span className={`font-medium ${change.timeImpact < 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {change.timeImpact < 0 ? '' : '+'}{change.timeImpact} days
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cost Impact:</span>
                      <span className={`font-medium ${change.costImpact > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {change.costImpact > 0 ? '+' : ''}{formatIndianCurrency(change.costImpact)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backup Plans */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Backup Plans</span>
            </h4>
            <div className="space-y-3">
              {replanData.replanSuggestions.backupPlans.map((plan, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-gray-900">{plan.scenario}</span>
                    <span className="text-sm text-gray-500">Contingency Plan</span>
                  </div>
                  <p className="text-gray-700 mb-2">{plan.action}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Cost: {formatIndianCurrency(plan.cost)}</span>
                    <span className="text-gray-600">
                      Time Impact: {plan.timeImpact > 0 ? '+' : ''}{plan.timeImpact} days
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Cost Summary</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Current Cost</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatIndianCurrency(replanData.replanSuggestions.totalCost.current)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm">Replan Cost</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatIndianCurrency(replanData.replanSuggestions.totalCost.replan)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm">ROI</p>
                <p className="text-2xl font-bold text-green-600">
                  {Math.round(replanData.replanSuggestions.totalCost.roi * 100)}%
                </p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                Additional investment of {formatIndianCurrency(replanData.replanSuggestions.totalCost.increase)} 
                {' '}saves {replanData.replanSuggestions.newTimeline.delayReduction} days
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleReject}
              className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Reject Replan
            </button>
            <button
              onClick={handleApprove}
              className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Approve Replan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AutoReplanMode
