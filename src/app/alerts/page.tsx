'use client'

import { Bell, AlertTriangle, Info, AlertCircle } from 'lucide-react'

export default function AlertsPage() {
  const mockAlerts = [
    {
      id: 1,
      severity: 'warning',
      title: 'High Latency Detected',
      message: 'P95 latency exceeded 300ms threshold',
      timestamp: new Date(Date.now() - 300000).toISOString(),
    },
    {
      id: 2,
      severity: 'info',
      title: 'Cost Optimization Available',
      message: 'Switch to GPT-4-mini for 40% cost reduction on simple queries',
      timestamp: new Date(Date.now() - 900000).toISOString(),
    },
  ]

  const severityConfig = {
    error: { icon: AlertCircle, color: 'text-error', bg: 'bg-error/10', border: 'border-error/30' },
    warning: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/30' },
    info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Alerts</h1>
        <p className="text-gray-400">Monitor system alerts and notifications</p>
      </div>

      <div className="space-y-4">
        {mockAlerts.map((alert) => {
          const config = severityConfig[alert.severity as keyof typeof severityConfig]
          const Icon = config.icon

          return (
            <div 
              key={alert.id}
              className={`card ${config.bg} border ${config.border}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 ${config.bg} rounded-lg`}>
                  <Icon className={`w-5 h-5 ${config.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold">{alert.title}</h3>
                    <span className="text-xs text-gray-500">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{alert.message}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card text-center py-8 bg-dark-bg">
        <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
        <p className="text-gray-500">No more alerts at this time</p>
      </div>
    </div>
  )
}
