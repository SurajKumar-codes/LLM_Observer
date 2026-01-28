'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import type { TraceData } from '@/types'

interface TraceRowProps {
  trace: TraceData
}

function TraceRow({ trace }: TraceRowProps) {
  const [expanded, setExpanded] = useState(false)

  const statusIcons = {
    success: <CheckCircle className="w-4 h-4 text-success" />,
    error: <XCircle className="w-4 h-4 text-error" />,
    timeout: <AlertCircle className="w-4 h-4 text-warning" />,
  }

  const statusColors = {
    success: 'text-success',
    error: 'text-error',
    timeout: 'text-warning',
  }

  const totalDuration = trace.latency

  return (
    <>
      <tr 
        className="border-b border-dark-border hover:bg-dark-hover cursor-pointer transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            {expanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
            <span className="font-mono text-sm text-primary">{trace.id}</span>
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-gray-400">
          {new Date(trace.timestamp).toLocaleTimeString()}
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="font-semibold">{trace.latency}ms</span>
          </div>
        </td>
        <td className="px-4 py-3 text-sm">
          <span className="text-gray-400">{trace.tokensIn}</span>
          <span className="text-gray-600 mx-1">/</span>
          <span className="text-gray-400">{trace.tokensOut}</span>
        </td>
        <td className="px-4 py-3 text-sm font-mono">${trace.cost.toFixed(6)}</td>
        <td className="px-4 py-3">
          <div className={`flex items-center gap-2 ${statusColors[trace.status]}`}>
            {statusIcons[trace.status]}
            <span className="text-sm font-medium capitalize">{trace.status}</span>
          </div>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-dark-bg border-b border-dark-border">
          <td colSpan={6} className="px-4 py-6">
            <div className="max-w-5xl">
              <h4 className="text-sm font-semibold mb-4 text-gray-300">Pipeline Timeline</h4>
              
              {/* Timeline visualization */}
              <div className="space-y-3">
                {trace.stages.map((stage, index) => {
                  const widthPercent = (stage.duration / totalDuration) * 100
                  const leftPercent = (stage.startTime / totalDuration) * 100
                  
                  return (
                    <div key={index} className="relative">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-gray-400">{stage.name}</span>
                        <span className="text-xs font-mono text-gray-500">
                          {stage.duration}ms ({((stage.duration / totalDuration) * 100).toFixed(1)}%)
                        </span>
                      </div>
                      
                      {/* Timeline bar */}
                      <div className="relative h-8 bg-dark-card rounded-lg overflow-hidden">
                        <div 
                          className={`absolute h-full rounded transition-all ${
                            stage.status === 'error' 
                              ? 'bg-error' 
                              : 'bg-gradient-to-r from-primary to-primary/70'
                          }`}
                          style={{ 
                            left: `${leftPercent}%`, 
                            width: `${widthPercent}%` 
                          }}
                        >
                          <div className="h-full flex items-center justify-center">
                            {widthPercent > 10 && (
                              <span className="text-xs font-medium text-white">
                                {stage.duration}ms
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Stage details */}
              <div className="mt-4 grid grid-cols-5 gap-3">
                {trace.stages.map((stage, index) => (
                  <div 
                    key={index} 
                    className="p-3 bg-dark-card rounded-lg border border-dark-border"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {stage.status === 'error' ? (
                        <XCircle className="w-3 h-3 text-error" />
                      ) : (
                        <CheckCircle className="w-3 h-3 text-success" />
                      )}
                      <span className="text-xs text-gray-400 truncate">{stage.name}</span>
                    </div>
                    <p className="text-sm font-bold">{stage.duration}ms</p>
                  </div>
                ))}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

interface TracesTableProps {
  traces: TraceData[]
}

export function TracesTable({ traces }: TracesTableProps) {
  return (
    <div className="card overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-dark-bg border-b border-dark-border">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Request ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Timestamp
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Latency
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Tokens (In/Out)
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Cost
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {traces.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  No traces yet. Waiting for requests...
                </td>
              </tr>
            ) : (
              traces.map((trace) => <TraceRow key={trace.id} trace={trace} />)
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
