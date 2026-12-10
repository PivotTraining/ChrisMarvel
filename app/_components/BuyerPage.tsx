import type { ReactNode } from 'react'
import SiteNav from './SiteNav'
import SiteFooter from './SiteFooter'
import BookingForm from './BookingForm'
import KeynoteCards from './KeynoteCards'
import FadeIn from './FadeIn'
import { FORMATS } from './keynotes'
import ReelPlayer from './ReelPlayer'

export type BuyerPageProps = {
  slug: string
  kicker: string
  title: ReactNode
  tagline: string
  description: ReactNode
  image: { src: string; alt: string; width: number; height: number; focus?: string }
  needsHeading: ReactNode
  needsLead: ReactNode
  needs: ReactNode[]
  keynoteIds: string[]
  keynoteLead: string
  proofHeading: ReactNode
  proofLead?: ReactNode
  proof: { title: string; body: ReactNode }[]
  eventType: string
  formLead: ReactNode
  extra?: ReactNode
}

const MARKETS = [
  { slug: 'corporate', label: 'Corporate & Enterprise' },
  { slug: 'education', label: 'Education' },
  { slug: 'sports', label: 'Sports & Athletics' },
  { slug: 'media', label: 'Media & Partnerships' },
]

export default function BuyerPage(p: BuyerPageProps) {
  return (
    <>
      <FadeIn />
      <SiteNav />

      <header className="x-hero x-hero-sub">
        <div className="x-hero-media">
          <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="eager" style={{ objectPosition: p.image.focus ?? 'center 25%' }} />
        </div>
        <div className="x-hero-body">
          <div className="container">
            <div className="x-hero-copy">
              <span className="x-eyebrow">{p.kicker}</span>
              <h1>{p.title}</h1>
              <p className="x-hero-tagline">{p.tagline}</p>
              <div className="x-hero-desc">{p.description}</div>
              <div className="x-hero-buttons">
                <a href="#contact" className="btn btn-gold">Request a Custom Quote</a>
                <a href="#reel" className="btn btn-ghost btn-play">Watch the Reel</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="x-section x-bone x-needs" aria-label="What this audience needs">
        <div className="container">
          <div>
            <span className="x-eyebrow">Where Chris Fits</span>
            <h2 className="x-h2">{p.needsHeading}</h2>
            <div className="x-lead">{p.needsLead}</div>
          </div>
          <ol className="x-needs-list">
            {p.needs.map((n, i) => <li key={i}><span>{n}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="x-section x-dark" id="keynotes" aria-label="Recommended keynotes">
        <div className="container">
          <div className="x-keynotes-head">
            <div>
              <span className="x-eyebrow">Recommended Keynotes</span>
              <h2 className="x-h2">Talks Built for <span className="accent">This Room</span></h2>
            </div>
            <p className="x-lead">{p.keynoteLead} {FORMATS}</p>
          </div>
          <KeynoteCards ids={p.keynoteIds} />
          <div className="x-kn-foot">
            <p>Want something built around your theme? Every keynote can run as a workshop or a multi-session program.</p>
            <a href="#contact" className="btn btn-gold">Request a Custom Quote</a>
          </div>
        </div>
      </section>

      <section className="x-section x-dark" style={{ background: 'var(--ink-2)' }} aria-label="Experience">
        <div className="container">
          <span className="x-eyebrow">Experience</span>
          <h2 className="x-h2">{p.proofHeading}</h2>
          {p.proofLead && <p className="x-lead">{p.proofLead}</p>}
          <div className="x-proof-grid">
            {p.proof.map((c) => (
              <article className="x-proof fade-in" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="x-section x-dark x-reel" id="reel" aria-label="Speaker reel">
        <div className="container">
          <span className="x-eyebrow center">See Chris in Action</span>
          <h2 className="x-h2">Speaker <span className="accent">Reel</span></h2>
          <p className="x-lead">Chris on stage with organizations, schools and universities.</p>
          <ReelPlayer />
        </div>
      </section>

      {p.extra}

      <section className="contact x-contact" id="contact" aria-label="Request a custom quote">
        <div className="container">
          <div className="contact-info">
            <span className="x-eyebrow">Book Chris</span>
            <h2>Request a <span className="accent" style={{ color: 'var(--gold)' }}>Custom Quote</span></h2>
            <div className="contact-description">{p.formLead}</div>
            <ul className="contact-details">
              <li><div><span className="label">Booking Inquiries</span><a href="mailto:booking@chrismarvelspeaks.com">booking@chrismarvelspeaks.com</a></div></li>
              <li><div><span className="label">Fees</span>Custom quote based on format, audience, location and travel</div></li>
              <li><div><span className="label">Talent Materials</span>
                <a href="/downloads/chris-marvel-enterprise-one-sheet.pdf" target="_blank" rel="noopener">Enterprise one-sheet (PDF)</a><br />
                <a href="/downloads/chris-marvel-talent-portfolio.pdf" target="_blank" rel="noopener">Talent portfolio (PDF)</a>
              </div></li>
            </ul>
          </div>
          <div className="contact-form">
            <BookingForm defaultEventType={p.eventType} source={`/${p.slug}`} />
          </div>
        </div>
      </section>

      <section className="x-others" aria-label="Other audiences Chris serves">
        {MARKETS.filter((m) => m.slug !== p.slug).map((m) => (
          <a key={m.slug} href={`/${m.slug}`}>
            <small>Chris also works with</small>
            <b>{m.label} &rarr;</b>
          </a>
        ))}
      </section>

      <SiteFooter />
    </>
  )
}
