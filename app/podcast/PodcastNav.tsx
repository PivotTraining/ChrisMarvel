'use client'

import { useState } from 'react'

export default function PodcastNav() {
  const [open, setOpen] = useState(false)

  return (
    <nav id="navbar" className={`pod-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
      <div className="container">
        <a href="/" className="nav-logo" aria-label="Chris Marvel homepage">
          Chris<img src="/images/chris-marvel-logo.png" alt="Chris Marvel logo" className="nav-logo-icon" width={28} height={28} /><span>Marvel</span>
        </a>
        <ul className={`nav-links ${open ? 'show' : ''}`} role="menubar">
          <li role="none"><a href="/about" role="menuitem">About</a></li>
          <li role="none"><a href="/#standard" role="menuitem">The Standard</a></li>
          <li role="none"><a href="/#keynotes" role="menuitem">Keynotes</a></li>
          <li role="none"><a href="/#reel" role="menuitem">Reel</a></li>
          <li role="none"><a href="/book" role="menuitem">Books</a></li>
          <li role="none"><a href="/podcast" role="menuitem" aria-current="page">Podcast</a></li>
          <li role="none"><a href="/captains-room" role="menuitem">Captain&rsquo;s Room</a></li>
          <li role="none"><a href="/communities" role="menuitem">Communities</a></li>
          <li role="none"><a href="/#contact" className="nav-cta" role="menuitem">Book Chris</a></li>
        </ul>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation menu" aria-expanded={open}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  )
}
