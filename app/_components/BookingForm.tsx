'use client'

import { useEffect, useState } from 'react'

export const EVENT_TYPES = [
  'Corporate Keynote',
  'Sales Kickoff',
  'Convention / Conference',
  'Executive Retreat',
  'Half-Day Workshop',
  'Full-Day Training',
  'Multi-Session Program',
  'K–12 School District',
  'University / Student Success',
  'Professional Development Day',
  'Sports / Athlete Development',
  'Youth Athlete Leadership',
  'Media / Hosting / Interview',
  'Nonprofit Event',
  'Other',
]

const EVENT_PARAMS: Record<string, string> = {
  'youth-athlete-leadership': 'Youth Athlete Leadership',
}

export default function BookingForm({ defaultEventType = '', source = 'Homepage' }: { defaultEventType?: string; source?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [eventType, setEventType] = useState(defaultEventType)

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('event')
    if (param && EVENT_PARAMS[param]) setEventType(EVENT_PARAMS[param])
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    const form = e.currentTarget
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setSubmitted(true)
        form.reset()
      }
    } catch {
      alert('Something went wrong. Please email booking@chrismarvelspeaks.com directly.')
    }
    setSubmitting(false)
  }

  if (submitted) {
    return (
      <div className="form-success">
        <h3>Thank You!</h3>
        <p>Your booking inquiry has been submitted. We will be in touch within 24&ndash;48 hours to discuss your event and send a custom quote.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Speaker booking inquiry form">
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value={`New Booking Inquiry (${source}) | ChrisMarvelSpeaks.com`} />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com" />
      <input type="hidden" name="page" value={source} />
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input type="text" id="name" name="name" placeholder="Full name" required />
        </div>
        <div className="form-group">
          <label htmlFor="organization">Organization</label>
          <input type="text" id="organization" name="organization" placeholder="Company, school, team or network" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@organization.com" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input type="tel" id="phone" name="phone" placeholder="(555) 555-5555" />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="event_type">Event Type</label>
        <select id="event_type" name="event_type" value={eventType} onChange={(e) => setEventType(e.target.value)}>
          <option value="">Select an option</option>
          {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Tell Us About Your Event</label>
        <textarea id="message" name="message" placeholder="Event date, location, audience size, format and what you want people to leave with"></textarea>
      </div>
      <button type="submit" className="btn btn-gold" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Request a Custom Quote'}
      </button>
    </form>
  )
}
