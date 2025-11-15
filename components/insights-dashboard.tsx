'use client'

import { Card } from '@/components/ui/card'
import { AlertTriangle, Lightbulb, Target, TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

interface InsightsDashboardProps {
  updates: any[]
  competitors: any[]
}

export default function InsightsDashboard({ updates, competitors }: InsightsDashboardProps) {
  // Timeline data
  const timelineData = [
    { date: 'Jan 9', pricing: 3, releases: 2, campaigns: 1 },
    { date: 'Jan 10', pricing: 5, releases: 3, campaigns: 2 },
    { date: 'Jan 11', pricing: 4, releases: 4, campaigns: 2 },
    { date: 'Jan 12', pricing: 6, releases: 2, campaigns: 3 },
    { date: 'Jan 13', pricing: 7, releases: 5, campaigns: 1 },
    { date: 'Jan 14', pricing: 5, releases: 3, campaigns: 4 },
    { date: 'Jan 15', pricing: 8, releases: 4, campaigns: 2 },
  ]

  const insights = [
    {
      icon: AlertTriangle,
      title: 'Critical: Price War Escalating',
      description:
        'Competitors have reduced prices by average 22% this month. Immediate pricing review recommended.',
      priority: 'critical',
      actionItems: [
        'Review pricing strategy',
        'Analyze margin impact',
        'Prepare counter-offer',
      ],
    },
    {
      icon: Lightbulb,
      title: 'AI Feature Gap Identified',
      description:
        '75% of competitors launched AI features in last quarter. Feature parity at risk.',
      priority: 'high',
      actionItems: [
        'Assess AI feature demand',
        'Evaluate build vs. partner',
        'Plan development timeline',
      ],
    },
    {
      icon: Target,
      title: 'Enterprise Market Shift',
      description:
        'Major competitors increasing enterprise support & premium features. SMB focus declining.',
      priority: 'high',
      actionItems: [
        'Increase enterprise sales',
        'Develop premium tier',
        'Add compliance features',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Partnership Expansion Trend',
      description:
        'Strategic partnerships increasing 35% YoY. Consider ecosystem integrations.',
      priority: 'medium',
      actionItems: [
        'Identify partnership targets',
        'Map integration opportunities',
        'Develop API roadmap',
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {/* Activity Timeline */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4 text-foreground">7-Day Activity Timeline</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPricing" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                }}
              />
              <Area
                type="monotone"
                dataKey="pricing"
                stroke="var(--color-chart-1)"
                fillOpacity={1}
                fill="url(#colorPricing)"
                name="Pricing Updates"
              />
              <Line
                type="monotone"
                dataKey="releases"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                name="Releases"
              />
              <Line
                type="monotone"
                dataKey="campaigns"
                stroke="var(--color-chart-4)"
                strokeWidth={2}
                name="Campaigns"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Key Insights */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-foreground">Key Insights & Recommendations</h3>
        {insights.map((insight, index) => {
          const Icon = insight.icon
          const bgColor =
            insight.priority === 'critical'
              ? 'bg-destructive/10 border-destructive/30'
              : insight.priority === 'high'
              ? 'bg-chart-4/10 border-chart-4/30'
              : 'bg-secondary/50 border-border'

          return (
            <Card key={index} className={`p-6 border-l-4 ${bgColor}`}>
              <div className="flex gap-4 mb-3">
                <Icon
                  className={`w-6 h-6 flex-shrink-0 ${
                    insight.priority === 'critical'
                      ? 'text-destructive'
                      : insight.priority === 'high'
                      ? 'text-chart-4'
                      : 'text-chart-2'
                  }`}
                />
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-foreground">{insight.title}</h4>
                  <p className="text-foreground mt-2">{insight.description}</p>

                  {/* Action Items */}
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">
                      RECOMMENDED ACTIONS
                    </p>
                    <ul className="space-y-2">
                      {insight.actionItems.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <input
                            type="checkbox"
                            className="mt-0.5 rounded"
                            defaultChecked={false}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Opportunity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 bg-gradient-to-br from-chart-1/10 to-transparent">
          <h4 className="font-semibold text-foreground mb-3">Market Opportunities</h4>
          <ul className="space-y-2 text-sm text-foreground">
            <li className="flex items-start gap-2">
              <span className="text-chart-1 font-bold">•</span>
              <span>Emerging SMB market segment with minimal competition</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-chart-1 font-bold">•</span>
              <span>API-first integrations gaining traction (+40% YoY)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-chart-1 font-bold">•</span>
              <span>European market expansion with GDPR compliance demand</span>
            </li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-chart-2/10 to-transparent">
          <h4 className="font-semibold text-foreground mb-3">Competitive Threats</h4>
          <ul className="space-y-2 text-sm text-foreground">
            <li className="flex items-start gap-2">
              <span className="text-chart-2 font-bold">•</span>
              <span>Major funding round expected for TechCorp (rumors)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-chart-2 font-bold">•</span>
              <span>InnovateLabs expanding enterprise sales team</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-chart-2 font-bold">•</span>
              <span>Consolidation wave: acquisition rumors in space</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
