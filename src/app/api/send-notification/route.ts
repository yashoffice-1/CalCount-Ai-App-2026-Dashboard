import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { title, message, image, cta, audience, schedule } = body

    // 1. OneSignal API Credentials
    // Normally you'd get these from process.env, e.g.:
    // const ONESIGNAL_APP_ID = process.env.ONESIGNAL_APP_ID
    // const ONESIGNAL_API_KEY = process.env.ONESIGNAL_API_KEY
    const ONESIGNAL_APP_ID = process.env.ONESIGNAL_APP_ID || "YOUR_APP_ID"
    const ONESIGNAL_API_KEY = process.env.ONESIGNAL_API_KEY || "YOUR_API_KEY"

    // 2. Prepare payload
    const payload: any = {
      app_id: ONESIGNAL_APP_ID,
      headings: { en: title },
      contents: { en: message },
    }

    // Audience targeting
    if (audience === 'all') {
      payload.included_segments = ['Subscribed Users']
    } else if (audience === 'segment') {
      payload.included_segments = ['Active Users'] // Replace with dynamic segments
    } else {
      payload.included_segments = ['Subscribed Users']
    }

    // Scheduling
    if (schedule && schedule !== 'now') {
      // OneSignal expects 'YYYY-MM-DD HH:MM:SS GMT-0700' format or similar
      // Or simply a valid Date string that is ISO 8601
      payload.send_after = new Date(schedule).toISOString()
    }

    // Image
    if (image) {
      payload.big_picture = image // Android
      payload.ios_attachments = { id1: image } // iOS
    }

    // Call To Action (Optional)
    if (cta && cta.text && cta.url) {
      // In OneSignal, you can use Launch URL or buttons
      payload.url = cta.url
      // Example of adding action buttons:
      payload.buttons = [
        { id: 'btn_1', text: cta.text, url: cta.url }
      ]
    }

    console.log("Sending Notification Payload:", payload)

    // 3. Fake success if API keys are missing to prevent crash during development
    if (ONESIGNAL_API_KEY === "YOUR_API_KEY") {
      console.warn("Missing ONESIGNAL_API_KEY. Simulating success.")
      return NextResponse.json({ success: true, fake: true })
    }

    // 4. Send to OneSignal
    const response = await fetch('https://onesignal.com/api/v1/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${ONESIGNAL_API_KEY}`
      },
      body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.errors ? data.errors.join(', ') : 'Failed to send notification via OneSignal')
    }

    return NextResponse.json({ success: true, data })

  } catch (error: any) {
    console.error("Error sending notification:", error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
