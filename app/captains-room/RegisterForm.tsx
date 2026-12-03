'use client'

import { useState } from 'react'
import styles from './captains-room.module.css'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function RegisterForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')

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
      <div className={styles.formDone} role="status">
        <h3>{firstName ? `You\u2019re in, ${firstName}. We\u2019re so glad you\u2019re joining us.` : 'You\u2019re in. We\u2019re so glad you\u2019re joining us.'}</h3>
        <p>
          Thank you for saving a seat for Stop Being Your Kid&rsquo;s Motivation on Thursday,
          December 17 at 7:00 PM ET. Chris will email you the Zoom link before then, so keep an
          eye on your inbox, and check your spam folder if it hasn&rsquo;t shown up by that afternoon.
        </p>
        <p>
          Making time for this on a weeknight says a lot about how much you care about your
          athlete. Bring your questions and something to write with. Chris is looking forward
          to meeting you.
        </p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value="Captain's Room: parent webinar registration (Dec 17)" />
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
