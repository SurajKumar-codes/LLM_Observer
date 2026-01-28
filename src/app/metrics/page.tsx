'use client'

import { Bell } from 'lucide-react'

export default function MetricsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Metrics</h1>
        <p className="text-gray-400">Advanced metrics and custom dashboards</p>
      </div>
      
      <div className="card text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
          <Bell className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
        <p className="text-gray-400">Advanced metrics and custom dashboards will be available here</p>
      </div>
    </div>
  )
}
