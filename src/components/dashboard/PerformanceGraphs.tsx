'use client'

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { TimeSeriesDataPoint } from '@/types'

interface PerformanceGraphsProps {
  data: TimeSeriesDataPoint[]
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload) return null

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl">
      <p className="text-xs text-gray-400 mb-2">
        {new Date(label).toLocaleTimeString()}
      </p>
      {payload.map((entry: any, index: number) => (
        <p key={index} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: <span className="font-bold">{entry.value.toFixed(0)}</span>
          {entry.unit && <span className="text-xs ml-1">{entry.unit}</span>}
        </p>
      ))}
    </div>
  )
}

export function PerformanceGraphs({ data }: PerformanceGraphsProps) {
  const chartData = data.map(point => ({
    ...point,
    time: new Date(point.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Latency Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Latency Over Time</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'ms', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
            <Line 
              type="monotone" 
              dataKey="avgLatency" 
              stroke="#6366f1" 
              strokeWidth={2}
              name="Avg Latency"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="p95Latency" 
              stroke="#ec4899" 
              strokeWidth={2}
              name="P95 Latency"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Throughput Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Request Throughput</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'req/min', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="requests" 
              stroke="#6366f1" 
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRequests)"
              name="Requests"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Token Usage Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Token Usage</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'tokens/min', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="tokens" 
              stroke="#f59e0b" 
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorTokens)"
              name="Tokens"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Cost Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Cost Over Time</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3142" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="#6b7280" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: '$/min', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="cost" 
              stroke="#10b981" 
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCost)"
              name="Cost"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
