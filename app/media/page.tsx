import type { Metadata } from 'next'
import '../globals.css'
import BuyerPage from '../_components/BuyerPage'

export const metadata: Metadata = {
  title: 'Media & Partnerships | Hosting, Interviews & Featured Conversations',
  description:
    'Chris Marvel Davis, author of The Pink Lemon and The What If Effect and host of The Pink Lemon Podcast, is available for hosting, interviews, panels and brand partnerships.',
  alternates: { canonical: '/media' },
  openGraph: { url: 'https://chrismarvelspeaks.com/media', title: 'Chris Marvel Davis | Media & Partnerships' },
}

export default function MediaPage() {
  return (
    <BuyerPage
      slug="media"
      kicker="Media & Partnerships"
      title={<>Conversations That <span className="accent">Move</span></>}
      tagline="Hosting, interviews and featured conversations."
      description={
        <p>
          Chris is the author of three books, including The Pink Lemon (December 30, 2026), and the host of The Pink Lemon Podcast.
          He is available to host, moderate, sit for interviews and partner with brands whose audiences care about performance, setbacks and growth.
        </p>
      }
      image={{ src: '/images/gallery-stage.jpg', alt: 'Chris Marvel Davis with a microphone addressing a full ballroom audience', width: 1400, height: 933, focus: '88% center' }}
      needsHeading={<>Ways to <span className="accent">Work Together</span></>}
      needsLead={<p>Chris brings a psychology background and plain language to conversations about pressure, losing and what comes next.</p>}
      needs={[
        <><strong>Hosting and emcee work:</strong> conferences, galas, award nights and live events.</>,
        <><strong>Moderating:</strong> panels and fireside conversations.</>,
        <><strong>Interviews:</strong> podcasts, radio, TV and print on performance, leadership and loss.</>,
        <><strong>Brand partnerships:</strong> campaigns and content tied to the books and podcast.</>,
        <><strong>Book events:</strong> author talks and signings, with bulk copies for attendees.</>,
        <><strong>Video:</strong> on-camera hosting and featured segments.</>,
      ]}
      keynoteIds={['pinkLemon', 'whatIf', 'pivot']}
      keynoteLead="Topics Chris speaks on in interviews and featured conversations."
      proofHeading={<>Media <span className="accent">Background</span></>}
      proof={[
        { title: 'The Pink Lemon Podcast', body: 'Chris sits down with athletes, coaches, researchers, business owners and friends to talk about the losses that shaped them.' },
        { title: 'Commentary', body: 'Commentary on leadership, human development and professional athletics featured on ESPN, Fox Sports, SportsTime Ohio, Yahoo, HuffPost and HuffPost Live, a regular guest spot on Radio One Cleveland, and an appearance on Earn Your Leisure.' },
        { title: 'Books', body: 'The Pink Lemon, The What If Effect and Love Laws, plus ON CAMERA, a field manual for communicating on camera.' },
      ]}
      extra={
        <section className="x-section x-dark" aria-label="Media kits">
          <div className="container">
            <span className="x-eyebrow">Press Materials</span>
            <h2 className="x-h2">Media <span className="accent">Kits</span></h2>
            <p className="x-lead">Bio, headshot, book summaries and suggested interview questions.</p>
            <div className="x-downloads">
              <a href="/downloads/chris-marvel-talent-portfolio.pdf" className="x-dl" target="_blank" rel="noopener"><span><b>Talent Portfolio</b><small>Bio, keynotes, experience and booking details</small></span><span className="arrow">PDF &darr;</span></a>
              <a href="/pinklemon/The-Pink-Lemon-Media-Kit.pdf" className="x-dl" target="_blank" rel="noopener"><span><b>The Pink Lemon Media Kit</b><small>Book summary, author bio and interview questions</small></span><span className="arrow">PDF &darr;</span></a>
            </div>
          </div>
        </section>
      }
      eventType="Media / Hosting / Interview"
      formLead={<p>Tell us about the show, event or partnership: the date, the audience and the format. Hosting and partnership work is quoted to fit.</p>}
    />
  )
}
