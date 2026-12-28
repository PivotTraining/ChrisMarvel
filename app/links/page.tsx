import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import '../globals.css'
import styles from './links.module.css'
import { ChevronMark } from '../captains-room/ChevronMark'

// Rebuilt at most once a minute, so tonight's webinar button comes off by itself.
export const revalidate = 60

// The Ride Home, free parent webinar: Mon Dec 28 2026, 7:00 to 7:45 PM ET.
const RIDE_HOME = 'https://us06web.zoom.us/meeting/register/PrnboA2HQtC0O3esV5fX5g'
const RIDE_HOME_ENDS = Date.parse('2026-12-28T19:45:00-05:00')

const title = 'Chris Marvel Davis | Links'
const description =
  "See the new book GO NERVOUS, book Chris to speak, watch the speaker reel, and enroll your athlete in Captain's Room, an 8-week leadership group starting January 11."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/links' },
  openGraph: {
    title,
    description,
    url: '/links',
    type: 'website',
    siteName: 'Chris Marvel Speaks',
    images: [{ url: '/images/og-card.jpg' }],
  },
  twitter: { card: 'summary_large_image', title, description, creator: '@chrismarvel' },
}

const UTM = 'utm_source=instagram&utm_medium=link_in_bio&utm_campaign=chrismarvel_links'
const PIVOT = 'https://www.pivottraining.us'
const REEL = 'https://youtu.be/9xYaJ-BwUaI'
const REEL_EMBED = 'https://www.youtube-nocookie.com/embed/9xYaJ-BwUaI?rel=0&modestbranding=1&playsinline=1'

type LinkBtn = { href: string; label: string; primary?: boolean }

function isExternal(href: string) {
  return href.startsWith('http')
}

function Btn({ href, label, primary }: LinkBtn) {
  return (
    <a
      className={`${styles.btn} ${primary ? styles.btnPrimary : ''}`}
      href={href}
      {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{label}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
        {isExternal(href) ? <path d="M8 16 16 8M9 8h7v7" /> : <path d="M9 6l6 6-6 6" />}
      </svg>
    </a>
  )
}

type DropProps = {
  tone: 'blue' | 'orange' | 'pink' | 'gold' | 'teal' | 'violet'
  icon: ReactNode
  label: string
  sub: string
  open?: boolean
  children: ReactNode
}

function Drop({ tone, icon, label, sub, open, children }: DropProps) {
  return (
    <details className={`${styles.drop} ${styles[tone]}`} open={open}>
      <summary className={styles.summary}>
        <span className={styles.tile}>{icon}</span>
        <span className={styles.sumText}>
          <span className={styles.sumLabel}>{label}</span>
          <span className={styles.sumSub}>{sub}</span>
        </span>
        <svg className={styles.chev} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className={styles.panel}>{children}</div>
    </details>
  )
}

const ic = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, 'aria-hidden': true } as const

const MicIcon = (
  <svg {...ic}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
  </svg>
)
const BuildingIcon = (
  <svg {...ic}>
    <path d="M4 21V6l8-3 8 3v15M9 21v-4h6v4M8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01" />
  </svg>
)
const BooksIcon = (
  <svg {...ic}>
    <path d="M4 19.5V5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2.5ZM11 3h7a2 2 0 0 1 2 2v14.5a2 2 0 0 0-2-2h-7" />
  </svg>
)

function Social({ name }: { name: string }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, 'aria-hidden': true } as const
  if (name === 'ig')
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  if (name === 'in')
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10.5V17M8 7.2v.1M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.7 2.5-2.7s2.4 1 2.4 2.7V17" />
      </svg>
    )
  if (name === 'yt')
    return (
      <svg {...common}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
      </svg>
    )
  return (
    <svg {...common}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

const socials = [
  { href: 'https://www.instagram.com/chrismarvel/', label: 'Instagram', icon: 'ig' },
  { href: 'https://www.linkedin.com/in/chrismarvel', label: 'LinkedIn', icon: 'in' },
  { href: REEL, label: 'YouTube', icon: 'yt' },
  { href: 'mailto:booking@chrismarvelspeaks.com', label: 'Email booking', icon: 'mail' },
]

export default function LinksPage() {
  const rideHome = Date.now() < RIDE_HOME_ENDS
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <Image
            className={styles.heroImg}
            src="/images/hero-headshot.jpg"
            alt="Chris Marvel Davis speaking on stage"
            width={1400}
            height={1419}
            priority
            sizes="(max-width: 500px) 100vw, 460px"
          />
          <div className={styles.heroShade} aria-hidden />
          <div className={styles.heroText}>
            <span className={styles.kicker}>Keynote speaker · Author · Performance coach</span>
            <h1 className={styles.name}>
              Chris Marvel <span>Davis</span>
            </h1>
            <p className={styles.place}>Atlanta, GA · Speaking nationwide</p>
          </div>
        </header>

        {rideHome && (
          <a className={styles.cta} href={RIDE_HOME} target="_blank" rel="noopener noreferrer">
            Free parent webinar tonight, 7 PM ET
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        )}

        <a className={styles.cta} href="/#contact">
          Book Chris to speak
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>

        <section className={styles.reel} aria-labelledby="reel-h">
          <h2 id="reel-h" className={styles.reelTitle}>Watch the speaker reel</h2>
          <div className={styles.reelFrame}>
            <iframe
              src={REEL_EMBED}
              title="Chris Marvel Davis Speaker Reel 2027"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <p className={styles.hint}>Tap a section to open it</p>

        <Drop
          tone="blue"
          open
          icon={<ChevronMark size={30} tone="dark" title="" />}
          label="Captain's Room"
          sub="Leadership for young athletes · Starts Jan 11"
        >
          <span className={styles.live}>
            <span className={styles.dot} aria-hidden />
            Enrolling now · Starts Mon, Jan 11
          </span>
          <p className={styles.panelTitle}>Leadership for young athletes</p>
          <p className={styles.panelText}>
            An 8-week live group on Zoom for athletes ages 10 to 18. Enrollment closes after the first session on January 11.
          </p>
          <Btn href="/captains-room#price-title" label="Pricing and enrollment" primary />
          <Btn href="/captains-room#weeks" label="See the 8 weeks" />
        </Drop>

        <Drop tone="orange" icon={BooksIcon} label="GO NERVOUS" sub="My new book · Out January 18">
          <p className={styles.panelTitle}>The lie we believe about being ready</p>
          <p className={styles.panelText}>For people who have done the work and are still waiting to feel ready.</p>
          <Btn href="/go-nervous" label="See the book" primary />
          <Btn href="/go-nervous#launch" label="Tell me when it’s out" />
        </Drop>

        <Drop tone="gold" icon={MicIcon} label="Book Chris to speak" sub="Keynotes for schools, companies and teams">
          <p className={styles.panelText}>Keynotes and workshops for schools, companies and sports teams.</p>
          <Btn href="/#contact" label="Request a date" primary />
          <Btn href={REEL} label="Watch the speaker reel" />
          <Btn href="mailto:booking@chrismarvelspeaks.com" label="Email booking@chrismarvelspeaks.com" />
        </Drop>

        <Drop tone="teal" icon={BuildingIcon} label="Pivot Training & Development" sub="Training for schools and organizations">
          <p className={styles.panelText}>Professional development for schools and organizations.</p>
          <Btn href={`${PIVOT}/?${UTM}`} label="Visit Pivot" primary />
          <Btn href={`${PIVOT}/sessions?${UTM}`} label="Workshops and sessions" />
          <Btn href={`${PIVOT}/contact?${UTM}`} label="Contact Pivot" />
        </Drop>

        <Drop tone="violet" icon={BooksIcon} label="Books and guides" sub="The What If Effect, Love Laws and more">
          <Btn href="/book" label="All of my books" primary />
          <Btn href="/on-camera" label="ON CAMERA field manual" />
        </Drop>

        <div className={styles.socials}>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className={styles.social}
              {...(isExternal(s.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Social name={s.icon} />
            </a>
          ))}
        </div>

        <footer className={styles.foot}>
          <a href="/">ChrisMarvelSpeaks.com</a>
        </footer>
      </div>
    </main>
  )
}
