import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function TimelineChart({ project }) {
  // Mock timeline data
  const timelineData = [
    { month: 'Jan', planned: 0, actual: 0, predicted: 0 },
    { month: 'Feb', planned: 5, actual: 3, predicted: 4 },
    { month: 'Mar', planned: 15, actual: 12, predicted: 14 },
    { month: 'Apr', planned: 30, actual: 25, predicted: 28 },
    { month: 'May', planned: 50, actual: 40, predicted: 45 },
    { month: 'Jun', planned: 70, actual: 55, predicted: 65 },
    { month: 'Jul', planned: 85, actual: 65, predicted: 78 },
    { month: 'Aug', planned: 95, actual: 70, predicted: 85 },
    { month: 'Sep', planned: 100, actual: 75, predicted: 90 }
  ]

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={timelineData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis label={{ value: 'Progress %', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            formatter={(value, name) => [`${value}%`, name]}
            labelFormatter={(label) => `Month: ${label}`}
          />
          <Line 
            type="monotone" 
            dataKey="planned" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Planned Progress"
            dot={{ fill: '#3b82f6' }}
          />
          <Line 
            type="monotone" 
            dataKey="actual" 
            stroke="#22c55e" 
            strokeWidth={2}
            name="Actual Progress"
            dot={{ fill: '#22c55e' }}
          />
          <Line 
            type="monotone" 
            dataKey="predicted" 
            stroke="#f59e0b" 
            strokeWidth={2}
            strokeDasharray="5 5"
            name="AI Predicted"
            dot={{ fill: '#f59e0b' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TimelineChart
