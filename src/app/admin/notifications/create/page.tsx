import { NotificationsCreatePage } from '@/views/admin/notifications-create-page'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Create Notification | Admin',
  description: 'Create and send push notifications.',
}

export default function Page() {
  return <NotificationsCreatePage />
}
