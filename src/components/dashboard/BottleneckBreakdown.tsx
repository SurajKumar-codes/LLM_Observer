'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import type { BottleneckData } from '@/types'

interface BottleneckBreakdownProps {
  data: BottleneckData[]
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload || !payload[0]) return null

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl">
      <p className="text-sm font-semibold">{payload[0].name}</p>
      <p className="text-xs text-gray-400 mt-1">
        Duration: <span className="font-bold text-white">{payload[0].value}ms</span>
      </p>
      <p className="text-xs text-gray-400">
        Percentage: <span className="font-bold text-white">{payload[0].payload.percentage}%</span>
      </p>
    </div>
  )
}

export function BottleneckBreakdown({ data }: BottleneckBreakdownProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-6">Pipeline Stage Breakdown</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
              <XAxis 
                type="number" 
                stroke="#6b7280" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                label={{ value: 'Duration (ms)', position: 'insideBottom', offset: -5, fill: '#9ca3af' }}
              />
              <YAxis 
                type="category" 
                dataKey="name" 
                stroke="#6b7280" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                width={120}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Legend with Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg">
            <div 
              className="w-3 h-3 rounded-full flex-shrink-0" 
              style={{ backgroundColor: item.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-400 truncate">{item.name}</p>
              <p className="text-lg font-bold">{item.value}ms</p>
              <p className="text-xs text-gray-500">{item.percentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
