'use client'

import * as React from 'react'
import Link from 'next/link'
import { Plus, MoreVertical, BellRing, MousePointerClick, Send } from 'lucide-react'
import { PageHeading } from '@/components/common/page-heading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

const mockNotifications = [
  { id: '1', title: 'Welcome to CalCount!', message: 'Start tracking your calories today.', audience: 'All Users', status: 'Sent', delivered: 98, clickRate: 45, date: '2026-04-12 10:00' },
  { id: '2', title: 'New Feature Unlock', message: 'Check out our new macro tracker.', audience: 'Pro Users', status: 'Scheduled', delivered: 0, clickRate: 0, date: '2026-04-15 14:00' },
  { id: '3', title: 'Weekly Report', message: 'Your weekly summary is ready.', audience: 'Active Users', status: 'Draft', delivered: 0, clickRate: 0, date: '-' },
]

export function NotificationsPage() {
  const [filter, setFilter] = React.useState('All')
  
  const filtered = mockNotifications.filter(n => filter === 'All' ? true : n.status === filter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeading
          title="Notifications"
          subtitle="Manage and send push notifications."
        />
        <Link 
          href="/admin/notifications/create" 
          className="inline-flex items-center justify-center rounded-xl bg-[hsl(var(--accent))] px-4 py-2 text-sm font-medium text-white shadow-soft hover:bg-[hsl(var(--accent))]/90 transition-colors"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Notification
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-2xl">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-900/20 text-blue-500">
              <Send className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--muted))]">Total Sent</p>
              <h3 className="text-2xl font-bold">12,450</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-900/20 text-emerald-500">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--muted))]">Delivered</p>
              <h3 className="text-2xl font-bold">98.2%</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="rounded-xl bg-purple-50 p-3 dark:bg-purple-900/20 text-purple-500">
              <MousePointerClick className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--muted))]">Click Rate</p>
              <h3 className="text-2xl font-bold">12.4%</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-sm">Notification History</CardTitle>
          <div className="text-xs text-[hsl(var(--muted))]">All past and scheduled notifications.</div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            {['All', 'Sent', 'Scheduled', 'Draft'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  filter === f 
                  ? 'border-[hsl(var(--accent))] bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]' 
                  : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[hsl(var(--border))] overflow-hidden bg-white dark:bg-transparent">
            <Table>
              <TableHeader className="bg-gray-50/50 dark:bg-white/5">
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Audience</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Delivered %</TableHead>
                  <TableHead>Click Rate</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="py-10 text-center text-[hsl(var(--muted))]">
                      No notifications yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((row) => (
                    <TableRow key={row.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                      <TableCell>
                        <p className="font-medium text-[hsl(var(--foreground))]">{row.title}</p>
                        <p className="text-xs text-[hsl(var(--muted))] truncate max-w-[250px] mt-0.5">{row.message}</p>
                      </TableCell>
                      <TableCell className="text-[hsl(var(--muted))]">{row.audience}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={row.status === 'Sent' ? 'success' : row.status === 'Scheduled' ? 'warning' : 'secondary' as any} 
                          className={
                            row.status === 'Sent' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            row.status === 'Scheduled' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                            'bg-gray-50 text-gray-700 border-gray-200'
                          }
                        >
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{row.status === 'Sent' ? `${row.delivered}%` : '-'}</TableCell>
                      <TableCell className="font-medium">{row.status === 'Sent' ? `${row.clickRate}%` : '-'}</TableCell>
                      <TableCell className="text-xs text-[hsl(var(--muted))]">{row.date}</TableCell>
                      <TableCell className="text-right">
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors text-[hsl(var(--muted))]">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
