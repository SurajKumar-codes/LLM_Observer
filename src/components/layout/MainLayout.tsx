'use client'

import { TopNav } from './TopNav'
import { Sidebar } from './Sidebar'

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <TopNav />
      <Sidebar />
      <main className="ml-64 mt-16 p-8">
        {children}
      </main>
    </div>
  )
}
