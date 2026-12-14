import type { Metadata } from 'next'
import Image from 'next/image'
import '../globals.css'
import styles from './links.module.css'
import { ChevronMark } from '../captains-room/ChevronMark'

// Rebuilt at most once an hour, so the date-based cards switch on their own.
export const revalidate = 3600

const title = 'Chris Marvel Davis | Links'
const description =
  "Book Chris to speak, read Chapter One of The Pink Lemon free, and save a seat for the Captain's Room parent webinar."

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

// Cut-over times, written in UTC. Midnight Eastern is 05:00 UTC in December.
const WEBINAR_OVER = Date.parse('2026-12-22T05:00:00Z') // after Mon Dec 21, 7 PM ET
const BOOK_OUT = Date.parse('2026-12-30T05:00:00Z') // Dec 30, 2026

const PIVOT_URL =
  'https://www.pivottraining.us/?utm_source=instagram&utm_medium=link_in_bio&utm_campaign=chrismarvel_links'

type LinkRow = { href: string; label: string; sub: string; external?: boolean }

const rows: LinkRow[] = [
  { href: '/#contact', label: 'Book Chris to speak', sub: 'Keynotes for schools, companies and teams' },
  { href: PIVOT_URL, label: 'Pivot Training & Development', sub: 'Training for schools and organizations', external: true },
  { href: '/on-camera', label: 'ON CAMERA field manual', sub: 'Speak naturally and clearly on video' },
  { href: '/book', label: 'All of my books', sub: 'The What If Effect, Love Laws and more' },
  { href: 'https://youtu.be/AAAURVaEE48', label: 'Watch my speaker reel', sub: 'On YouTube', external: true },
]

const socials = [
  { href: 'https://www.instagram.com/chrismarvel/', label: 'Instagram', icon: 'ig' },
  { href: 'https://www.linkedin.com/in/chrismarvel', label: 'LinkedIn', icon: 'in' },
  { href: 'https://youtu.be/AAAURVaEE48', label: 'YouTube', icon: 'yt' },
  { href: 'mailto:booking@chrismarvelspeaks.com', label: 'Email booking', icon: 'mail' },
]

function Icon({ name }: { name: string }) {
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

function Arrow({ external }: { external?: boolean }) {
  return (
    <svg className={styles.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      {external ? <path d="M8 16 16 8M9 8h7v7" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  )
}

export default function LinksPage() {
  const now = Date.now()
  const webinarOpen = now < WEBINAR_OVER
  const bookOut = now >= BOOK_OUT

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <div className={styles.avatar}>
            <Image
              src="/pinklemon/chris-headshot.jpg"
              alt="Chris Marvel Davis"
              width={720}
              height={1056}
              priority
              sizes="112px"
            />
          </div>
          <h1 className={styles.name}>Chris Marvel Davis</h1>
          <p className={styles.tagline}>Keynote speaker, author and performance coach</p>
          <p className={styles.place}>Atlanta, GA · Speaking nationwide</p>
        </header>

        <a className={`${styles.card} ${styles.captain}`} href="/captains-room#register">
          <span className={styles.cardMark}>
            <ChevronMark size={44} tone="dark" title="" />
          </span>
          <span className={styles.cardBody}>
            {webinarOpen ? (
              <>
                <span className={styles.pill}>Free parent webinar · Mon, Dec 21 · 7 PM ET</span>
                <span className={styles.cardTitle}>Stop Being Your Kid&apos;s Motivation</span>
                <span className={styles.cardSub}>For parents of athletes ages 10 to 18. Save your free seat.</span>
              </>
            ) : (
              <>
                <span className={styles.pill}>Captain&apos;s Room</span>
                <span className={styles.cardTitle}>Leadership for young athletes</span>
                <span className={styles.cardSub}>An 8-week live group for ages 10 to 18.</span>
              </>
            )}
          </span>
          <Arrow />
        </a>

        <a className={`${styles.card} ${styles.lemon}`} href={bookOut ? '/pinklemon#buy' : '/pinklemon#chapter'}>
          <span className={styles.cover}>
            <Image src="/pinklemon/cover-web.jpg" alt="The Pink Lemon book cover" width={720} height={1113} sizes="64px" />
          </span>
          <span className={styles.cardBody}>
            <span className={`${styles.pill} ${styles.pillPink}`}>{bookOut ? 'New book · Out now' : 'New book · Out Dec 30'}</span>
            <span className={styles.cardTitle}>The Pink Lemon</span>
            <span className={styles.cardSub}>{bookOut ? 'Get your copy.' : 'Read Chapter One free.'}</span>
          </span>
          <Arrow />
        </a>

        <nav className={styles.list} aria-label="Links">
          {rows.map((r) => (
            <a
              key={r.label}
              className={styles.row}
              href={r.href}
              {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span>
                <span className={styles.rowLabel}>{r.label}</span>
                <span className={styles.rowSub}>{r.sub}</span>
              </span>
              <Arrow external={r.external} />
            </a>
          ))}
        </nav>

        <div className={styles.socials}>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className={styles.social}
              {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon name={s.icon} />
            </a>
          ))}
        </div>

        <footer className={styles.foot}>
          <a href="/">ChrisMarvelSpeaks.com</a>
          <span>booking@chrismarvelspeaks.com</span>
        </footer>
      </div>
    </main>
  )
}
