'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { DollarSign, TrendingUp, Zap, Activity } from 'lucide-react'
import { useRealtimeMetrics } from '@/hooks/useRealtimeMetrics'
import { Loader2 } from 'lucide-react'

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload) return null

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl">
      <p className="text-xs text-gray-400 mb-2">{label}</p>
      {payload.map((entry: any, index: number) => (
        <p key={index} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: <span className="font-bold">{entry.value}</span>
        </p>
      ))}
    </div>
  )
}

export function CostAnalytics() {
  const { timeSeries, costBreakdown, metrics, isLoading } = useRealtimeMetrics()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  // Generate hourly cost data from timeSeries
  const hourlyCostData = (() => {
    const hourlyMap = new Map<string, number>()
    timeSeries.forEach(point => {
      const hour = new Date(point.timestamp).getHours()
      const hourKey = `${hour}:00`
      const currentCost = hourlyMap.get(hourKey) || 0
      hourlyMap.set(hourKey, currentCost + point.cost)
    })
    return Array.from(hourlyMap.entries()).map(([hour, cost]) => ({
      hour,
      cost: parseFloat(cost.toFixed(2)),
    }))
  })()

  // Calculate daily projection
  const hourlyAverage = hourlyCostData.reduce((sum, d) => sum + d.cost, 0) / hourlyCostData.length
  const dailyProjection = hourlyAverage * 24
  const monthlyProjection = dailyProjection * 30

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Cost Analytics</h1>
        <p className="text-gray-400">Monitor and optimize your LLM infrastructure costs</p>
      </div>

      {/* Cost Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <span className="metric-label">Current Rate</span>
            <div className="p-2 bg-dark-bg rounded-lg">
              <DollarSign className="w-5 h-5 text-success" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="metric-value">${metrics.costPerMinute.toFixed(2)}</span>
            <span className="text-sm text-gray-400">/min</span>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            ${(metrics.costPerMinute * 60).toFixed(2)}/hour
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <span className="metric-label">Daily Projection</span>
            <div className="p-2 bg-dark-bg rounded-lg">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="metric-value">${dailyProjection.toFixed(2)}</span>
          </div>
          <div className="mt-2 text-xs text-success flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>Within budget</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <span className="metric-label">Monthly Projection</span>
            <div className="p-2 bg-dark-bg rounded-lg">
              <Activity className="w-5 h-5 text-purple-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="metric-value">${monthlyProjection.toFixed(0)}</span>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Based on current usage
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <span className="metric-label">Token Usage</span>
            <div className="p-2 bg-dark-bg rounded-lg">
              <Zap className="w-5 h-5 text-yellow-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="metric-value">{(metrics.tokensPerMinute / 1000).toFixed(1)}</span>
            <span className="text-sm text-gray-400">K/min</span>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            {((metrics.tokensPerMinute / 1000) * 60).toFixed(0)}K/hour
          </div>
        </div>
      </div>

      {/* Cost Over Time Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Cost Per Hour</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={hourlyCostData}>
            <defs>
              <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
            <XAxis 
              dataKey="hour" 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="cost" 
              stroke="#10b981" 
              strokeWidth={3}
              fill="url(#costGradient)"
              name="Hourly Cost"
              dot={{ fill: '#10b981', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Cost Breakdown by Feature */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Expensive Features */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Cost by Feature</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
              <XAxis 
                dataKey="feature" 
                stroke="#6b7280" 
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                angle={-15}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#6b7280" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="cost" fill="#6366f1" radius={[8, 8, 0, 0]} name="Cost ($)">
                {costBreakdown.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={`hsl(${240 - index * 30}, 70%, 60%)`} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Token Usage by Feature */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Token Usage by Feature</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
              <XAxis 
                dataKey="feature" 
                stroke="#6b7280" 
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                angle={-15}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#6b7280" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                label={{ value: 'Tokens (M)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
                tickFormatter={(value) => (value / 1000000).toFixed(1)}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tokens" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Tokens">
                {costBreakdown.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={`hsl(${45 - index * 10}, 90%, ${60 - index * 5}%)`} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Feature Details Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-dark-border">
          <h3 className="text-lg font-semibold">Feature Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-dark-bg border-b border-dark-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Feature
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Cost
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Tokens
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Requests
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Avg Cost/Request
                </th>
              </tr>
            </thead>
            <tbody>
              {costBreakdown.map((item, index) => (
                <tr key={index} className="border-b border-dark-border hover:bg-dark-hover transition-colors">
                  <td className="px-6 py-4 font-medium">{item.feature}</td>
                  <td className="px-6 py-4 text-right font-mono text-success">
                    ${item.cost.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-gray-400">
                    {(item.tokens / 1000000).toFixed(2)}M
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-gray-400">
                    {item.requests.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-gray-400">
                    ${(item.cost / item.requests).toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
