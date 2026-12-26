'use client'

import { useState } from 'react'

type Status = 'idle' | 'sending' | 'done' | 'error'

/* A sign-up goes to our own address first. That saves the name to the launch
   list, emails the reader Five to Go and alerts the business inbox.
   If our address can't take it, the form service we used before still does, and
   the thank-you page then leaves out the line about checking for an email. */
const LIVE_HOST = /(^|\.)chrismarvelspeaks\.com$/

async function signUp(form: HTMLFormElement) {
  const data = new FormData(form)
  const own = await fetch('/api/go-nervous', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: data.get('name'), email: data.get('email'), botcheck: data.get('botcheck') }),
  })
    .then(async (r) => (r.ok ? ((await r.json()) as { ok: boolean; emailed: boolean }) : null))
    .catch(() => null)
  if (own?.ok) return own.emailed
  // Preview copies of the site never email anybody.
  if (!LIVE_HOST.test(window.location.hostname)) return true
  const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error('not ok')
  return false
}

export default function LaunchForm() {
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    try {
      const emailed = await signUp(form)
      const name = String(new FormData(form).get('name') || '').trim().slice(0, 40)
      try {
        sessionStorage.setItem('gn-welcome', JSON.stringify({ name, emailed }))
      } catch {}
      setStatus('done')
      window.location.assign('/go-nervous/welcome')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return <p className="gn-done" role="status">You&rsquo;re on the list. <a href="/go-nervous/welcome">Read Five to Go now.</a></p>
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
