'use client'

import { TracesTable } from '@/components/traces/TracesTable'
import { useRealtimeMetrics } from '@/hooks/useRealtimeMetrics'
import { Activity, Loader2 } from 'lucide-react'

export function LiveTraces() {
  const { traces, isLoading } = useRealtimeMetrics()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Live Traces</h1>
          <p className="text-gray-400">Monitor requests in real-time with detailed pipeline breakdowns</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-primary/30 rounded-lg">
          <Activity className="w-5 h-5 text-primary animate-pulse" />
          <span className="text-sm font-medium">Live</span>
          <span className="text-sm text-gray-400">• {traces.length} traces</span>
        </div>
      </div>

      <TracesTable traces={traces} />
    </div>
  )
}
