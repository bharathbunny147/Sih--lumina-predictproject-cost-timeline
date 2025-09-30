import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

function RiskChart({ projects }) {
  const riskData = projects.reduce((acc, project) => {
    const risk = project.riskLevel
    acc[risk] = (acc[risk] || 0) + 1
    return acc
  }, {})

  const pieData = [
    { name: 'High Risk', value: riskData.high || 0, color: '#ef4444' },
    { name: 'Medium Risk', value: riskData.medium || 0, color: '#f59e0b' },
    { name: 'Low Risk', value: riskData.low || 0, color: '#22c55e' }
  ]

  const delayData = projects.map(project => ({
    name: project.id,
    delayProbability: (project.delayProbability * 100).toFixed(0),
    expectedDelay: project.expectedDelay
  }))

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center space-x-6 mt-4">
        {pieData.map((item) => (
          <div key={item.name} className="flex items-center">
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-600">{item.name}: {item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RiskChart
