import { NotificationsPage } from '@/views/admin/notifications-page'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Notifications | Admin',
  description: 'Manage and send push notifications.',
}

export default function Page() {
  return <NotificationsPage />
}
