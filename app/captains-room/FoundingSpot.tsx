'use client'

import { useEffect, useState } from 'react'
import styles from './captains-room.module.css'
import Welcome from './Welcome'

type Status = 'closed' | 'open' | 'sending' | 'done' | 'error'

// Separate from the free webinar sign-up: for families who already want a founding spot.
export default function FoundingSpot() {
  const [status, setStatus] = useState<Status>('closed')
  const [invoice, setInvoice] = useState(false)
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
    setFirstName(String(new FormData(form).get('name') ?? '').trim().split(/\s+/)[0] ?? '')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok || !(await res.json()).success) throw new Error('not ok')
      form.reset()
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'closed') {
    return (
      <div className={styles.priceActions}>
        <button type="button" className={`btn ${styles.btnVolt}`} onClick={() => { setInvoice(true); setStatus('open') }}>
          Request a $797 invoice
        </button>
        <button type="button" className={`btn ${styles.btnVolt}`} onClick={() => setStatus('open')}>
          Ask about a founding spot
        </button>

      </div>
    )
  }

  if (status === 'done' && invoice) {
    return <Welcome focus className={styles.welcomeFounding}
      tag="Invoice request sent" heading="Thank you for your request"
      intro="Your request is in. No payment has been taken."
      steps={['Chris will check founding availability and follow up by email.', 'Review the invoice and payment instructions before paying.']}
      closing="Your spot is not reserved by this request. For help, email booking@chrismarvelspeaks.com."
      signoff="Thank you," />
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
          'Chris will email you about a founding spot for your athlete.',
          'Ask him anything you want to know about the eight weeks before you decide.',
          'Founding spots are $797 for the first 10 families who enroll by December 31.',
        ]}
        closing="If you haven’t yet, you’re welcome to join the free parent webinar on Monday, December 21 at 7:00 PM ET. It’s a relaxed way to hear how Captain’s Room works."
        action={{ href: '#register', label: 'Save a seat for the webinar' }}
        signoff="Talk soon,"
      />
    )
  }

  return (
    <form className={styles.foundingForm} onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value={invoice ? "Captain's Room - INVOICE REQUEST - $797" : "Captain's Room: founding spot question ($797)"} />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com, Captain's Room" />
      <input type="checkbox" name="botcheck" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <h3>{invoice ? 'Request a $797 founding family invoice' : 'Ask about a founding spot'}</h3>
      {invoice && <p>Use a parent or guardian’s email. We’ll confirm availability by email. No payment is taken here.</p>}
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
      <button className={`btn ${styles.btnMain} ${styles.submit}`} type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : invoice ? 'Request invoice' : 'Send my question'}
      </button>
      <button type="button" disabled={status==='sending'} style={{background:'transparent',border:0,color:'#1747AF',cursor:'pointer',textDecoration:'underline'}} onClick={() => { setInvoice(false); setStatus('closed') }}>Back to options</button>
      {status === 'error' && (
        <p className={styles.formError} role="alert">That didn&rsquo;t go through. Please email <a href="mailto:booking@chrismarvelspeaks.com?subject=Captain%27s%20Room%20invoice%20request">booking@chrismarvelspeaks.com</a>.</p>
      )}
    </form>
  )
}
