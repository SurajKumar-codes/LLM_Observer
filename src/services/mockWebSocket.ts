import type { 
  MetricData, 
  TimeSeriesDataPoint, 
  BottleneckData, 
  TraceData, 
  TraceStage,
  CostBreakdown 
} from '@/types'

class MockWebSocketService {
  private listeners: Set<(data: any) => void> = new Set()
  private interval: NodeJS.Timeout | null = null
  private historicalData: TimeSeriesDataPoint[] = []
  private traces: TraceData[] = []

  constructor() {
    this.initializeHistoricalData()
  }

  private initializeHistoricalData() {
    const now = Date.now()
    for (let i = 60; i >= 0; i--) {
      this.historicalData.push(this.generateTimeSeriesPoint(now - i * 60000))
    }
  }

  private generateTimeSeriesPoint(timestamp: number): TimeSeriesDataPoint {
    const hour = new Date(timestamp).getHours()
    const baseLoad = 100 + Math.sin(hour / 24 * Math.PI * 2) * 50
    
    return {
      timestamp: new Date(timestamp).toISOString(),
      avgLatency: 150 + Math.random() * 100 + Math.sin(timestamp / 10000) * 30,
      p95Latency: 280 + Math.random() * 120 + Math.sin(timestamp / 10000) * 50,
      requests: Math.floor(baseLoad + Math.random() * 40),
      tokens: Math.floor((baseLoad + Math.random() * 40) * 850),
      cost: (baseLoad + Math.random() * 40) * 0.0024,
    }
  }

  private generateMetrics(): MetricData {
    const latest = this.historicalData[this.historicalData.length - 1]
    const errorRate = Math.random() * 2

    return {
      avgLatency: Math.round(latest.avgLatency),
      p95Latency: Math.round(latest.p95Latency),
      requestsPerMinute: latest.requests,
      tokensPerMinute: latest.tokens,
      costPerMinute: latest.cost,
      errorRate: parseFloat(errorRate.toFixed(2)),
      systemStatus: errorRate > 1.5 ? 'degraded' : 'healthy',
      activeAlerts: errorRate > 1.5 ? Math.floor(Math.random() * 3) + 1 : 0,
    }
  }

  private generateBottleneckData(): BottleneckData[] {
    const data = [
      { name: 'Prompt Building', value: 45, color: '#6366f1' },
      { name: 'Embeddings', value: 180, color: '#8b5cf6' },
      { name: 'Vector DB', value: 95, color: '#ec4899' },
      { name: 'LLM Inference', value: 420, color: '#f59e0b' },
      { name: 'Post-processing', value: 60, color: '#10b981' },
    ]

    const total = data.reduce((sum, item) => sum + item.value, 0)
    return data.map(item => ({
      ...item,
      percentage: parseFloat(((item.value / total) * 100).toFixed(1)),
    }))
  }

  private generateTraceStages(): TraceStage[] {
    let currentTime = 0
    const stages = [
      { name: 'Prompt Building', duration: 30 + Math.random() * 30 },
      { name: 'Embeddings', duration: 150 + Math.random() * 80 },
      { name: 'Vector DB Retrieval', duration: 70 + Math.random() * 60 },
      { name: 'LLM Inference', duration: 350 + Math.random() * 150 },
      { name: 'Post-processing', duration: 40 + Math.random() * 40 },
    ]

    return stages.map(stage => {
      const startTime = currentTime
      const endTime = currentTime + stage.duration
      currentTime = endTime
      return {
        name: stage.name,
        duration: Math.round(stage.duration),
        startTime: Math.round(startTime),
        endTime: Math.round(endTime),
        status: Math.random() > 0.95 ? 'error' : 'success' as 'success' | 'error',
      }
    })
  }

  private generateTrace(): TraceData {
    const stages = this.generateTraceStages()
    const latency = stages.reduce((sum, stage) => sum + stage.duration, 0)
    const tokensIn = Math.floor(Math.random() * 500) + 200
    const tokensOut = Math.floor(Math.random() * 300) + 100
    const hasError = stages.some(stage => stage.status === 'error')

    return {
      id: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      latency: Math.round(latency),
      tokensIn,
      tokensOut,
      cost: parseFloat(((tokensIn * 0.000003 + tokensOut * 0.000006)).toFixed(6)),
      status: hasError ? 'error' : 'success',
      stages,
    }
  }

  private generateCostBreakdown(): CostBreakdown[] {
    return [
      { feature: 'Chat Completions', cost: 12.45, tokens: 4150000, requests: 5234 },
      { feature: 'Document Summarization', cost: 8.32, tokens: 2773000, requests: 2845 },
      { feature: 'Code Generation', cost: 6.78, tokens: 2260000, requests: 1923 },
      { feature: 'Embeddings', cost: 4.21, tokens: 14033000, requests: 8234 },
      { feature: 'Q&A System', cost: 3.45, tokens: 1150000, requests: 1456 },
    ]
  }

  connect() {
    if (this.interval) return

    // Generate new trace every 2 seconds
    setInterval(() => {
      const trace = this.generateTrace()
      this.traces.unshift(trace)
      if (this.traces.length > 100) this.traces.pop()
      
      this.emit({ type: 'trace', data: trace })
    }, 2000)

    // Update metrics every second
    this.interval = setInterval(() => {
      const now = Date.now()
      const newPoint = this.generateTimeSeriesPoint(now)
      this.historicalData.push(newPoint)
      if (this.historicalData.length > 60) {
        this.historicalData.shift()
      }

      const metrics = this.generateMetrics()
      const bottlenecks = this.generateBottleneckData()
      const costBreakdown = this.generateCostBreakdown()

      this.emit({
        type: 'metrics',
        data: {
          metrics,
          timeSeries: this.historicalData,
          bottlenecks,
          traces: this.traces,
          costBreakdown,
        },
      })
    }, 1000)
  }

  disconnect() {
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
  }

  subscribe(callback: (data: any) => void) {
    this.listeners.add(callback)
    return () => this.listeners.delete(callback)
  }

  private emit(data: any) {
    this.listeners.forEach(listener => listener(data))
  }

  getInitialData() {
    return {
      metrics: this.generateMetrics(),
      timeSeries: this.historicalData,
      bottlenecks: this.generateBottleneckData(),
      traces: this.traces,
      costBreakdown: this.generateCostBreakdown(),
    }
  }
}

export const mockWebSocket = new MockWebSocketService()
