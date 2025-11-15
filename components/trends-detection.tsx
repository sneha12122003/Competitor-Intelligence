'use client'

import { Card } from '@/components/ui/card'
import { TrendingDown, TrendingUp, Activity } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface TrendsDetectionProps {
  updates: any[]
  competitors: any[]
}

export default function TrendsDetection({ updates, competitors }: TrendsDetectionProps) {
  // Analyze update types
  const typeCount = updates.reduce(
    (acc, update) => {
      acc[update.type] = (acc[update.type] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  const trendData = Object.entries(typeCount).map(([type, count]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    updates: count,
  }))

  // Competitor activity analysis
  const competitorActivity = competitors.map((comp) => ({
    name: comp.name,
    updates: comp.updates,
    marketShare: comp.marketShare,
  }))

  // Calculate patterns
  const patterns = [
    {
      name: 'Pricing Wars',
      description: '12 price changes detected in 30 days',
      frequency: 'Daily',
      competitors: ['TechCorp', 'InnovateLabs'],
      trend: 'up',
    },
    {
      name: 'Feature Releases',
      description: 'Average 2.3 features per competitor weekly',
      frequency: 'Weekly',
      competitors: ['InnovateLabs', 'CloudForce'],
      trend: 'up',
    },
    {
      name: 'Partnership Activity',
      description: 'Strategic partnerships increasing quarter-over-quarter',
      frequency: 'Monthly',
      competitors: ['CloudForce', 'TechCorp'],
      trend: 'down',
    },
    {
      name: 'Campaign Spending',
      description: '40% increase in marketing campaigns detected',
      frequency: 'Weekly',
      competitors: ['TechCorp', 'DataStream'],
      trend: 'up',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Update Types Distribution */}
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4 text-foreground">Update Type Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="updates" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Competitor Activity */}
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4 text-foreground">Competitor Activity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={competitorActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="updates" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="marketShare" fill="var(--color-chart-2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Detected Patterns */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4 text-foreground">Detected Patterns & Trends</h3>
        <div className="grid gap-4">
          {patterns.map((pattern, index) => (
            <div
              key={index}
              className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-start gap-3 flex-1">
                  <div className="flex-shrink-0 mt-1">
                    {pattern.trend === 'up' ? (
                      <TrendingUp className="w-5 h-5 text-destructive" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-chart-2" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{pattern.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{pattern.description}</p>
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="text-xs font-medium text-muted-foreground">{pattern.frequency}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {pattern.competitors.map((comp) => (
                  <span
                    key={comp}
                    className="text-xs px-2 py-1 bg-secondary rounded-full text-foreground font-medium"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Pattern Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-chart-1" />
            <p className="text-sm text-muted-foreground">Total Updates</p>
          </div>
          <p className="text-2xl font-bold text-foreground">{updates.length}</p>
          <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-destructive" />
            <p className="text-sm text-muted-foreground">Trend Direction</p>
          </div>
          <p className="text-2xl font-bold text-destructive">↑ 23%</p>
          <p className="text-xs text-muted-foreground mt-2">Compared to previous month</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-chart-2" />
            <p className="text-sm text-muted-foreground">Avg Updates/Week</p>
          </div>
          <p className="text-2xl font-bold text-foreground">9.2</p>
          <p className="text-xs text-muted-foreground mt-2">Per competitor</p>
        </Card>
      </div>
    </div>
  )
}
