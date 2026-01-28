'use client'

import { Clock, TrendingUp, Coins, Zap, AlertTriangle, Activity } from 'lucide-react'
import type { MetricData } from '@/types'

interface MetricCardProps {
  title: string
  value: string | number
  unit?: string
  icon: React.ReactNode
  trend?: number
  status?: 'good' | 'warning' | 'error'
}

function MetricCard({ title, value, unit, icon, trend, status = 'good' }: MetricCardProps) {
  const statusColors = {
    good: 'border-success/50 bg-success/5',
    warning: 'border-warning/50 bg-warning/5',
    error: 'border-error/50 bg-error/5',
  }

  return (
    <div className={`card ${statusColors[status]} animate-fade-in`}>
      <div className="flex items-start justify-between mb-3">
        <span className="metric-label">{title}</span>
        <div className="p-2 bg-dark-bg rounded-lg">{icon}</div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="metric-value">{value}</span>
        {unit && <span className="text-sm text-gray-400">{unit}</span>}
      </div>
      {trend !== undefined && (
        <div className={`mt-2 text-xs flex items-center gap-1 ${trend >= 0 ? 'text-success' : 'text-error'}`}>
          <TrendingUp className={`w-3 h-3 ${trend < 0 ? 'rotate-180' : ''}`} />
          <span>{Math.abs(trend)}% vs last hour</span>
        </div>
      )}
    </div>
  )
}

interface SystemOverviewProps {
  metrics: MetricData
}

export function SystemOverview({ metrics }: SystemOverviewProps) {
  const getErrorStatus = (rate: number) => {
    if (rate > 2) return 'error'
    if (rate > 1) return 'warning'
    return 'good'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <MetricCard
        title="Avg Latency"
        value={metrics.avgLatency}
        unit="ms"
        icon={<Clock className="w-5 h-5 text-primary" />}
        trend={-2.3}
      />
      <MetricCard
        title="P95 Latency"
        value={metrics.p95Latency}
        unit="ms"
        icon={<Activity className="w-5 h-5 text-purple-500" />}
        trend={1.2}
      />
      <MetricCard
        title="Requests/min"
        value={metrics.requestsPerMinute.toLocaleString()}
        icon={<TrendingUp className="w-5 h-5 text-blue-500" />}
        trend={5.7}
      />
      <MetricCard
        title="Tokens/min"
        value={(metrics.tokensPerMinute / 1000).toFixed(1)}
        unit="K"
        icon={<Zap className="w-5 h-5 text-yellow-500" />}
        trend={3.4}
      />
      <MetricCard
        title="Cost/min"
        value={`$${metrics.costPerMinute.toFixed(2)}`}
        icon={<Coins className="w-5 h-5 text-success" />}
      />
      <MetricCard
        title="Error Rate"
        value={`${metrics.errorRate}%`}
        icon={<AlertTriangle className="w-5 h-5 text-error" />}
        status={getErrorStatus(metrics.errorRate)}
      />
    </div>
  )
}
