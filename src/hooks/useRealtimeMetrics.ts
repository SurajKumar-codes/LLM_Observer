'use client'

import { useEffect, useState } from 'react'
import { mockWebSocket } from '@/services/mockWebSocket'
import type { MetricData, TimeSeriesDataPoint, BottleneckData, TraceData, CostBreakdown } from '@/types'

export function useRealtimeMetrics() {
  const [metrics, setMetrics] = useState<MetricData>({
    avgLatency: 0,
    p95Latency: 0,
    requestsPerMinute: 0,
    tokensPerMinute: 0,
    costPerMinute: 0,
    errorRate: 0,
    systemStatus: 'healthy',
    activeAlerts: 0,
  })

  const [timeSeries, setTimeSeries] = useState<TimeSeriesDataPoint[]>([])
  const [bottlenecks, setBottlenecks] = useState<BottleneckData[]>([])
  const [traces, setTraces] = useState<TraceData[]>([])
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Get initial data
    const initialData = mockWebSocket.getInitialData()
    setMetrics(initialData.metrics)
    setTimeSeries(initialData.timeSeries)
    setBottlenecks(initialData.bottlenecks)
    setTraces(initialData.traces)
    setCostBreakdown(initialData.costBreakdown)
    setIsLoading(false)

    // Connect to mock WebSocket
    mockWebSocket.connect()

    const unsubscribe = mockWebSocket.subscribe((message) => {
      if (message.type === 'metrics') {
        setMetrics(message.data.metrics)
        setTimeSeries(message.data.timeSeries)
        setBottlenecks(message.data.bottlenecks)
        setTraces(message.data.traces)
        setCostBreakdown(message.data.costBreakdown)
      } else if (message.type === 'trace') {
        setTraces(prev => [message.data, ...prev.slice(0, 99)])
      }
    })

    return () => {
      unsubscribe()
      mockWebSocket.disconnect()
    }
  }, [])

  return {
    metrics,
    timeSeries,
    bottlenecks,
    traces,
    costBreakdown,
    isLoading,
  }
}
