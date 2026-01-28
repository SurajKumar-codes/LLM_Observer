'use client'

import { SystemOverview } from '@/components/dashboard/SystemOverview'
import { PerformanceGraphs } from '@/components/dashboard/PerformanceGraphs'
import { BottleneckBreakdown } from '@/components/dashboard/BottleneckBreakdown'
import { useRealtimeMetrics } from '@/hooks/useRealtimeMetrics'
import { Loader2 } from 'lucide-react'

export function Dashboard() {
  const { metrics, timeSeries, bottlenecks, isLoading } = useRealtimeMetrics()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Real-time monitoring of your LLM infrastructure</p>
      </div>

      <SystemOverview metrics={metrics} />
      <PerformanceGraphs data={timeSeries} />
      <BottleneckBreakdown data={bottlenecks} />
    </div>
  )
}
