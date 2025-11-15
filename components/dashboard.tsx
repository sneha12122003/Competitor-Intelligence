'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import CompetitorOverview from './competitor-overview'
import UpdatesFeed from './updates-feed'
import TrendsDetection from './trends-detection'
import AlertsPanel from './alerts-panel'
import InsightsDashboard from './insights-dashboard'

interface DashboardProps {
  competitors: any[]
  updates: any[]
  alerts: any[]
  selectedCompetitor: string | null
  onSelectCompetitor: (id: string | null) => void
  filterType: string
  onFilterChange: (type: string) => void
}

export default function Dashboard({
  competitors,
  updates,
  alerts,
  selectedCompetitor,
  onSelectCompetitor,
  filterType,
  onFilterChange,
}: DashboardProps) {
  const [activeView, setActiveView] = useState<'overview' | 'insights' | 'trends'>('overview')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">Competitor Intelligence</h1>
          <p className="text-muted-foreground mt-1">Real-time monitoring of competitor activities</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Top Navigation */}
        <div className="flex gap-4 mb-8 flex-wrap">
          <button
            onClick={() => setActiveView('overview')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'overview'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-foreground border border-border hover:bg-secondary'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveView('trends')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'trends'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-foreground border border-border hover:bg-secondary'
            }`}
          >
            Trends & Patterns
          </button>
          <button
            onClick={() => setActiveView('insights')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'insights'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-foreground border border-border hover:bg-secondary'
            }`}
          >
            Insights
          </button>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Competitors & Alerts */}
          <div className="lg:col-span-1 space-y-6">
            <AlertsPanel alerts={alerts} />
            <CompetitorOverview
              competitors={competitors}
              selected={selectedCompetitor}
              onSelect={onSelectCompetitor}
            />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {activeView === 'overview' && (
              <div className="space-y-6">
                <UpdatesFeed
                  updates={updates}
                  filterType={filterType}
                  onFilterChange={onFilterChange}
                  selectedCompetitor={selectedCompetitor}
                />
              </div>
            )}

            {activeView === 'trends' && (
              <div>
                <TrendsDetection updates={updates} competitors={competitors} />
              </div>
            )}

            {activeView === 'insights' && (
              <div>
                <InsightsDashboard updates={updates} competitors={competitors} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
