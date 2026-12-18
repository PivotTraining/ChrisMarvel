'use client'

import { useEffect, useRef } from 'react'
import { ChevronMark } from './ChevronMark'
import styles from './captains-room.module.css'

type WelcomeProps = {
  tag: string
  heading: string
  intro: string
  steps: string[]
  closing: string
  signoff: string
  action?: { href: string; label: string }
  zoom?: { label: string; href: string }
  calendar?: { label: string; links: { href: string; label: string; download?: boolean }[] }
  className?: string
  focus?: boolean
}

// The card a parent sees right after a Captain's Room form goes through.
export default function Welcome({ tag, heading, intro, steps, closing, signoff, action, zoom, calendar, className, focus = true }: WelcomeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!focus) return
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    ref.current?.focus({ preventScroll: true })
  }, [focus])

  return (
    <div ref={ref} className={`${styles.welcome} ${className ?? ''}`} role="status" tabIndex={-1}>
      <div className={styles.welcomeTop}>
        <ChevronMark size={52} tone="dark" title="" className={styles.welcomeMark} />
        <span className={styles.welcomeTag}>{tag}</span>
        <h3 className={styles.welcomeHeading}>{heading}</h3>
      </div>
      <div className={styles.welcomeBody}>
        <p>{intro}</p>
        <p className={styles.welcomeLabel}>What happens next</p>
        <ol className={styles.welcomeSteps}>
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {zoom && (
          <div className={styles.welcomeZoom}>
            <p className={styles.welcomeLabel}>{zoom.label}</p>
            <a className={styles.welcomeZoomLink} href={zoom.href} target="_blank" rel="noopener noreferrer">
              {zoom.href}
            </a>
          </div>
        )}
        {calendar && (
          <div className={styles.welcomeCal}>
            <p className={styles.welcomeLabel}>{calendar.label}</p>
            <div className={styles.welcomeCalLinks}>
              {calendar.links.map((link) => (
                <a
                  key={link.href}
                  className={styles.welcomeCalLink}
                  href={link.href}
                  {...(link.download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
        <p>{closing}</p>
        {action && (
          <a className={`btn ${styles.btnMain} ${styles.welcomeAction}`} href={action.href}>
            {action.label}
          </a>
        )}
        <p className={styles.welcomeSign}>
          {signoff}
          <span>Chris</span>
        </p>
      </div>
    </div>
  )
}
