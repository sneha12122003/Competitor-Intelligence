'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Package, Tag, Megaphone, Link2 } from 'lucide-react'

interface Update {
  id: string
  competitor: string
  type: string
  title: string
  description: string
  impact: string
  timestamp: string
  source: string
  date: string
  details: Record<string, any>
}

interface UpdatesFeedProps {
  updates: Update[]
  filterType: string
  onFilterChange: (type: string) => void
  selectedCompetitor: string | null
}

const getUpdateIcon = (type: string) => {
  switch (type) {
    case 'release':
      return <Package className="w-5 h-5" />
    case 'pricing':
      return <Tag className="w-5 h-5" />
    case 'campaign':
      return <Megaphone className="w-5 h-5" />
    default:
      return <Link2 className="w-5 h-5" />
  }
}

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'high':
      return 'bg-destructive/20 text-destructive-foreground'
    case 'medium':
      return 'bg-chart-4/20 text-chart-4'
    case 'low':
      return 'bg-muted text-muted-foreground'
    default:
      return 'bg-secondary'
  }
}

export default function UpdatesFeed({
  updates,
  filterType,
  onFilterChange,
  selectedCompetitor,
}: UpdatesFeedProps) {
  const filterOptions = [
    { value: 'all', label: 'All Updates' },
    { value: 'pricing', label: 'Pricing' },
    { value: 'release', label: 'Product Releases' },
    { value: 'campaign', label: 'Campaigns' },
    { value: 'partnership', label: 'Partnerships' },
  ]

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onFilterChange(option.value)}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-all text-sm ${
              filterType === option.value
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary border border-border text-foreground hover:bg-secondary/80'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Updates List */}
      <div className="space-y-4">
        {updates.map((update) => (
          <Card
            key={update.id}
            className="p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex gap-4">
              <div className={`flex-shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-foreground`}>
                {getUpdateIcon(update.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-bold text-lg text-foreground text-pretty">
                      {update.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold">{update.competitor}</span> • {update.date}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${getImpactColor(update.impact)}`}>
                      {update.impact.charAt(0).toUpperCase() + update.impact.slice(1)} Impact
                    </span>
                    <span className="text-xs bg-muted px-3 py-1 rounded-full text-muted-foreground font-medium">
                      {update.source}
                    </span>
                  </div>
                </div>

                <p className="text-foreground mb-3">{update.description}</p>

                {/* Details Section */}
                {Object.keys(update.details).length > 0 && (
                  <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                      {Object.entries(update.details).map(([key, value]) => (
                        <div key={key}>
                          <p className="text-muted-foreground capitalize text-xs font-medium">
                            {key.replace(/_/g, ' ')}
                          </p>
                          <p className="text-foreground font-semibold">
                            {Array.isArray(value)
                              ? value.join(', ')
                              : String(value)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex gap-2">
                  <button className="text-xs px-3 py-1 rounded bg-primary text-primary-foreground hover:bg-primary/90 font-medium transition-colors">
                    View Details
                  </button>
                  <button className="text-xs px-3 py-1 rounded border border-border text-foreground hover:bg-secondary font-medium transition-colors">
                    Save
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {updates.length === 0 && (
          <Card className="p-8 text-center text-muted-foreground">
            <p>No updates found. Adjust your filters to see more.</p>
          </Card>
        )}
      </div>
    </div>
  )
}
