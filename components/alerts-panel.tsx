'use client'

import { Card } from '@/components/ui/card'
import { AlertCircle, TrendingUp, Package, Megaphone } from 'lucide-react'

interface Alert {
  id: string
  competitor: string
  type: 'price_drop' | 'new_product' | 'campaign' | 'milestone'
  message: string
  severity: 'high' | 'medium' | 'low'
  read: boolean
  timestamp: string
}

interface AlertsPanelProps {
  alerts: Alert[]
}

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'price_drop':
      return <TrendingUp className="w-4 h-4" />
    case 'new_product':
      return <Package className="w-4 h-4" />
    case 'campaign':
      return <Megaphone className="w-4 h-4" />
    default:
      return <AlertCircle className="w-4 h-4" />
  }
}

export default function AlertsPanel({ alerts }: AlertsPanelProps) {
  const unreadCount = alerts.filter(a => !a.read).length

  return (
    <Card className="overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2 className="font-bold text-lg">Alerts</h2>
        {unreadCount > 0 && (
          <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-destructive rounded-full">
            {unreadCount}
          </span>
        )}
      </div>
      <div className="max-h-80 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            <p className="text-sm">No alerts at this time</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 text-sm ${
                  alert.severity === 'high'
                    ? 'bg-destructive/5 border-l-2 border-destructive'
                    : 'hover:bg-secondary/50'
                }`}
              >
                <div className="flex gap-3">
                  <div className="text-muted-foreground flex-shrink-0 mt-0.5">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{alert.competitor}</p>
                    <p className="text-muted-foreground mt-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{alert.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
