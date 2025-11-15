'use client'

import { Card } from '@/components/ui/card'

interface CompetitorOverviewProps {
  competitors: any[]
  selected: string | null
  onSelect: (id: string | null) => void
}

export default function CompetitorOverview({
  competitors,
  selected,
  onSelect,
}: CompetitorOverviewProps) {
  return (
    <Card className="overflow-hidden">
      <div className="p-4 border-b border-border">
        <h2 className="font-bold text-lg">Competitors</h2>
      </div>
      <div className="divide-y divide-border">
        {competitors.map((competitor) => (
          <button
            key={competitor.id}
            onClick={() => onSelect(selected === competitor.id ? null : competitor.id)}
            className={`w-full p-4 text-left transition-colors ${
              selected === competitor.id
                ? 'bg-primary/10 border-l-2 border-primary'
                : 'hover:bg-secondary'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-foreground">{competitor.name}</p>
                <p className="text-sm text-muted-foreground">{competitor.category}</p>
              </div>
              <div className={`text-xs px-2 py-1 rounded-full ${
                competitor.activityLevel === 'high' 
                  ? 'bg-destructive/20 text-destructive-foreground'
                  : competitor.activityLevel === 'medium'
                  ? 'bg-chart-4/20'
                  : 'bg-muted'
              }`}>
                {competitor.activityLevel}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {competitor.updates} updates this week
            </p>
          </button>
        ))}
      </div>
    </Card>
  )
}
