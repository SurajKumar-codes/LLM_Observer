export interface MetricData {
  avgLatency: number
  p95Latency: number
  requestsPerMinute: number
  tokensPerMinute: number
  costPerMinute: number
  errorRate: number
  systemStatus: 'healthy' | 'degraded' | 'down'
  activeAlerts: number
}

export interface TimeSeriesDataPoint {
  timestamp: string
  avgLatency: number
  p95Latency: number
  requests: number
  tokens: number
  cost: number
}

export interface BottleneckData {
  name: string
  value: number
  percentage: number
  color: string
}

export interface TraceData {
  id: string
  timestamp: string
  latency: number
  tokensIn: number
  tokensOut: number
  cost: number
  status: 'success' | 'error' | 'timeout'
  stages: TraceStage[]
}

export interface TraceStage {
  name: string
  duration: number
  startTime: number
  endTime: number
  status: 'success' | 'error' | 'pending'
}

export interface CostBreakdown {
  feature: string
  cost: number
  tokens: number
  requests: number
}
