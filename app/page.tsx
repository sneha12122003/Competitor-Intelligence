'use client'

import { useState } from 'react'
import Dashboard from '@/components/dashboard'
import NotificationCenter from '@/components/notification-center'
import { mockCompetitors, mockUpdates, mockAlerts } from '@/lib/mock-data'

export default function Page() {
  const [selectedCompetitor, setSelectedCompetitor] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<string>('all')

  const filteredUpdates = filterType === 'all' 
    ? mockUpdates 
    : mockUpdates.filter(u => u.type === filterType)

  const filteredAlerts = mockAlerts.filter(a => !a.read)

  return (
    <>
      <Dashboard
        competitors={mockCompetitors}
        updates={filteredUpdates}
        alerts={filteredAlerts}
        selectedCompetitor={selectedCompetitor}
        onSelectCompetitor={setSelectedCompetitor}
        filterType={filterType}
        onFilterChange={setFilterType}
      />
      <NotificationCenter />
    </>
  )
}
