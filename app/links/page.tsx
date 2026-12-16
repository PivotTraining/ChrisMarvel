import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import '../globals.css'
import styles from './links.module.css'
import { ChevronMark } from '../captains-room/ChevronMark'

// Rebuilt at most once an hour, so the date-based sections switch on their own.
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
  tone: 'blue' | 'pink' | 'gold' | 'teal' | 'violet'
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
  const now = Date.now()
  const webinarOpen = now < WEBINAR_OVER
  const bookOut = now >= BOOK_OUT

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
          open={webinarOpen}
          icon={<ChevronMark size={30} tone="dark" title="" />}
          label="Captain's Room"
          sub={webinarOpen ? 'Free parent webinar · Mon, Dec 21' : 'Leadership for young athletes'}
        >
          {webinarOpen ? (
            <>
              <span className={styles.live}>
                <span className={styles.dot} aria-hidden />
                Free · Mon, Dec 21 · 7 PM ET
              </span>
              <p className={styles.panelTitle}>Stop Being Your Kid&apos;s Motivation</p>
              <p className={styles.panelText}>For parents of athletes ages 10 to 18.</p>
              <Btn href="/captains-room#register" label="Save my free seat" primary />
              <Btn href="/captains-room" label="How Captain's Room works" />
            </>
          ) : (
            <>
              <p className={styles.panelTitle}>Leadership for young athletes</p>
              <p className={styles.panelText}>An 8-week live group for ages 10 to 18.</p>
              <Btn href="/captains-room" label="See Captain's Room" primary />
            </>
          )}
        </Drop>

        <Drop
          tone="pink"
          icon={<Image src="/pinklemon/cover-web.jpg" alt="" width={720} height={1113} sizes="40px" className={styles.tileCover} />}
          label="The Pink Lemon"
          sub={bookOut ? 'My new book · Out now' : 'My new book · Out Dec 30'}
        >
          {bookOut ? (
            <>
              <p className={styles.panelText}>The new book on pressure and performance is out now.</p>
              <Btn href="/pinklemon#buy" label="Get your copy" primary />
              <Btn href="/pinklemon#chapter" label="Read Chapter One free" />
            </>
          ) : (
            <>
              <p className={styles.panelText}>The new book comes out Dec 30. Start reading today.</p>
              <Btn href="/pinklemon#chapter" label="Read Chapter One free" primary />
              <Btn href="/pinklemon" label="About the book" />
            </>
          )}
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
