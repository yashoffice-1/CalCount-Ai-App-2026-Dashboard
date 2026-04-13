'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Send, Image as ImageIcon, Globe, Smartphone, Bell, Clock } from 'lucide-react'
import { PageHeading } from '@/components/common/page-heading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function NotificationsCreatePage() {
  const router = useRouter()
  const [title, setTitle] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [imageUrl, setImageUrl] = React.useState('')
  const [ctaText, setCtaText] = React.useState('')
  const [ctaLink, setCtaLink] = React.useState('')

  const [audience, setAudience] = React.useState('all')
  const [platform, setPlatform] = React.useState('all')
  
  const [schedule, setSchedule] = React.useState('now')
  const [dateStr, setDateStr] = React.useState('')
  const [timeStr, setTimeStr] = React.useState('')

  const [loading, setLoading] = React.useState(false)

  const handleSend = async () => {
    if (!title || !message) {
      alert('Title and Message are required')
      return
    }

    if (confirm('Are you sure you want to send this notification?')) {
      setLoading(true)
      try {
        const payload = {
          title,
          message,
          image: imageUrl || undefined,
          cta: ctaText && ctaLink ? { text: ctaText, url: ctaLink } : undefined,
          audience,
          schedule: schedule === 'now' ? 'now' : `${dateStr}T${timeStr}`
        }

        const res = await fetch('/api/send-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })

        if (!res.ok) throw new Error('Failed to send')
        
        alert('Notification sent successfully')
        router.push('/admin/notifications')
      } catch (err: any) {
        alert(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-colors text-[hsl(var(--muted))]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <PageHeading
          title="New Notification"
          subtitle="Create and configure a push notification"
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-6">
        {/* Main Form Area */}
        <div className="space-y-6">
          <Card className="rounded-2xl border-[hsl(var(--border))]">
            <CardHeader>
              <div className="flex items-center gap-2 text-[hsl(var(--accent))]">
                <div className="h-6 w-6 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center font-bold text-xs">1</div>
                <CardTitle className="text-base text-[hsl(var(--foreground))]">Message</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Notification Title</label>
                <Input 
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Enter title..." 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message Body</label>
                <textarea 
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Enter message..."
                  className="w-full min-h-[100px] flex rounded-md border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-[hsl(var(--muted-foreground))] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[hsl(var(--ring))] disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Image URL (Optional)</label>
                <div className="flex gap-2">
                  <div className="bg-gray-50 border border-[hsl(var(--border))] rounded-md px-3 flex items-center justify-center text-[hsl(var(--muted))]">
                    <ImageIcon className="h-4 w-4" />
                  </div>
                  <Input 
                    value={imageUrl}
                    onChange={e => setImageUrl(e.target.value)}
                    placeholder="https://..." 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">CTA Button Text (Optional)</label>
                  <Input 
                    value={ctaText}
                    onChange={e => setCtaText(e.target.value)}
                    placeholder="e.g. View Details" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">CTA Link (Optional)</label>
                  <Input 
                    value={ctaLink}
                    onChange={e => setCtaLink(e.target.value)}
                    placeholder="https://..." 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-[hsl(var(--border))]">
            <CardHeader>
              <div className="flex items-center gap-2 text-[hsl(var(--accent))]">
                <div className="h-6 w-6 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center font-bold text-xs">2</div>
                <CardTitle className="text-base text-[hsl(var(--foreground))]">Audience</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-medium">Select Users</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'all', label: 'All Users' },
                    { id: 'segment', label: 'Segment' },
                    { id: 'custom', label: 'Custom' },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setAudience(opt.id)}
                      className={`py-2 px-3 rounded-xl border text-sm font-medium transition-all ${
                        audience === opt.id 
                        ? 'border-[hsl(var(--accent))] bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]'
                        : 'border-[hsl(var(--border))] text-[hsl(var(--muted))] hover:bg-gray-50 dark:hover:bg-white/5'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium">Platform Filter</label>
                <div className="flex gap-4">
                  {[
                    { id: 'all', label: 'All', icon: <Globe className="h-4 w-4 mr-2" /> },
                    { id: 'ios', label: 'iOS', icon: <Smartphone className="h-4 w-4 mr-2" /> },
                    { id: 'android', label: 'Android', icon: <Smartphone className="h-4 w-4 mr-2" /> },
                  ].map(opt => (
                    <label key={opt.id} className="flex items-center gap-2 text-sm text-[hsl(var(--muted))] cursor-pointer">
                      <input 
                        type="radio" 
                        name="platform" 
                        value={opt.id} 
                        checked={platform === opt.id}
                        onChange={() => setPlatform(opt.id)}
                        className="text-[hsl(var(--accent))] focus:ring-[hsl(var(--accent))]" 
                      />
                      <span className="flex items-center">{opt.icon}{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-[hsl(var(--border))]">
            <CardHeader>
              <div className="flex items-center gap-2 text-[hsl(var(--accent))]">
                <div className="h-6 w-6 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center font-bold text-xs">3</div>
                <CardTitle className="text-base text-[hsl(var(--foreground))]">Schedule</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input 
                    type="radio" 
                    name="schedule" 
                    value="now" 
                    checked={schedule === 'now'}
                    onChange={() => setSchedule('now')}
                    className="text-[hsl(var(--accent))] focus:ring-[hsl(var(--accent))]" 
                  />
                  Send Immediately
                </label>
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input 
                    type="radio" 
                    name="schedule" 
                    value="later" 
                    checked={schedule === 'later'}
                    onChange={() => setSchedule('later')}
                    className="text-[hsl(var(--accent))] focus:ring-[hsl(var(--accent))]" 
                  />
                  Schedule for Later
                </label>
              </div>
              
              {schedule === 'later' && (
                <div className="flex gap-4 items-center bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-[hsl(var(--border))]">
                  <Clock className="text-[hsl(var(--muted))] h-5 w-5" />
                  <Input 
                    type="date" 
                    value={dateStr}
                    onChange={e => setDateStr(e.target.value)}
                    className="w-max bg-white" 
                  />
                  <Input 
                    type="time" 
                    value={timeStr}
                    onChange={e => setTimeStr(e.target.value)}
                    className="w-max bg-white" 
                  />
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end pt-4 border-t border-[hsl(var(--border))]">
            <button
              onClick={handleSend}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-xl bg-[hsl(var(--accent))] px-6 py-3 text-sm font-medium text-white shadow-soft transition-all duration-200 hover:bg-[hsl(var(--accent))]/90 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              {loading ? 'Sending...' : schedule === 'now' ? 'Send Notification' : 'Schedule Notification'}
            </button>
          </div>
        </div>

        {/* Live Preview Side */}
        <div className="sticky top-6 hidden lg:block h-max">
          <Card className="rounded-2xl border-[hsl(var(--border))] shadow-soft">
            <CardHeader className="bg-gray-50/50 dark:bg-white/5 border-b border-[hsl(var(--border))] py-4">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-[hsl(var(--muted))]" />
                Live Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative mx-auto w-[280px] h-[580px] bg-black rounded-[40px] border-[8px] border-black p-4 overflow-hidden shadow-2xl">
                {/* Mobile screen background */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-900 dark:to-black">
                  <div className="absolute top-0 inset-x-0 h-6 bg-black z-20 flex justify-center">
                    <div className="w-32 h-5 bg-black rounded-b-xl" />
                  </div>

                  {/* Notification Drop */}
                  <div className="relative z-10 p-2 pt-10">
                    {(title || message) ? (
                      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-black/5 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="h-5 w-5 rounded bg-[hsl(var(--accent))] flex items-center justify-center text-white">
                            <Bell className="h-3 w-3" />
                          </div>
                          <span className="text-xs font-semibold text-gray-900">CalCount</span>
                          <span className="text-[10px] text-gray-500 ml-auto">now</span>
                        </div>
                        <h4 className="text-[13px] font-bold text-gray-900 leading-tight mb-1">{title || 'Notification Title'}</h4>
                        <p className="text-[12px] text-gray-600 leading-snug line-clamp-3">{message || 'Your message will appear here...'}</p>
                        
                        {imageUrl && (
                          <div className="mt-3 rounded-lg overflow-hidden h-24 bg-gray-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={imageUrl} alt="preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full pt-32 opacity-30">
                        <Bell className="h-10 w-10 mb-2" />
                        <p className="text-xs text-center px-4">Start typing to see notification preview</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
