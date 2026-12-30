'use client'

import { useEffect, useRef, useState } from 'react'
import styles from '../captains-room/captains-room.module.css'
import own from './ride-home.module.css'
import { RIDE_HOME, SIGN_UPS } from './session'

type Status = 'idle' | 'sending' | 'done' | 'error'

// Saves the parent's name to the sign-up list. This is the record we count on.
async function save(data: FormData) {
  if (data.get('botcheck')) return false
  const text = (key: string, max: number) => String(data.get(key) ?? '').trim().slice(0, max)
  const res = await fetch(SIGN_UPS.url, {
    method: 'POST',
    headers: { apikey: SIGN_UPS.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({
      name: text('name', 120),
      email: text('email', 254),
      athlete_age: text('athlete_age', 10) || null,
      sport: text('sport', 80) || null,
    }),
  })
  return res.ok
}

// Also asks the form service to email hello@. It can say yes and still not deliver.
async function notify(data: FormData) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  })
  const reply = await res.json().catch(() => null)
  return res.ok && Boolean(reply?.success)
}

export default function SignUpForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')
  const doneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status !== 'done') return
    doneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    doneRef.current?.focus({ preventScroll: true })
  }, [status])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    setFirstName(name.split(/\s+/)[0] ?? '')
    const [saved, emailed] = await Promise.all([save(data).catch(() => false), notify(data).catch(() => false)])
    setStatus(saved || emailed ? 'done' : 'error')
  }

  if (status === 'done') {
    return (
      <div ref={doneRef} className={styles.formDone} role="status" tabIndex={-1} style={{ outline: 'none' }}>
        <h3>{firstName ? `You’re signed up, ${firstName}.` : 'You’re signed up.'}</h3>
        <p>
          This is your Zoom link for {RIDE_HOME.day} at {RIDE_HOME.time}. Save it now, because we won&rsquo;t email it
          to you right away.
        </p>
        <p className={own.zoomLink}>
          <a href={RIDE_HOME.zoom}>{RIDE_HOME.zoom}</a>
        </p>
        <a className={`btn ${styles.btnMain} ${styles.submit}`} href="/ride-home/calendar">Add it to my calendar</a>
        <p className={own.small}>The calendar event has the Zoom link in it. A screenshot of this page works too.</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value="Captain's Room: The Ride Home sign-up (Jan 5)" />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com, Captain's Room" />
      <input type="checkbox" name="botcheck" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className={styles.field}>
        <label htmlFor="rh-name">Your name</label>
        <input id="rh-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="rh-email">Email</label>
        <input id="rh-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="rh-age">Kid&rsquo;s age <span className={styles.optional}>(optional)</span></label>
          <select id="rh-age" name="athlete_age" defaultValue="">
            <option value="">Choose</option>
            {[10, 11, 12, 13, 14, 15, 16, 17, 18].map((age) => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="rh-sport">Sport <span className={styles.optional}>(optional)</span></label>
          <input id="rh-sport" name="sport" type="text" placeholder="Basketball, soccer..." />
        </div>
      </div>
      <button className={`btn ${styles.btnMain} ${styles.submit}`} type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Signing you up...' : 'Sign me up, free'}
      </button>
      {status === 'error' && (
        <p className={styles.formError} role="alert">
          That didn&rsquo;t go through. Please try again, or email{' '}
          <a href="mailto:hello@pivottraining.us">hello@pivottraining.us</a>.
        </p>
      )}
      <p className={styles.formNote}>You&rsquo;ll see your Zoom link as soon as you sign up.</p>
    </form>
  )
}
