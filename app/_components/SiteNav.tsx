'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '/corporate', label: 'Corporate' },
  { href: '/education', label: 'Education' },
  { href: '/sports', label: 'Sports' },
  { href: '/media', label: 'Media' },
  { href: '/#keynotes', label: 'Keynotes' },
  { href: '/book', label: 'Books' },
  { href: '/about', label: 'About' },
]

export default function SiteNav({ bookHref = '#contact' }: { bookHref?: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav id="navbar" className={`${open ? 'open' : ''}${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
      <div className="container">
        <a href="/" className="nav-logo" aria-label="Chris Marvel Davis homepage">
          Chris<img src="/images/chris-marvel-logo.png" alt="" className="nav-logo-icon" width={28} height={28} /><span>Marvel</span>
        </a>
        <ul className={`nav-links ${open ? 'show' : ''}`} role="menubar">
          {links.map((l) => (
            <li role="none" key={l.href}><a href={l.href} role="menuitem" onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
          <li role="none"><a href={bookHref} className="nav-cta" role="menuitem" onClick={() => setOpen(false)}>Book Chris</a></li>
        </ul>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation menu" aria-expanded={open}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  )
}
