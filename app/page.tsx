'use client'

import './globals.css'
import { useEffect, useState } from 'react'
import { ChevronMark } from './captains-room/ChevronMark'
import PodcastArt from './podcast/PodcastArt'
import { emailBooking, saveBooking } from './_lib/bookings'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [eventType, setEventType] = useState('')

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('event') === 'youth-athlete-leadership') {
      setEventType('Youth Athlete Leadership')
    }

    const handleScroll = () => {
      const nav = document.getElementById('navbar')
      if (nav) {
        nav.style.background = window.scrollY > 50
          ? 'rgba(17, 29, 53, 0.98)'
          : 'rgba(17, 29, 53, 0.95)'
      }
    }
    window.addEventListener('scroll', handleScroll)

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormSubmitting(true)
    const form = e.currentTarget
    const data = new FormData(form)

    const [saved, emailed] = await Promise.all([
      saveBooking(data).catch(() => false),
      emailBooking(data).catch(() => false),
    ])
    if (saved || emailed) {
      setFormSubmitted(true)
      form.reset()
    } else {
      alert('Something went wrong. Please email booking@chrismarvelspeaks.com directly.')
    }
    setFormSubmitting(false)
  }

  return (
    <>
      {/* ===== NAVIGATION ===== */}
      <nav id="navbar" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        <div className="container">
          <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label="Chris Marvel — Performance Strategist homepage">
            Chris<img src="/images/chris-marvel-logo.png" alt="Chris Marvel performance strategist logo" className="nav-logo-icon" width={28} height={28} /><span>Marvel</span>
          </a>
          <ul className={`nav-links ${menuOpen ? 'show' : ''}`} role="menubar">
            <li role="none"><a href="#about" role="menuitem" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>About</a></li>
            <li role="none"><a href="#standard" role="menuitem" onClick={(e) => { e.preventDefault(); scrollTo('standard') }}>The Standard</a></li>
            <li role="none"><a href="#keynotes" role="menuitem" onClick={(e) => { e.preventDefault(); scrollTo('keynotes') }}>Keynotes</a></li>
            <li role="none"><a href="#reel" role="menuitem" onClick={(e) => { e.preventDefault(); scrollTo('reel') }}>Reel</a></li>
            <li role="none"><a href="/book" role="menuitem">Books</a></li>
            <li role="none"><a href="/podcast" role="menuitem">Podcast</a></li>
            <li role="none"><a href="/captains-room" role="menuitem">Captain&rsquo;s Room</a></li>
            <li role="none"><a href="/communities" role="menuitem">Communities</a></li>
            <li role="none"><a href="#contact" className="nav-cta" role="menuitem" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Book Chris</a></li>
          </ul>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <span className="badge badge-gold">Performance Strategist &amp; Keynote Speaker</span>
            <h1>Increase Engagement.<br />Elevate Thinking.<br />Drive <span className="accent">Performance.</span></h1>
            <p className="hero-tagline">
              Chris Marvel partners with organizations, schools, and universities to solve disengagement, burnout, and inconsistent performance &mdash; by teaching people how to think, regulate, and execute under pressure.
            </p>
            <p className="hero-description">
              This is not motivation. This is a <strong>performance system</strong>. Using psychology, behavioral science,
              and real-world application, Chris helps institutions increase engagement, strengthen decision-making,
              and drive measurable outcomes &mdash; from Fortune 500 boardrooms to K&ndash;12 classrooms to university campuses.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-gold" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Book Chris to Speak</a>
              <a href="#reel" className="btn btn-outline-white" onClick={(e) => { e.preventDefault(); scrollTo('reel') }}>Watch the Speaker Reel</a>
            </div>
          </div>
          <div className="hero-image-container">
            <img
              src="/images/hero-headshot.jpg"
              alt="Chris Marvel seated, hands clasped, in a navy double-breasted suit over a blue striped shirt, against a grey studio backdrop"
              width={1040}
              height={1525}
              loading="eager"
            />
          </div>
        </div>
      </header>

      {/* ===== TRUSTED BY BAR ===== */}
      <section className="trusted-bar" aria-label="Organizations that trust Chris Marvel">
        <div className="container">
          <div className="trusted-bar-label">Trusted By Leading Organizations &amp; Institutions</div>
          <div className="trusted-logos">
            <span>Johnson &amp; Johnson</span>
            <span>Cleveland Metro Schools</span>
            <span>Clark County Schools</span>
            <span>Head Start</span>
            <span>NFL / NBA</span>
          </div>
        </div>
      </section>

      {/* ===== GO NERVOUS: NEW BOOK ===== */}
      <section className="gn-feature" id="go-nervous" aria-labelledby="gn-feature-h">
        <div className="container">
          <a href="/go-nervous" className="gn-feature-cover" aria-label="GO NERVOUS book page">
            <img src="/images/go-nervous-cover.jpg" alt="GO NERVOUS: The Lie We Believe About Being Ready, by Chris Marvel Davis" width={720} height={1080} />
          </a>
          <div className="gn-feature-content">
            <span className="gn-feature-badge">New Book &middot; Out January 18, 2027</span>
            <h2 id="gn-feature-h">Go Nervous</h2>
            <p className="gn-feature-sub">The Lie We Believe About Being Ready</p>
            <p>
              You&rsquo;ve done the work. You know what you want to say, and you know who you need to say it to. You&rsquo;re waiting on a
              morning when your stomach settles down, and that morning keeps not coming.
            </p>
            <div className="book-buttons">
              <a href="/go-nervous" className="btn gn-feature-btn">See the Book</a>
              <a href="/go-nervous#launch" className="btn gn-feature-btn-ghost">Tell Me When It&rsquo;s Out</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SPEAKER REEL ===== */}
      <section className="reel-section" id="reel" aria-labelledby="reel-h">
        <div className="container">
          <span className="badge badge-navy">See Chris Marvel In Action</span>
          <h2 id="reel-h">Watch the <span className="accent">Reel</span></h2>
          <p className="reel-subtitle">See Chris on stage with schools, companies and sports teams. This is what your audience gets.</p>
          <div className="reel-container reel-embed">
            <iframe
              src="https://www.youtube-nocookie.com/embed/9xYaJ-BwUaI?rel=0&modestbranding=1&playsinline=1"
              title="Chris Marvel Davis Speaker Reel 2027"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="reel-actions">
            <a href="#contact" className="btn btn-gold" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Book Chris to Speak</a>
            <a href="https://youtu.be/9xYaJ-BwUaI" target="_blank" rel="noopener noreferrer" className="reel-yt-link">Watch on YouTube</a>
          </div>
        </div>
      </section>

      {/* ===== CAPTAIN'S ROOM: ENROLLMENT ===== */}
      <section className="cr-feature" id="captains-room" aria-labelledby="cr-feature-h">
        <div className="container">
          <a href="/captains-room" className="cr-feature-mark" aria-label="Go to the Captain's Room page">
            <ChevronMark size={150} tone="dark" title="" />
          </a>
          <div className="cr-feature-content">
            <span className="cr-feature-badge">Now Enrolling &middot; Starts Monday, Jan 11</span>
            <h2 id="cr-feature-h">Captain&rsquo;s <span>Room</span></h2>
            <p className="cr-feature-sub">Become the teammate others follow</p>
            <p>
              An 8-week live leadership group on Zoom for athletes ages 10 to 18. Athletes practice resetting after mistakes,
              asking coaches for feedback, and stepping up when teammates need them. The first session is Monday, January 11.
            </p>
            <div className="book-buttons">
              <a href="/captains-room#price-title" className="btn cr-feature-btn">Pricing and Enrollment</a>
              <a href="/captains-room" className="btn cr-feature-btn-ghost">See Captain&rsquo;s Room</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PODCAST: COMING SOON ===== */}
      <section className="pod-feature" id="podcast" aria-labelledby="pod-feature-h">
        <div className="container">
          <div className="pod-feature-content">
            <span className="pod-feature-badge">New Podcast &middot; Coming Soon</span>
            <h2 id="pod-feature-h">Nobody felt ready. They went anyway.</h2>
            <p>
              Every guest on The Chris Marvel Davis Podcast answers the same question: what was the moment right before you did the
              thing you did not feel ready for?
            </p>
            <div className="book-buttons">
              <a href="/podcast" className="btn pod-feature-btn">See the Podcast</a>
              <a href="/podcast#sign-up" className="btn pod-feature-btn-ghost">Tell Me When It&rsquo;s Out</a>
            </div>
          </div>
          <a href="/podcast" className="pod-feature-art" aria-label="Go to the podcast page"><PodcastArt /></a>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="mission" id="about" aria-label="About performance strategist Chris Marvel">
        <div className="container">
          <div className="mission-content">
            <span className="badge badge-gold">About the Strategist</span>
            <h2>From the Inner City<br />To the <span className="accent">Main Stage</span></h2>
            <p>
              Chris Marvel was raised in <strong>Cleveland, Ohio</strong> &mdash; in an era defined by inner-city drugs,
              violence, and economic uncertainty. He grew up surrounded by obstacles that were designed to hold him back.
              But he didn&rsquo;t stay there.
            </p>
            <p>
              He rose past every barrier to become a <strong>college graduate</strong>, a <strong>published author</strong>,
              a <strong>business owner</strong>, a <strong>devoted family man</strong>, and a man of God &mdash; and now he pours his heart,
              love, and mind into people across the world. His mission is singular: to help people become
              <strong> resilient, gritty, transformational, and determined</strong> &mdash; people who push past
              their comfort zone in order to grow, achieve, and become great.
            </p>
            <p>
              Today, Chris is a <strong>performance strategist and keynote speaker</strong> who uses psychology, behavioral science,
              and real-world application to help organizations and institutions increase engagement, elevate thinking,
              and drive measurable performance outcomes. As founder of <strong>Pivot Training &amp; Development</strong> alongside
              co-founder Jazmine Davis, Chris has built a performance development company headquartered in Cleveland, Ohio
              and Atlanta, Georgia that is reshaping how organizations approach execution, engagement, and culture.
            </p>
            <div className="credentials-row">
              <span className="credential-tag">M.S. Psychology</span>
              <span className="credential-tag">Performance Strategist</span>
              <span className="credential-tag">Published Author</span>
              <span className="credential-tag">10+ Years Experience</span>
              <span className="credential-tag">NFL/NBA Coach</span>
            </div>
            <a href="#contact" className="btn btn-navy" onClick={(e) => { e.preventDefault(); scrollTo('contact') }} style={{ marginTop: '32px' }}>Get In Touch</a>
          </div>
          <div className="mission-image">
            <img src="/images/about-portrait.jpg" alt="Black-and-white portrait of Chris Marvel seated in an armchair, hands clasped, in an open-collared white shirt" loading="lazy" width={1200} height={1759} />
          </div>
        </div>
      </section>

      {/* ===== FULL-WIDTH STAGE PHOTO ===== */}
      <div className="stage-photo" role="img" aria-label="Chris Marvel speaking to a seated audience during a professional development session">
        <img src="/images/gallery-stage.jpg" alt="Chris Marvel speaking to educators seated at round tables during a professional development session" loading="lazy" />
      </div>

      {/* ===== THE STANDARD =====
           Replaced The Recharge Method(TM), retired 9 September at Chris's
           instruction. The section is not simply deleted: between About and
           Keynotes it was carrying the argument for WHY a talk changes
           anything, and that is the speaking buyer's actual fear -- booking
           somebody who is forgotten by Monday. The argument stays; the
           trademark goes, because a standard a buyer can hold you to is
           stronger than a framework they have to take on faith. */}
      <section className="keynotes" id="standard" aria-label="How Chris Marvel works, and the standard he holds himself to">
        <div className="container">
          <span className="badge badge-gold">The Standard</span>
          <h2>If nothing is different by Monday, <span className="accent">it didn&rsquo;t work</span></h2>
          <p className="keynotes-subtitle">
            Most organizations answer a strained team by buying something people can attend. A pizza party. A wellness week.
            A poster with a hotline on it. None of those are bad &mdash; what&rsquo;s bad is buying one instead of changing the
            thing that made it necessary, and calling that a response.
          </p>
          <div className="keynote-grid">
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#128172;</div>
              <h3>Name what&rsquo;s actually happening</h3>
              <p>
                Every booking starts with a conversation about what the room is carrying &mdash; staff, students, or school
                leaders. Not a topic picked off a shelf months earlier and delivered whatever walks in.
              </p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#129504;</div>
              <h3>Give them something to run on</h3>
              <p>
                Psychology and behavioral science, applied to the pressure people are under right now. The room doesn&rsquo;t
                just feel better for an hour &mdash; people leave with something they can <strong>use on Monday</strong>.
              </p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#128101;</div>
              <h3>Equip the person closest to them</h3>
              <p>
                A strategy is only ever delivered by the manager, the principal, the teacher in the room. Equipping that
                layer is the difference between a plan and a change.
              </p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#128202;</div>
              <h3>Show you, don&rsquo;t promise you</h3>
              <p>
                Chris doesn&rsquo;t leave when the applause stops. Where it fits, a short baseline before and after shows what
                actually moved. <strong>Everyone promises impact.</strong> He&rsquo;d rather show you.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== PHOTO GALLERY STRIP ===== */}
      <section className="photo-gallery" aria-label="Chris Marvel keynote speaker photo gallery">
        <div className="gallery-strip">
          <img src="/images/gallery-workshop.jpg" alt="Chris Marvel mid-sentence in a Pivot polo, tablet in hand, presenting beside a projected slide in a wood-panelled conference room" className="gallery-polo" loading="lazy" width={400} height={300} />
          <img src="/images/gallery-ballroom.jpg" alt="Chris Marvel with a microphone addressing educators seated at banquet tables in a hotel ballroom, a presentation slide on the screen behind him" className="gallery-ballroom" loading="lazy" width={400} height={300} />
          <img src="/images/gallery-education.jpg" alt="Chris Marvel with a microphone and one hand raised, standing beside a hotel podium and speaking to a seated audience" className="gallery-podium" loading="lazy" width={400} height={300} />
          <img src="/images/about-presenting.jpg" alt="Chris Marvel speaking with a microphone to a professional development group seated at long training-room desks" className="gallery-desks" loading="lazy" width={400} height={300} />
        </div>
      </section>

      {/* ===== KEYNOTES ===== */}
      <section className="keynotes" id="keynotes" aria-label="Keynote speaking topics and programs">
        <div className="container">
          <span className="badge badge-gold">Signature Keynotes &amp; Workshops</span>
          <h2>Keynote Talks That Drive <span className="accent">Results</span></h2>
          <p className="keynotes-subtitle">
            Every keynote is shaped to the room before he arrives, and customizable for corporate, K&ndash;12, university, and nonprofit audiences.
            Available as 60-minute keynotes, half-day workshops, full-day training, or multi-session programs.
          </p>
          <div className="keynote-grid">
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#9889;</div>
              <h3>Pressure Is a Privilege</h3>
              <p>
                Performance is revealed under pressure &mdash; not in comfort. This keynote teaches high performers
                how to reframe stress as fuel, build execution habits under pressure, and develop team-wide
                psychological performance systems. Ideal for <strong>corporate leadership teams</strong> and <strong>high-performance organizations</strong>.
              </p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#128065;</div>
              <h3>The Invisible Injury</h3>
              <p>
                The hidden barriers that silently erode performance, culture, and retention. This keynote helps organizations
                recognize the thinking patterns that drive disengagement &mdash; and install systems that shift individuals from
                reactive behavior to <strong>intentional execution</strong>. Perfect for <strong>school districts</strong>, <strong>HR teams</strong>, and <strong>universities</strong>.
              </p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#128161;</div>
              <h3>The What If Effect</h3>
              <p>
                Based on Chris Marvel&rsquo;s bestselling book &mdash; a framework for breaking through the mental barriers
                that keep people stuck. Transform fear-based thinking into possibility-driven strategy and unlock
                the next level of performance. A <strong>keynote for anyone ready to execute at a higher level</strong>.
              </p>
            </article>
            {/* The student talk. Named 9 September: the three keynotes above are
                written for the adults in the building, and nothing was built to be
                delivered TO a room of students. The title is the instruction. */}
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#9918;</div>
              <h3>Take the Bat Off Your Shoulders</h3>
              <p>
                <strong>For students.</strong> Chris was twelve, facing the best pitcher in the league, and had already
                decided not to swing &mdash; until a coach yelled five words from the dugout. Built on his own story of
                losses, mistakes and setbacks, this assembly leaves students understanding that where they are right now
                does not have to determine where they finish. <strong>Their circumstances are not their identity.</strong>
              </p>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon" aria-hidden="true">&#127941;</div>
              <h3>Next Play</h3>
              <p><strong>Youth athlete leadership for girls&rsquo; and boys&rsquo; teams.</strong> Student-athletes practice staying composed under pressure, speaking up for teammates, and responding to setbacks together.</p>
              <a className="btn btn-outline-white keynote-card-link" href="/youth-athlete-leadership">Explore Youth Athlete Leadership</a>
            </article>
            <article className="keynote-card fade-in">
              <div className="keynote-card-icon">&#128736;</div>
              <h3>Custom Programs &amp; Workshops</h3>
              <p>
                Multi-session <strong>performance development training</strong> designed for your organization&rsquo;s specific challenges.
                From <strong>corporate engagement initiatives</strong> to <strong>student success programs</strong> (TRIO, First-Year Experience)
                and <strong>K&ndash;12 professional development</strong> &mdash; tailored for measurable, lasting impact.
              </p>
            </article>
          </div>
          <a href="#contact" className="btn btn-gold" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Request a Keynote Topic</a>
        </div>
      </section>

      {/* ===== BOOKS GALLERY ===== */}
      <section className="books-gallery" id="book" aria-labelledby="books-gallery-h">
        <div className="container">
          <span className="badge badge-gold">Books by Chris Marvel Davis</span>
          <h2 id="books-gallery-h">The <span className="accent">Books</span></h2>
          <p className="books-gallery-intro">Every title has its own page. Pick one to read more or find where to buy it.</p>
          <div className="bg-grid">
            <a className="bg-card" href="/go-nervous">
              <div className="bg-art bg-art-black"><img src="/images/go-nervous-cover.jpg" alt="GO NERVOUS book cover" loading="lazy" width={720} height={1080} /></div>
              <div className="bg-info"><span className="bg-tag bg-tag-new">Out January 18, 2027</span><h3>GO NERVOUS</h3><p>The lie we believe about being ready.</p><span className="bg-link">View book &rarr;</span></div>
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
            <a href="#contact" className="btn btn-outline-white" style={{ color: 'var(--navy)', borderColor: 'var(--navy)' }} onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Bulk Orders for Events</a>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials" id="testimonials" aria-label="Client testimonials and results from Chris Marvel engagements">
        <div className="container">
          <span className="badge badge-gold">What Clients Say</span>
          <h2>Real <span className="accent">Results</span></h2>
          <div className="testimonial-grid">
            <article className="testimonial-card fade-in">
              <p className="testimonial-text">
                Chris doesn&rsquo;t just inspire &mdash; he installs systems. Our leadership team walked away with
                actionable strategies they started implementing the same week. Engagement scores improved within the quarter.
              </p>
              <div className="testimonial-author">Johnson &amp; Johnson</div>
              <div className="testimonial-title">Corporate Performance Engagement</div>
            </article>
            <article className="testimonial-card fade-in">
              <p className="testimonial-text">
                The way Chris reframed performance for our educators was a game-changer. Our teachers finally had a system
                for managing pressure. Absenteeism dropped and classroom engagement went up within one semester.
              </p>
              <div className="testimonial-author">Cleveland Metropolitan School District</div>
              <div className="testimonial-title">K&ndash;12 Performance Partner</div>
            </article>
            <article className="testimonial-card fade-in">
              <p className="testimonial-text">
                Working with Chris changed how I approach the mental side of competition. He doesn&rsquo;t just talk
                about thinking differently &mdash; he gives you a system that actually works under pressure.
              </p>
              <div className="testimonial-author">Professional Athlete Client</div>
              <div className="testimonial-title">NFL / NBA Performance Coaching</div>
            </article>
            <article className="testimonial-card fade-in">
              <p className="testimonial-text">
                We brought Chris in for our annual staff development day and the feedback was overwhelming.
                Staff rated his session the highest of any professional development we&rsquo;ve offered in five years.
              </p>
              <div className="testimonial-author">Clark County School District</div>
              <div className="testimonial-title">Education Performance Partner</div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner" aria-label="Book performance strategist Chris Marvel for your event">
        <div className="bg-img">
          <img src="/images/gallery-ballroom.jpg" alt="Chris Marvel presenting to a full room of educators seated at banquet tables in a hotel ballroom" loading="lazy" />
        </div>
        <div className="container">
          <div className="cta-banner-sub">Ready to Elevate Performance?</div>
          <h2>Stop Losing Performance<br />To Disengagement &amp; <span className="accent">Burnout</span></h2>
          <p>Whether it&rsquo;s a corporate keynote, K&ndash;12 training, university program, or multi-session engagement &mdash; Chris Marvel delivers measurable results that last.</p>
          <a href="#contact" className="btn btn-gold" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Book Chris Marvel Now</a>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="faq-section" id="faq" aria-label="Frequently asked questions about booking Chris Marvel">
        <div className="container">
          <span className="badge badge-gold">FAQ</span>
          <h2>Frequently Asked <span className="accent">Questions</span></h2>
          <div className="faq-grid">
            <details className="faq-item" open>
              <summary>What does Chris Marvel speak about?</summary>
              <p>Chris is a performance strategist who helps organizations, schools, and universities increase engagement, elevate thinking, and drive measurable performance outcomes. His signature keynotes include &ldquo;Pressure Is a Privilege,&rdquo; &ldquo;The Invisible Injury,&rdquo; and &ldquo;The What If Effect&rdquo; &mdash; plus the student talk &ldquo;Take the Bat Off Your Shoulders.&rdquo; Topics are fully customizable for corporate, education, university, and nonprofit audiences.</p>
            </details>
            <details className="faq-item">
              <summary>How much does it cost to book Chris Marvel?</summary>
              <p>Speaking engagements start at $7,500 for corporate keynotes. K&ndash;12, university, and nonprofit rates are available upon request. Pricing varies based on event type, duration, travel requirements, and customization. Contact booking@chrismarvelspeaks.com for a custom quote.</p>
            </details>
            <details className="faq-item">
              <summary>What types of events does Chris speak at?</summary>
              <p>Chris speaks at corporate conferences, leadership summits, professional development days, K&ndash;12 school district training, university student success programs (TRIO, First-Year Experience), HBCU events, nonprofit galas, team retreats, and industry conventions. He offers 60-minute keynotes, half-day workshops, full-day training, and multi-session programs.</p>
            </details>
            <details className="faq-item">
              <summary>What makes this different from a motivational speaker?</summary>
              <p>A motivational talk is measured by how the room felt on the day. Chris works to a harder standard: if nothing is different by Monday, it didn&rsquo;t work. Every booking starts with what the room is actually carrying rather than a topic chosen in advance, the content is grounded in psychology and behavioral science rather than anecdote, and where it fits, a short baseline before and after shows what moved. Everyone promises impact &mdash; he&rsquo;d rather show you.</p>
            </details>
            <details className="faq-item">
              <summary>What makes Chris Marvel different from other speakers?</summary>
              <p>Most speakers inspire temporarily and focus on awareness. Chris installs systems, changes behavior, and drives performance outcomes. He uses psychology, behavioral science, and real-world application to deliver a performance system that transforms how people think, behave, and execute &mdash; across corporate teams, classrooms, and campuses.</p>
            </details>
            <details className="faq-item">
              <summary>What organizations has Chris worked with?</summary>
              <p>Chris has delivered keynotes and training for Johnson &amp; Johnson, Cleveland Metropolitan School District, Clark County Schools, Head Start, and has coached professional athletes from the NFL and NBA including Lamar Odom, Terrell Owens, and Ted Ginn Jr. He works across corporate, K&ndash;12, university, and nonprofit sectors.</p>
            </details>
            <details className="faq-item">
              <summary>How do I book Chris for my event?</summary>
              <p>Fill out the booking inquiry form below or email booking@chrismarvelspeaks.com. Please include your event date, audience size, and goals. Early booking is recommended as Chris&rsquo;s calendar fills quickly.</p>
            </details>
            <details className="faq-item">
              <summary>Can Chris customize his keynote for our industry?</summary>
              <p>Absolutely. Every keynote and workshop is tailored to your organization&rsquo;s specific challenges, culture, and performance goals. Chris works directly with event planners to ensure maximum relevance and impact &mdash; whether corporate, K&ndash;12, university, healthcare, nonprofit, or government.</p>
            </details>
          </div>
        </div>
      </section>

      {/* ===== CONTACT / BOOKING ===== */}
      <section className="contact" id="contact" aria-label="Book performance strategist Chris Marvel — contact and inquiry form">
        <div className="container">
          <div className="contact-info">
            <span className="badge badge-gold">Book Chris Marvel</span>
            <h2>Let&rsquo;s Drive <span className="accent">Performance</span></h2>
            <p className="contact-description">
              Whether your organization is losing performance to <strong>disengagement and burnout</strong>,
              your school district needs to <strong>increase engagement and accountability</strong>,
              or your university wants to <strong>improve student retention and persistence</strong> &mdash;
              Chris Marvel delivers a performance system that gets measurable results.
            </p>
            <ul className="contact-details">
              <li>
                <div>
                  <span className="label">Booking Inquiries</span>
                  <a href="mailto:booking@chrismarvelspeaks.com">booking@chrismarvelspeaks.com</a>
                </div>
              </li>
              <li>
                <div>
                  <span className="label">Headquarters</span>
                  Cleveland, OH &bull; Atlanta, GA
                </div>
              </li>
              <li>
                <div>
                  <span className="label">Investment Range</span>
                  Starting at $7,500 | Education &amp; nonprofit rates available
                </div>
              </li>
            </ul>
          </div>
          <div className="contact-form">
            {formSubmitted ? (
              <div className="form-success">
                <h3>Thank You!</h3>
                <p>Your booking inquiry has been submitted. Jazmine will be in touch within 24&ndash;48 hours to discuss your event.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-label="Speaker booking inquiry form">
                <input type="hidden" name="access_key" value="2ed4e63f-0743-4e95-8ee7-c115f3661ad8" />
                <input type="hidden" name="subject" value="New Booking Inquiry — ChrisMarvelSpeaks.com" />
                <input type="hidden" name="from_name" value="ChrisMarvelSpeaks.com" />
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" id="name" name="name" placeholder="Full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="organization">Organization</label>
                    <input type="text" id="organization" name="organization" placeholder="Company, school, district, or university" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="you@organization.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" placeholder="(555) 555-5555" />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="event_type">Event Type</label>
                  <select id="event_type" name="event_type" value={eventType} onChange={(e) => setEventType(e.target.value)}>
                    <option value="">Select an option</option>
                    <option>Corporate Keynote</option>
                    <option>Half-Day Workshop</option>
                    <option>Full-Day Training</option>
                    <option>Multi-Session Program</option>
                    <option>Youth Athlete Leadership</option>
                    <option>Conference Speaker</option>
                    <option>K–12 School District</option>
                    <option>University / Student Success</option>
                    <option>Nonprofit Event</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Tell Us About Your Event</label>
                  <textarea id="message" name="message" placeholder="Event date, audience size, performance goals, specific challenges you're facing..."></textarea>
                </div>
                <button type="submit" className="btn btn-gold" disabled={formSubmitting}>
                  {formSubmitting ? 'Submitting...' : 'Submit Booking Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer aria-label="Chris Marvel performance strategist site footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-brand-name">Chris <span>Marvel</span></div>
              <p className="footer-brand-tagline">
                Performance strategist and keynote speaker helping organizations, schools, and universities
                increase engagement, elevate thinking, and drive measurable outcomes.
              </p>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/chrismarvel" target="_blank" rel="noopener noreferrer" aria-label="Chris Marvel on LinkedIn">in</a>
                <a href="https://www.instagram.com/chrismarvel/" target="_blank" rel="noopener noreferrer" aria-label="Chris Marvel on Instagram">ig</a>
                <a href="https://youtu.be/9xYaJ-BwUaI" target="_blank" rel="noopener noreferrer" aria-label="Chris Marvel on YouTube">yt</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Navigate</h4>
              <ul>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>About Chris</a></li>
                <li><a href="#standard" onClick={(e) => { e.preventDefault(); scrollTo('standard') }}>The Standard</a></li>
                <li><a href="#keynotes" onClick={(e) => { e.preventDefault(); scrollTo('keynotes') }}>Keynote Topics</a></li>
                <li><a href="#book" onClick={(e) => { e.preventDefault(); scrollTo('book') }}>Books</a></li>
                <li><a href="/go-nervous">Go Nervous</a></li>
                <li><a href="/podcast">Podcast</a></li>
                <li><a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo('faq') }}>FAQ</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Who We Serve</h4>
              <ul>
                <li><a href="#keynotes" onClick={(e) => { e.preventDefault(); scrollTo('keynotes') }}>Corporate &amp; Leadership</a></li>
                <li><a href="#keynotes" onClick={(e) => { e.preventDefault(); scrollTo('keynotes') }}>K&ndash;12 Schools &amp; Districts</a></li>
                <li><a href="#keynotes" onClick={(e) => { e.preventDefault(); scrollTo('keynotes') }}>Universities &amp; Student Success</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Book Chris to Speak</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">&#9993;</span>
                <a href="mailto:booking@chrismarvelspeaks.com">booking@chrismarvelspeaks.com</a>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">&#9679;</span>
                <span>Cleveland, OH &bull; Atlanta, GA</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; 2026 Chris Marvel | Pivot Training &amp; Development. All rights reserved. | <strong>Performance Strategist</strong> &bull; <strong>Keynote Speaker</strong> &bull; <strong>Author</strong>
          </div>
        </div>
      </footer>
    </>
  )
}
