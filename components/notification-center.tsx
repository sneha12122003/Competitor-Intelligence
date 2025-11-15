'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Bell, X, Check } from 'lucide-react'

interface Notification {
  id: string
  title: string
  message: string
  type: 'alert' | 'info' | 'success'
  timestamp: Date
  read: boolean
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)

  // Simulate receiving notifications
  useEffect(() => {
    const timer = setInterval(() => {
      const newNotification: Notification = {
        id: Math.random().toString(),
        title: 'New competitor activity detected',
        message: 'TechCorp launched new pricing tier',
        type: 'alert',
        timestamp: new Date(),
        read: false,
      }
      setNotifications((prev) => [newNotification, ...prev].slice(0, 10))
    }, 30000) // Every 30 seconds for demo

    return () => clearInterval(timer)
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-destructive rounded-full">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-96 max-h-96 bg-card border border-border rounded-lg shadow-lg overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-bold text-foreground">Notifications</h3>
          </div>
          <div className="overflow-y-auto max-h-72">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <p>No notifications yet</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 border-b border-border hover:bg-secondary/50 transition-colors ${
                    !notif.read ? 'bg-secondary/30' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground">
                        {notif.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notif.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notif.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {!notif.read && (
                        <button
                          onClick={() => markAsRead(notif.id)}
                          className="p-1 hover:bg-secondary rounded"
                        >
                          <Check className="w-4 h-4 text-chart-2" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notif.id)}
                        className="p-1 hover:bg-secondary rounded"
                      >
                        <X className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
