'use client'

import { useState } from 'react'
import { savePodcastSignUp } from '../_lib/lists'

type Status = 'idle' | 'sending' | 'done' | 'error'

const LIVE_HOST = /(^|\.)chrismarvelspeaks\.com$/

/* The list in the Pivot database is the record. Nobody sees "You're on the list"
   unless their entry was saved there. The email to the business inbox is extra:
   it goes out after the save, and nothing waits on it, because the form service
   can say yes and still not deliver. */
async function signUp(data: FormData) {
  if (!(await savePodcastSignUp(data))) throw new Error('not saved')
  fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' }, keepalive: true }).catch(() => {})
}

export default function SignUpForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')
  const [preview, setPreview] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.currentTarget)
    // Preview copies of the site never save or email anybody.
    const live = LIVE_HOST.test(window.location.hostname)
    try {
      if (live) await signUp(data)
      setPreview(!live)
      setFirstName(String(data.get('name') ?? '').trim().slice(0, 40))
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="pod-done" role="status">
        <p className="pod-done-h">{firstName ? `You’re on the list, ${firstName}.` : 'You’re on the list.'}</p>
        <p>We&rsquo;ll let you know when the first episode is out.</p>
        {preview && <p className="pod-note">This is a preview copy of the site, so this entry wasn&rsquo;t saved.</p>}
      </div>
    )
  }

  return (
    <form className="pod-form" onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
      <input type="hidden" name="subject" value="Podcast: tell me when it's out" />
      <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com, Podcast" />
      <input type="checkbox" name="botcheck" className="pod-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="pod-field">
        <label htmlFor="pod-name">First name</label>
        <input id="pod-name" name="name" type="text" autoComplete="given-name" maxLength={200} required />
      </div>
      <div className="pod-field">
        <label htmlFor="pod-email">Email</label>
        <input id="pod-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <button className="pod-btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Adding you...' : 'Tell me when it’s out'}
      </button>
      {status === 'error' && (
        <p className="pod-error" role="alert">That didn&rsquo;t go through, so you&rsquo;re not on the list yet. Please try again in a minute.</p>
      )}
    </form>
  )
}
