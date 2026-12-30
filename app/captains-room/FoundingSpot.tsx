'use client'

import { useEffect, useState } from 'react'
import styles from './captains-room.module.css'
import Welcome from './Welcome'
import { saveQuestion } from '../_lib/lists'

type Status = 'closed' | 'open' | 'sending' | 'done' | 'error'

// Asks the form service to email the question. It can say yes and still not deliver,
// so the list in saveQuestion is the record we count on.
async function notify(data: FormData) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  })
  const reply = await res.json().catch(() => null)
  return res.ok && Boolean(reply?.success)
}

// For parents who want to ask something before they enroll.
export default function FoundingSpot() {
  const [status, setStatus] = useState<Status>('closed')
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
    const data = new FormData(e.currentTarget)
    setFirstName(String(data.get('name') ?? '').trim().split(/\s+/)[0] ?? '')
    const [saved, emailed] = await Promise.all([saveQuestion(data).catch(() => false), notify(data).catch(() => false)])
    setStatus(saved || emailed ? 'done' : 'error')
  }

  if (status === 'closed') {
    return (
      <div className={styles.priceActions}>
        <button type="button" className={`btn ${styles.btnVolt}`} onClick={() => setStatus('open')}>
          Ask a question first
        </button>
      </div>
    )
  }

  if (status === 'done') {
    return (
      <Welcome
        focus={!fromPreview}
        className={styles.welcomeFounding}
        tag="Question received"
        heading={firstName ? `Thank you, ${firstName}. Your question is with Chris.` : 'Thank you. Your question is with Chris.'}
        intro="We’re glad your family is thinking about joining Captain’s Room."
        steps={[
          'Chris will email you back with an answer.',
          'Ask him anything you want to know about the eight weeks before you decide.',
          "Captain's Room is $97 a month for the first 20 families.",
        ]}
        closing="The first session is Monday, January 11 at 7:00 PM ET on Zoom."
        signoff="Talk soon,"
      />
    )
  }

  return (
    <form className={styles.foundingForm} onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value="Captain's Room: parent question ($97 a month)" />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com, Captain's Room" />
      <input type="checkbox" name="botcheck" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <h3>Ask Chris a question</h3>
      <div className={styles.foundingFields}>
        <div className={styles.field}>
          <label htmlFor="fs-name">Parent name</label>
          <input id="fs-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="fs-email">Email</label>
          <input id="fs-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="fs-age">Athlete&rsquo;s age <span className={styles.optional}>(optional)</span></label>
          <select id="fs-age" name="athlete_age" defaultValue="">
            <option value="">Choose</option>
            {[10, 11, 12, 13, 14, 15, 16, 17, 18].map((age) => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="fs-question">Your question</label>
        <textarea id="fs-question" name="message" rows={4} maxLength={5000} required />
      </div>
      <button className={`btn ${styles.btnMain} ${styles.submit}`} type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send my question'}
      </button>
      <button type="button" disabled={status==='sending'} style={{background:'transparent',border:0,color:'#1747AF',cursor:'pointer',textDecoration:'underline'}} onClick={() => setStatus('closed')}>Close</button>
      {status === 'error' && (
        <p className={styles.formError} role="alert">That didn&rsquo;t go through. Please email <a href="mailto:booking@chrismarvelspeaks.com?subject=Captain%27s%20Room%20question">booking@chrismarvelspeaks.com</a>.</p>
      )}
    </form>
  )
}
