'use client'

import { useState } from 'react'

export default function Leave({ c, s }: { c: string; s: string }) {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle')
  const leave = async () => {
    setState('busy')
    const q = new URLSearchParams({ c, s })
    const res = await fetch(`/api/go-nervous/unsubscribe?${q}`, { method: 'POST' }).catch(() => null)
    setState(res?.ok ? 'done' : 'error')
  }
  if (state === 'done') return <p role="status">You&rsquo;re off the list, and you won&rsquo;t get the launch email on January 18.</p>
  return (
    <>
      <p>Press the button and we&rsquo;ll take you off the list. You won&rsquo;t get the launch email on January 18.</p>
      <button className="btn gn-btn-dark" onClick={leave} disabled={state === 'busy'}>{state === 'busy' ? 'Taking you off...' : 'Take me off the list'}</button>
      {state === 'error' && (
        <p role="alert">That didn&rsquo;t go through. Write to <a href="mailto:booking@chrismarvelspeaks.com?subject=Unsubscribe">booking@chrismarvelspeaks.com</a> and we&rsquo;ll take you off by hand.</p>
      )}
    </>
  )
}
