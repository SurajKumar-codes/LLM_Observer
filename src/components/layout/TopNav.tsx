'use client'

import { Activity, TrendingUp, DollarSign, AlertCircle } from 'lucide-react'
import { useRealtimeMetrics } from '@/hooks/useRealtimeMetrics'

export function TopNav() {
  const { metrics } = useRealtimeMetrics()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-success'
      case 'degraded':
        return 'bg-warning'
      case 'down':
        return 'bg-error'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-dark-card border-b border-dark-border z-50">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold">LLM Observability</h1>
        </div>

        {/* Real-time Stats */}
        <div className="flex items-center gap-6">
          {/* System Status */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-dark-bg rounded-lg">
            <div className={`status-dot ${getStatusColor(metrics.systemStatus)}`} />
            <span className="text-sm font-medium capitalize">{metrics.systemStatus}</span>
          </div>

          {/* Requests per Minute */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-dark-bg rounded-lg">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{metrics.requestsPerMinute.toLocaleString()}</span>
            <span className="text-xs text-gray-400">req/min</span>
          </div>

          {/* Cost Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-dark-bg rounded-lg">
            <DollarSign className="w-4 h-4 text-success" />
            <span className="text-sm font-medium">${metrics.costPerMinute.toFixed(2)}</span>
            <span className="text-xs text-gray-400">/min</span>
          </div>

          {/* Active Alerts */}
          {metrics.activeAlerts > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-error/10 border border-error/30 rounded-lg">
              <AlertCircle className="w-4 h-4 text-error" />
              <span className="text-sm font-medium text-error">{metrics.activeAlerts}</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
