'use client'

import { useState } from 'react'

type Status = 'idle' | 'sending' | 'done' | 'error'

/* Sign-ups go through the site's usual form service and land in the business
   inbox as email. Nothing is sent back to the reader automatically: the launch
   note is written and sent by hand. Keep the wording here true to that. */
export default function LaunchForm() {
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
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
    return <p className="gn-done" role="status">You&rsquo;re on the list. We&rsquo;ll email you when the book is out.</p>
  }

  return (
    <form className="gn-form" onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value="GO NERVOUS: tell me when it's out" />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com, GO NERVOUS" />
      <input type="checkbox" name="botcheck" className="gn-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="gn-field">
        <label htmlFor="gn-name">First name</label>
        <input id="gn-name" name="name" type="text" autoComplete="given-name" required />
      </div>
      <div className="gn-field">
        <label htmlFor="gn-email">Email</label>
        <input id="gn-email" name="email" type="email" autoComplete="email" required />
      </div>
      <button className="btn gn-btn-dark" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Adding you...' : 'Tell me when it’s out'}
      </button>
      {status === 'error' && (
        <p className="gn-error" role="alert">That didn&rsquo;t go through. Please try again in a minute.</p>
      )}
    </form>
  )
}
