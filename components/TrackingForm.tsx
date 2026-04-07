'use client'

import { useState } from 'react'
import { CheckCircle2, CircleDotDashed, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface TrackingEvent {
  status: string
  location: string
  timestamp: string
}

interface TrackingFormProps {
  endpoint?: string
  heading?: string
}

export default function TrackingForm({
  endpoint = '/api/track',
  heading = 'Track Your Shipment',
}: Partial<TrackingFormProps>) {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [events, setEvents] = useState<TrackingEvent[]>([])
  const [loading, setLoading] = useState(false)

  const handleTrack = async () => {
    if (!trackingNumber) return
    setLoading(true)
    const res = await fetch(endpoint + '?trackingNumber=' + encodeURIComponent(trackingNumber))
    const data = await res.json()
    setEvents(data.events || [])
    setLoading(false)
  }

  return (
    <section className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{heading}</h2>
        <Card className="mt-8 rounded-xl p-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Enter DHL tracking number"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="h-11"
            />
            <Button onClick={handleTrack} className="h-11 rounded-lg bg-[#D40511] text-white">
              <Search className="mr-2 h-4 w-4" />
              {loading ? 'Tracking...' : 'Track'}
            </Button>
          </div>

          <div className="mt-6 space-y-4">
            {events.map((event, idx) => (
              <div key={event.status + idx} className="flex gap-3">
                {idx === 0 ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : <CircleDotDashed className="h-5 w-5 text-[#D40511]" />}
                <div>
                  <p className="font-medium text-[#333333]">{event.status}</p>
                  <p className="text-sm text-[#333333]/75">
                    {event.location} · {event.timestamp}
                  </p>
                </div>
              </div>
            ))}
            {!events.length && !loading ? <p className="text-sm text-[#333333]/70">Tracking updates will appear here.</p> : null}
          </div>
        </Card>
      </div>
    </section>
  )
}
