'use client'

import { useEffect, useState } from 'react'

/* The name comes from the form a moment ago and stays in this browser tab. */
export default function Thanks() {
  const [who, setWho] = useState<{ name: string; emailed: boolean }>({ name: '', emailed: false })
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem('gn-welcome') || '{}')
      setWho({ name: String(saved.name || ''), emailed: saved.emailed === true })
    } catch {}
  }, [])
  return (
    <>
      <span className="gn-badge">You&rsquo;re on the list</span>
      <h1>{who.name ? `Thank you, ${who.name}` : 'Thank you'}</h1>
      <p>
        GO NERVOUS comes out on Monday, January 18, 2027, and I&rsquo;ll email you the link that day. The Kindle book comes first, and a
        paperback will follow.
      </p>
      <p>
        You don&rsquo;t have to wait until January for something you can use. Five to Go is a short piece from the book, and it&rsquo;s yours now.
        {who.emailed && <> I&rsquo;ve emailed you a copy too. If you don&rsquo;t see it in a few minutes, look in your spam or promotions folder.</>}
      </p>
    </>
  )
}
