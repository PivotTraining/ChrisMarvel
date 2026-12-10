import type { ReactNode } from 'react'
import SiteNav from './SiteNav'
import SiteFooter from './SiteFooter'
import BookingForm from './BookingForm'
import KeynoteCards from './KeynoteCards'
import FadeIn from './FadeIn'
import { FORMATS } from './keynotes'

export type BuyerPageProps = {
  slug: string
  kicker: string
  title: ReactNode
  tagline: string
  description: ReactNode
  image: { src: string; alt: string; width: number; height: number }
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

      <header className="hero buyer-hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge badge-gold">{p.kicker}</span>
            <h1>{p.title}</h1>
            <p className="hero-tagline">{p.tagline}</p>
            <div className="hero-description">{p.description}</div>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-gold">Request a Custom Quote</a>
              <a href="https://youtu.be/AAAURVaEE48?si=4LKNwd9qRLYzhkNp" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white">Watch the Speaker Reel</a>
            </div>
          </div>
          <div className="hero-image-container">
            <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="eager" />
          </div>
        </div>
      </header>

      <section className="buyer-section" aria-label="What this audience needs">
        <div className="container">
          <span className="badge badge-navy">Where Chris Fits</span>
          <h2>{p.needsHeading}</h2>
          <div className="lead">{p.needsLead}</div>
          <ul className="buyer-list">
            {p.needs.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        </div>
      </section>

      <section className="keynotes" id="keynotes" aria-label="Recommended keynotes">
        <div className="container">
          <span className="badge badge-gold">Recommended Keynotes</span>
          <h2>Talks Built for <span className="accent">This Room</span></h2>
          <p className="keynotes-subtitle">{p.keynoteLead} {FORMATS}</p>
          <KeynoteCards ids={p.keynoteIds} />
        </div>
      </section>

      <section className="cred-section" aria-label="Experience">
        <div className="container">
          <div className="cred-head">
            <span className="badge badge-gold">Experience</span>
            <h2>{p.proofHeading}</h2>
            {p.proofLead && <p>{p.proofLead}</p>}
          </div>
          <div className="cred-grid">
            {p.proof.map((c) => (
              <article className="cred-card fade-in" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {p.extra}

      <section className="contact" id="contact" aria-label="Request a custom quote">
        <div className="container">
          <div className="contact-info">
            <span className="badge badge-gold">Book Chris</span>
            <h2>Request a <span className="accent">Custom Quote</span></h2>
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

      <section className="other-markets" aria-label="Other audiences Chris serves">
        <div className="container">
          <p>Chris also works with</p>
          <div className="downloads">
            {MARKETS.filter((m) => m.slug !== p.slug).map((m) => (
              <a key={m.slug} href={`/${m.slug}`} className="btn btn-navy">{m.label}</a>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
