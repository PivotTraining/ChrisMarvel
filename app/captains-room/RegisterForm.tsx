'use client'

import { useEffect, useState } from 'react'
import styles from './captains-room.module.css'
import Welcome from './Welcome'

type Status = 'idle' | 'sending' | 'done' | 'error'

// Monday, Dec 21, 2026, 7:00 to 7:45 PM ET (00:00 to 00:45 UTC on Dec 22).
// Chris chose to show the Zoom link on the confirmation card and in the calendar entry (Dec 14).
const zoomUrl = 'https://us06web.zoom.us/j/7486866639?omn=81311262593'
const calendarDetails =
  `Free parent webinar with Chris Marvel Davis for parents of athletes ages 10 to 18. Join on Zoom: ${zoomUrl} (you will wait in a waiting room until Chris lets you in). Page: https://chrismarvelspeaks.com/captains-room`
const googleCalendarUrl =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent("Stop Being Your Kid's Motivation (free parent webinar)")}` +
  '&dates=20261222T000000Z/20261222T004500Z' +
  `&details=${encodeURIComponent(calendarDetails)}` +
  `&location=${encodeURIComponent(zoomUrl)}`

export default function RegisterForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')
  const [fromPreview, setFromPreview] = useState(false)

  // Vercel preview links only: ?preview=welcome shows the confirmation card with a sample name.
  useEffect(() => {
    const { hostname, search } = window.location
    if (hostname.endsWith('.vercel.app') && new URLSearchParams(search).get('preview') === 'welcome') {
      setFirstName('Maria')
      setFromPreview(true)
      setStatus('done')
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)
    setFirstName(String(data.get('name') ?? '').trim().split(/\s+/)[0] ?? '')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('not ok')
      form.reset()
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <Welcome
        focus={!fromPreview}
        tag="You’re in"
        heading={firstName ? `Welcome, ${firstName}. We’re so glad you’re joining us.` : 'Welcome. We’re so glad you’re joining us.'}
        intro="Thank you for saving a seat for Stop Being Your Kid’s Motivation. Making time for this on a weeknight says a lot about how much you care about your athlete."
        steps={[
          'Save your Zoom link below, or add the webinar to your calendar. The calendar entry has the link in it.',
          'Join at 7:00 PM ET on Monday, December 21. You’ll wait in a short waiting room until Chris lets you in. The webinar runs 45 minutes.',
          'Bring your questions and something to write with.',
        ]}
        zoom={{
          label: 'Your Zoom link',
          href: zoomUrl,
        }}
        calendar={{
          label: 'Add it to your calendar',
          links: [
            { href: googleCalendarUrl, label: 'Google Calendar' },
            { href: '/captains-room-webinar.ics', label: 'Apple or Outlook', download: true },
          ],
        }}
        closing="Chris is looking forward to meeting you."
        signoff="See you on December 21,"
      />
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value="Captain's Room: parent webinar registration (Dec 21)" />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com, Captain's Room" />
      <input type="checkbox" name="botcheck" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className={styles.field}>
        <label htmlFor="cr-name">Parent name</label>
        <input id="cr-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="cr-email">Email</label>
        <input id="cr-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="cr-age">Athlete&rsquo;s age <span className={styles.optional}>(optional)</span></label>
          <select id="cr-age" name="athlete_age" defaultValue="">
            <option value="">Choose</option>
            {[10, 11, 12, 13, 14, 15, 16, 17, 18].map((age) => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="cr-sport">Sport <span className={styles.optional}>(optional)</span></label>
          <input id="cr-sport" name="sport" type="text" placeholder="Basketball, soccer..." />
        </div>
      </div>
      <button className={`btn ${styles.btnMain} ${styles.submit}`} type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Saving your seat...' : 'Save my seat'}
      </button>
      {status === 'error' && (
        <p className={styles.formError} role="alert">
          That didn&rsquo;t go through. Please try again in a minute.
        </p>
      )}
      <p className={styles.formNote}>Free. 45 minutes on Zoom. For parents and guardians.</p>
    </form>
  )
}
