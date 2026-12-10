import './globals.css'
import SiteNav from './_components/SiteNav'
import SiteFooter from './_components/SiteFooter'
import BookingForm from './_components/BookingForm'
import KeynoteCards from './_components/KeynoteCards'
import FadeIn from './_components/FadeIn'
import { FORMATS } from './_components/keynotes'

const MARKETS = [
  { href: '/corporate', kicker: 'Lead market', title: 'Corporate & Enterprise', body: 'Sales kickoffs, conventions and executive retreats.', lead: true },
  { href: '/education', kicker: 'Education', title: 'Education', body: 'Schools, universities and professional development.' },
  { href: '/sports', kicker: 'Sports', title: 'Sports & Athletics', body: 'Athlete development and competitive performance.' },
  { href: '/media', kicker: 'Media', title: 'Media & Partnerships', body: 'Hosting, interviews and featured conversations.' },
]

export default function Home() {
  return (
    <>
      <FadeIn />
      <SiteNav />

      {/* ===== HERO ===== */}
      <header className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <span className="badge badge-gold">Human Performance Strategist &middot; Keynote Speaker &middot; Author</span>
            <h1>Chris Marvel <span className="accent">Davis</span></h1>
            <p className="hero-tagline">Ideas that move the conversation forward.</p>
            <p className="hero-description">
              Chris helps organizations get better performance from their people under pressure. He speaks at sales kickoffs,
              conventions and executive retreats, and he brings the same work to schools, universities, athletes and live audiences.
            </p>
            <div className="hero-buttons">
              <a href="/corporate" className="btn btn-gold">Corporate &amp; Enterprise</a>
              <a href="https://youtu.be/AAAURVaEE48?si=4LKNwd9qRLYzhkNp" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white">Watch the Speaker Reel</a>
            </div>
          </div>
          <div className="hero-image-container">
            <img
              src="/images/hero-headshot.jpg"
              alt="Chris Marvel Davis holding a microphone and giving a thumbs-up while presenting in front of a projected slide"
              width={1400}
              height={1419}
              loading="eager"
            />
          </div>
        </div>
      </header>

      {/* ===== FOUR BUYER PATHWAYS ===== */}
      <section className="markets" id="markets" aria-label="Who Chris works with">
        <div className="container">
          <span className="badge badge-navy">One Speaker, Four Audiences</span>
          <h2>Find the Right <span className="accent">Room</span></h2>
          <p className="markets-intro">Each audience has its own page with the talks, experience and booking details that fit it.</p>
          <div className="market-grid">
            {MARKETS.map((m) => (
              <a key={m.href} href={m.href} className={`market-card${m.lead ? ' market-card-lead' : ''}`}>
                <span className="market-kicker">{m.kicker}</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <span className="market-link">Explore &rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUSTED BY BAR ===== */}
      <section className="trusted-bar" aria-label="Organizations Chris has worked with">
        <div className="container">
          <div className="trusted-bar-label">Organizations and Athletes Chris Has Worked With</div>
          <div className="trusted-logos">
            <span>Johnson &amp; Johnson</span>
            <span>CUNY</span>
            <span>Cleveland Metro Schools</span>
            <span>Head Start</span>
            <span>NFL / NBA Athletes</span>
          </div>
        </div>
      </section>

      {/* ===== CREDIBILITY ===== */}
      <section className="cred-section" id="experience" aria-label="Corporate and professional athlete experience">
        <div className="container">
          <div className="cred-head">
            <span className="badge badge-gold">Experience</span>
            <h2>From the Boardroom to the <span className="accent">Locker Room</span></h2>
            <p>For fifteen years Chris ran an executive and leadership coaching practice, working one on one with senior leaders and with professional athletes in the NFL and NBA.</p>
          </div>
          <div className="cred-grid">
            <article className="cred-card fade-in">
              <h3>Johnson &amp; Johnson</h3>
              <p>Johnson &amp; Johnson retained Chris to train its teams.</p>
            </article>
            <article className="cred-card fade-in">
              <h3>Terrell Owens</h3>
              <p>Chris served as personal development coach to Terrell Owens, NFL Hall of Fame wide receiver.</p>
            </article>
            <article className="cred-card fade-in">
              <h3>Lamar Odom</h3>
              <p>Chris served as life coach to Lamar Odom, two-time NBA champion.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== NEW BOOK: THE PINK LEMON ===== */}
      <section className="pl-feature" id="pink-lemon" aria-label="The Pink Lemon, the new book by Chris Marvel Davis">
        <div className="container">
          <a href="/pinklemon" className="pl-feature-cover" aria-label="Go to The Pink Lemon book page">
            <img src="/pinklemon/cover-web.jpg" alt="The Pink Lemon by Chris Marvel Davis book cover" loading="lazy" width={720} height={1113} />
          </a>
          <div className="pl-feature-content">
            <span className="pl-feature-badge">New Book &middot; Out December 30, 2026</span>
            <h2>The Pink <span>Lemon</span></h2>
            <p className="pl-feature-sub">Why losing isn&rsquo;t always what it looks like.</p>
            <p>
              Getting beaten, losing by an inch, having something taken, chasing the wrong prize and walking away on purpose all get called a loss.
              Each one needs a different response, and the usual advice only fits one of them. Coming in paperback and ebook.
            </p>
            <div className="book-buttons">
              <a href="/pinklemon" className="btn btn-navy">See the Book</a>
              <a href="/pinklemon#chapter" className="btn pl-feature-btn">Read Chapter One Free</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="mission" id="about" aria-label="About Chris Marvel Davis">
        <div className="container">
          <div className="mission-content">
            <span className="badge badge-gold">About Chris</span>
            <h2>From the Inner City<br />To the <span className="accent">Main Stage</span></h2>
            <p>
              Chris Marvel Davis was raised in <strong>Cleveland, Ohio</strong>, in an era shaped by inner-city drugs, violence and economic uncertainty.
              He went on to become a <strong>college graduate</strong>, a <strong>published author</strong>, a <strong>business owner</strong> and a <strong>family man</strong>.
            </p>
            <p>
              Today he is a human performance strategist, keynote speaker and author. He holds a master&rsquo;s degree in psychology and has more than ten years
              of experience training leaders, educators, students and teams. His talks focus on how people think, decide and perform under pressure,
              and he gives audiences tools they can use the same week.
            </p>
            <p>
              He has written three books: <a href="/pinklemon"><strong>The Pink Lemon</strong></a>, <a href="/book/what-if-effect"><strong>The What If Effect</strong></a> and{' '}
              <a href="/book/love-laws"><strong>Love Laws</strong></a>. He lives in Atlanta with his wife, Jazmine, and their three sons.
            </p>
            <div className="credentials-row">
              <span className="credential-tag">M.S. Psychology</span>
              <span className="credential-tag">Human Performance Strategist</span>
              <span className="credential-tag">Author of Three Books</span>
              <span className="credential-tag">10+ Years Training Teams</span>
              <span className="credential-tag">NFL / NBA Athlete Coach</span>
            </div>
            <a href="/about" className="btn btn-navy" style={{ marginTop: '32px' }}>Full Bio</a>
          </div>
          <div className="mission-image">
            <img src="/images/about-portrait.jpg" alt="Black-and-white portrait of Chris Marvel Davis seated in an armchair, hands clasped, in an open-collared white shirt" loading="lazy" width={1200} height={1759} />
          </div>
        </div>
      </section>

      {/* ===== FULL-WIDTH STAGE PHOTO ===== */}
      <div className="stage-photo" role="img" aria-label="Chris Marvel Davis speaking to a seated audience during a professional development session">
        <img src="/images/gallery-stage.jpg" alt="Chris Marvel Davis speaking to an audience seated at round tables" loading="lazy" />
      </div>

      {/* ===== THE STANDARD ===== */}
      <section className="keynotes" id="standard" aria-label="The standard Chris holds himself to">
        <div className="container">
          <span className="badge badge-gold">The Standard</span>
          <h2>If nothing is different by Monday, <span className="accent">it didn&rsquo;t work</span></h2>
          <p className="keynotes-subtitle">
            Most organizations answer a strained team by buying something people can attend. A wellness week or a poster with a hotline on it
            is fine on its own. The problem comes when it replaces changing the thing that made it necessary.
          </p>
          <div className="keynote-grid">
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon" aria-hidden="true">&#128172;</div>
              <h3>Name what&rsquo;s actually happening</h3>
              <p>Every booking starts with a conversation about what the room is carrying, so the talk is built for your people and not pulled off a shelf.</p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon" aria-hidden="true">&#129504;</div>
              <h3>Give them something to run on</h3>
              <p>Psychology and behavioral science, applied to the pressure people are under right now, so they leave with something they can <strong>use on Monday</strong>.</p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon" aria-hidden="true">&#128101;</div>
              <h3>Equip the person closest to them</h3>
              <p>A strategy is delivered by the manager, the principal or the coach in the room. Chris makes sure that layer has what it needs.</p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon" aria-hidden="true">&#128202;</div>
              <h3>Show what moved</h3>
              <p>Where it fits, a short baseline before and after shows what changed, so you can see the result for yourself.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== PHOTO GALLERY STRIP ===== */}
      <section className="photo-gallery" aria-label="Photos of Chris Marvel Davis speaking">
        <div className="gallery-strip">
          <img src="/images/gallery-workshop.jpg" alt="Chris Marvel Davis presenting beside a projected slide in a wood-paneled conference room" loading="lazy" width={400} height={300} />
          <img src="/images/gallery-ballroom.jpg" alt="Chris Marvel Davis with a microphone addressing an audience at banquet tables in a hotel ballroom" loading="lazy" width={400} height={300} />
          <img src="/images/gallery-education.jpg" alt="Chris Marvel Davis speaking to a room of educators at a Head Start professional development day" loading="lazy" width={400} height={300} />
          <img src="/images/about-presenting.jpg" alt="Chris Marvel Davis speaking with a microphone to a group seated at training-room desks" loading="lazy" width={400} height={300} />
        </div>
      </section>

      {/* ===== KEYNOTES ===== */}
      <section className="keynotes" id="keynotes" aria-label="Signature keynotes">
        <div className="container">
          <span className="badge badge-gold">Signature Keynotes</span>
          <h2>Signature <span className="accent">Keynotes</span></h2>
          <p className="keynotes-subtitle">Every keynote is shaped to the room before Chris arrives. {FORMATS}</p>
          <KeynoteCards ids={['pressure', 'pivot', 'pinkLemon', 'invisible', 'whatIf', 'bat', 'nextPlay']} />
          <div className="keynote-grid" style={{ marginTop: -20 }}>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon" aria-hidden="true">&#128736;</div>
              <h3>Custom Programs &amp; Workshops</h3>
              <p>Multi-session programs built around your organization: manager development, student success programs such as TRIO and First-Year Experience, and K&ndash;12 professional development.</p>
            </article>
          </div>
          <a href="#contact" className="btn btn-gold">Request a Custom Quote</a>
        </div>
      </section>

      {/* ===== SPEAKER REEL ===== */}
      <section className="reel-section" id="reel" aria-label="Speaker reel">
        <div className="container">
          <span className="badge badge-navy">See Chris in Action</span>
          <h2>Speaker <span className="accent">Reel</span></h2>
          <p className="reel-subtitle">See Chris on stage with organizations, schools and universities.</p>
          <a href="https://youtu.be/AAAURVaEE48?si=4LKNwd9qRLYzhkNp" target="_blank" rel="noopener noreferrer" className="reel-container" aria-label="Watch the speaker reel on YouTube">
            <img src="/images/gallery-stage.jpg" alt="Watch Chris Marvel Davis's speaker reel" loading="lazy" />
            <div className="play-btn" aria-hidden="true"></div>
          </a>
        </div>
      </section>

      {/* ===== BOOKS GALLERY ===== */}
      <section className="books-gallery" id="book" aria-labelledby="books-gallery-h">
        <div className="container">
          <span className="badge badge-gold">Books by Chris Marvel Davis</span>
          <h2 id="books-gallery-h">The <span className="accent">Books</span></h2>
          <p className="books-gallery-intro">Every title has its own page. Pick one to read more, grab a free chapter or find where to buy it.</p>
          <div className="bg-grid">
            <a className="bg-card" href="/pinklemon">
              <div className="bg-art bg-art-pink"><img src="/pinklemon/cover-web.jpg" alt="The Pink Lemon book cover" loading="lazy" width={720} height={1113} /></div>
              <div className="bg-info"><span className="bg-tag bg-tag-new">New &middot; Dec 30, 2026</span><h3>The Pink Lemon</h3><p>Why losing isn&rsquo;t always what it looks like. Chapter One is free.</p><span className="bg-link">View book &rarr;</span></div>
            </a>
            <a className="bg-card" href="/pinklemon#story">
              <div className="bg-art bg-art-yellow"><img src="/pinklemon/story-cover-web.jpg" alt="Same Sour Attitude book cover" loading="lazy" width={720} height={1113} /></div>
              <div className="bg-info"><span className="bg-tag">Coming soon &middot; Fiction</span><h3>Same Sour Attitude</h3><p>A Pink Lemon story. One summer at Bellwether Market.</p><span className="bg-link">View book &rarr;</span></div>
            </a>
            <a className="bg-card" href="/book/what-if-effect">
              <div className="bg-art"><img src="/images/book-cover-v13.png" alt="The What If Effect book cover" loading="lazy" width={400} height={640} /></div>
              <div className="bg-info"><span className="bg-tag">Available now</span><h3>The What If Effect</h3><p>Twelve questions that will change your life.</p><span className="bg-link">View book &rarr;</span></div>
            </a>
            <a className="bg-card" href="/on-camera">
              <div className="bg-art bg-art-teal"><div className="bg-oncam" aria-label="ON CAMERA book cover"><div className="small">A Field Manual</div><div className="title">ON<br/><span>CAMERA</span></div><div className="rule"></div><div className="small">Chris Marvel Davis</div></div></div>
              <div className="bg-info"><span className="bg-tag">Digital field manual</span><h3>ON CAMERA</h3><p>A 105-page field manual for communicating on camera.</p><span className="bg-link">View book &rarr;</span></div>
            </a>
            <a className="bg-card" href="/book/love-laws">
              <div className="bg-art bg-art-wood"><img src="/images/love-laws-cover.jpg" alt="Love Laws book cover" loading="lazy" width={932} height={1500} /></div>
              <div className="bg-info"><span className="bg-tag">2015 &middot; Relationships</span><h3>Love Laws</h3><p>The rules of love and relationships in the 21st century.</p><span className="bg-link">View book &rarr;</span></div>
            </a>
          </div>
          <div className="book-buttons books-gallery-cta">
            <a href="/book" className="btn btn-navy">See All Books</a>
            <a href="#contact" className="btn btn-outline-white" style={{ color: 'var(--navy)', borderColor: 'var(--navy)' }}>Bulk Orders for Events</a>
          </div>
        </div>
      </section>

      {/* ===== TALENT MATERIALS ===== */}
      <section className="buyer-section" id="materials" aria-label="Downloadable talent materials">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge badge-navy">For Event Planners</span>
          <h2>Talent <span className="accent">Materials</span></h2>
          <p className="lead" style={{ margin: '0 auto 28px' }}>Share these with your team or committee.</p>
          <div className="downloads" style={{ justifyContent: 'center' }}>
            <a href="/downloads/chris-marvel-enterprise-one-sheet.pdf" className="btn btn-navy" target="_blank" rel="noopener">Enterprise One-Sheet (PDF)</a>
            <a href="/downloads/chris-marvel-talent-portfolio.pdf" className="btn btn-navy" target="_blank" rel="noopener">Talent Portfolio (PDF)</a>
          </div>
        </div>
      </section>

      {/* Testimonials are held back until each quote has a named person and a verified outcome. */}

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner" aria-label="Book Chris Marvel Davis">
        <div className="bg-img">
          <img src="/images/gallery-ballroom.jpg" alt="" loading="lazy" />
        </div>
        <div className="container">
          <div className="cta-banner-sub">Planning a kickoff, convention or retreat?</div>
          <h2>Bring Chris to <span className="accent">Your Stage</span></h2>
          <p>Corporate keynotes, workshops and multi-session programs, plus dedicated programs for education, sports and media.</p>
          <a href="/corporate" className="btn btn-gold">See Corporate Keynotes</a>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="faq-section" id="faq" aria-label="Frequently asked questions">
        <div className="container">
          <span className="badge badge-gold">FAQ</span>
          <h2>Frequently Asked <span className="accent">Questions</span></h2>
          <div className="faq-grid">
            <details className="faq-item" open>
              <summary>What does Chris speak about?</summary>
              <p>Chris speaks on how people think, decide and perform under pressure. His signature keynotes are Pressure Is a Privilege, The Psychology of the Pivot, The Pink Lemon, The Invisible Injury and The What If Effect, plus Take the Bat Off Your Shoulders for students and Next Play for young athletes.</p>
            </details>
            <details className="faq-item">
              <summary>How much does it cost to book Chris?</summary>
              <p>Every engagement is quoted to its format, audience size, location and travel. Send your details through the form below or email booking@chrismarvelspeaks.com for a custom quote.</p>
            </details>
            <details className="faq-item">
              <summary>What types of events does Chris speak at?</summary>
              <p>Sales kickoffs, conventions, executive retreats, leadership summits, professional development days, student assemblies, university student success programs, athletic programs and live events that need a host or moderator. Formats run from a 60-minute keynote to multi-session programs.</p>
            </details>
            <details className="faq-item">
              <summary>Who has Chris worked with?</summary>
              <p>Johnson &amp; Johnson, CUNY, the Cleveland Metropolitan School District, Head Start networks and the Boys &amp; Girls Club. He has coached professional athletes one on one, including serving as personal development coach to Terrell Owens and life coach to Lamar Odom.</p>
            </details>
            <details className="faq-item">
              <summary>Can Chris tailor a keynote to our organization?</summary>
              <p>Yes. Every keynote and workshop starts with a conversation about your people, your event and what you want them to leave with.</p>
            </details>
            <details className="faq-item">
              <summary>How do I book Chris?</summary>
              <p>Fill out the form below or email booking@chrismarvelspeaks.com with your event date, location, audience size and goals.</p>
            </details>
          </div>
        </div>
      </section>

      {/* ===== CONTACT / BOOKING ===== */}
      <section className="contact" id="contact" aria-label="Book Chris Marvel Davis">
        <div className="container">
          <div className="contact-info">
            <span className="badge badge-gold">Book Chris</span>
            <h2>Request a <span className="accent">Custom Quote</span></h2>
            <p className="contact-description">
              Tell us about your event: the date, the audience and what you want people to leave with. We will reply with availability and a custom quote.
            </p>
            <ul className="contact-details">
              <li><div><span className="label">Booking Inquiries</span><a href="mailto:booking@chrismarvelspeaks.com">booking@chrismarvelspeaks.com</a></div></li>
              <li><div><span className="label">Based In</span>Atlanta, GA &bull; Cleveland, OH &bull; Travels nationally</div></li>
              <li><div><span className="label">Fees</span>Custom quote based on format, audience, location and travel</div></li>
            </ul>
          </div>
          <div className="contact-form">
            <BookingForm source="Homepage" />
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
