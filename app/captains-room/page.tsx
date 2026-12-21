import type { Metadata } from 'next'
import '../globals.css'
import styles from './captains-room.module.css'
import RoomLogo from './RoomLogo'
import RegisterForm from './RegisterForm'
import FoundingSpot from './FoundingSpot'

const title = "Captain's Room | Youth Athlete Leadership Group"
const description =
  "An 8-week live leadership group for athletes ages 10 to 18, led by Chris Marvel Davis. Free parent webinar, Stop Being Your Kid's Motivation, Monday, December 21 at 7:00 PM ET."
const shareImage = '/images/captains-room-share.jpg'


export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/captains-room' },
  openGraph: {
    title,
    description,
    url: '/captains-room',
    type: 'website',
    siteName: 'Chris Marvel Speaks',
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: "Captain's Room: leadership for young athletes, ages 10 to 18",
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
    creator: '@chrismarvel',
  },
}

const facts = [
  { value: '10 to 18', label: 'Ages, boys and girls, any sport' },
  { value: '8 weeks', label: 'Live on Zoom, Monday nights' },
  { value: '2 groups', label: 'Ages 10 to 13 and 14 to 18, up to 12 each' },
  { value: 'Jan 11', label: 'First session' },
]

const fitFor = [
  'They play great in practice and tighten up in games.',
  'They stay quiet when the team needs somebody to speak.',
  "They just got named captain and don't know what that job really is yet.",
  'They shut down or argue when a coach corrects them.',
  "They have the talent and you can see they're ready for more responsibility.",
]

const weeks = [
  { n: 1, title: 'What a leader looks like on your team', detail: 'The first pressure check, and the moment each athlete tends to freeze or check out.' },
  { n: 2, title: 'The reset after a mistake', detail: 'A three-step reset: one long breath out, a cue word, and the very next action.' },
  { n: 3, title: 'Talking to your coach', detail: 'Asking for feedback and asking about your role without freezing up or sounding like a complaint.' },
  { n: 4, title: 'Leading without the title', detail: "The standard you keep when the coach isn't watching." },
  { n: 5, title: 'Reading the room', detail: "Noticing a teammate who's down and what to say. Includes a one-on-one call with Chris." },
  { n: 6, title: 'Hard conversations with teammates', detail: 'Calling a teammate in on effort or attitude without tearing them down.' },
  { n: 7, title: 'Pressure in the big game', detail: 'A game-day routine for the night before, the ride there and the big moment, on one index card.' },
  { n: 8, title: 'Your captain plan', detail: 'A two-minute plan for next season, presented with parents on the call.' },
]

const practice = [
  { week: 'Week 2', title: 'Reset after a mistake', detail: 'One long breath out, a cue word, and the very next action.' },
  { week: 'Week 3', title: 'Ask the coach for feedback', detail: 'Ask about feedback and their role without freezing up or sounding like a complaint.' },
  { week: 'Weeks 5 and 6', title: 'Step up when teammates need it', detail: "Notice a teammate who's down, and call a teammate in on effort without tearing them down." },
]

const included = [
  '12 athletes per group',
  'A 20-minute call with Chris, your athlete and you at the midpoint',
  'A personal captain plan your athlete presents in week 8',
]

const howItWorks = [
  '8 live sessions on Zoom, Mondays from 7:00 to 8:00 PM ET, January 11 through March 1.',
  'Two groups, each open to girls and boys: ages 10 to 13 and ages 14 to 18. Up to 12 athletes in each group.',
  'A leadership assignment every week that your athlete does with their own team.',
  'A 20-minute one-on-one call at the midpoint with Chris, your athlete and you.',
  'Two parent-only sessions on Zoom: a kickoff on Sunday, January 10 and a closing on Sunday, March 7, both from 7:00 to 7:45 PM ET.',
  "A recap email every Tuesday with what was taught, the week's assignment, and one question to ask at dinner.",
  'A pressure check in week 1 and week 8, so you can see the change your athlete reports.',
]

const faqs = [
  { q: 'Does the sport matter?', a: "No. Every exercise uses your athlete's own sport and their own team." },
  { q: 'Are sessions recorded?', a: "No. Athletes talk more honestly when they know they aren't being recorded. If your athlete misses a session, the Tuesday recap has the lesson and the assignment." },
  { q: 'Do parents sit in?', a: 'Parents join the kickoff, the midpoint call, the last 15 minutes of week 8 and the closing session. The rest of the time belongs to the athletes.' },
  { q: 'Is this therapy or counseling?', a: 'No. It is leadership and performance coaching.' },
  { q: 'What does my athlete need?', a: 'Zoom on a laptop or tablet, a quiet room and the camera on.' },
  { q: 'Can we join after the first session?', a: 'No. Enrollment closes after the first session on January 11. Families who sign up after that are placed in the next group.' },
  { q: 'What happens after I enroll?', a: "You'll get a welcome email with the consent form, the Zoom link and the kickoff details within one business day." },
]

export default function CaptainsRoomPage() {
  // Only allow a live, Stripe-hosted founding payment link. Keep the question form available independently.
  const foundingUrl = process.env.CAPTAINS_ROOM_FOUNDING_PAYMENT_LINK?.trim() ?? ''
  const checkoutReady = /^https:\/\/buy\.stripe\.com\/(?!test_)[a-zA-Z0-9]+$/.test(foundingUrl)
  return (
    <div className={styles.page}>
      <nav className={styles.nav} aria-label="Main navigation">
        <div className="container">
          <a href="/" aria-label="Chris Marvel homepage" style={{ minWidth: 0 }}>
            <RoomLogo width={180} />
          </a>
          <a className={styles.navCta} href="#register">Free webinar</a>
        </div>
      </nav>

      <main>
        <header className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.wordmark}><RoomLogo width={344} /></div>
            <div className={styles.heroGrid}>
              <div>
                <h1>Become the teammate <span>others follow</span></h1>
                <p className={styles.heroText}>
                  In eight live weeks on Zoom, athletes ages 10 to 18 practice resetting after mistakes, asking
                  coaches for feedback, and stepping up when teammates need them. Starts Monday, January 11.
                </p>
                <p className={styles.heroCredit}>
                  Led by Chris Marvel Davis, personal development coach to Terrell Owens and life coach to Lamar Odom.
                </p>
            <div className={styles.heroActions}>
              <a className={`btn ${styles.btnMain}`} href="#register">Save a seat at the parent webinar</a>
              <a className={`btn ${styles.btnGhost}`} href="#weeks">See the 8 weeks</a>
              <a className={`btn ${styles.btnGhost}`} href="#price-title">Pricing and enrollment</a>
            </div>
              </div>
              <aside className={styles.practiceCard} aria-labelledby="practice-title">
                <p id="practice-title" className={styles.practiceTitle}>What your athlete will practice</p>
                <ol>
                  {practice.map((p) => (
                    <li key={p.title}>
                      <span>{p.week}</span>
                      <strong>{p.title}</strong>
                      <em>{p.detail}</em>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
            <ul className={styles.facts}>
              {facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <section className={styles.webinar} id="register" aria-labelledby="webinar-title">
          <div className={`container ${styles.webinarGrid}`}>
            <div>
              <p className={styles.eyebrow}>Free parent webinar</p>
              <h2 id="webinar-title">Stop Being Your Kid&rsquo;s Motivation</h2>
              <p className={styles.rideHome}>
                For the parent whose kid has the talent and waits to be told. Learn how a young athlete leads
                themselves first, then their team.
              </p>
              <p className={styles.when}>Monday, December 21 at 7:00 PM ET. 45 minutes on Zoom.</p>
              <p>
                Chris will share what he learned about pressure from working with pro athletes. You&rsquo;ll leave
                with three questions for the ride home and one thing to try this week: stop reminding them to
                practice, and ask them to pick one thing they&rsquo;ll do on their own before the next game. At the
                end he&rsquo;ll walk through Captain&rsquo;s Room for families who want the full eight weeks.
              </p>
            </div>
            <RegisterForm />
          </div>
        </section>

        <section className={`${styles.section} ${styles.cream}`} aria-labelledby="problem-title">
          <div className={`container ${styles.narrow}`}>
            <h2 id="problem-title">
              Your athlete misses a shot, gets corrected by the coach, and goes quiet.
            </h2>
            <p className={styles.problemQ}>How do you help them get ready for the next play?</p>
            <p>
              We pay for trainers, camps, travel teams, shoes and gas. Almost none of it goes to what happens in our
              kids&rsquo; heads when the game is close, the coach is yelling, or a teammate quits on the play.
            </p>
            <p>
              Talent gets your athlete on the team. How they handle pressure and how they treat the people around
              them decides what they do once they get there. High school and college coaches expect young athletes
              to lead, take hard coaching and stay steady in big moments, and very few kids are ever taught how.
              They&rsquo;re told to &ldquo;be a leader&rdquo; and &ldquo;have a short memory&rdquo; and left to figure out the rest.
            </p>
            <p className={styles.stance}>
              We believe leadership and pressure are skills, and skills can be trained. Captain&rsquo;s Room trains them.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="fit-title">
          <div className={`container ${styles.twoCol}`}>
            <div>
              <h2 id="fit-title">Who it&rsquo;s for</h2>
              <p>Athletes ages 10 to 18, boys and girls, in any sport, who fit one of these:</p>
              <ul className={styles.checkList}>
                {fitFor.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
            <aside className={styles.notFit}>
              <h3>When it isn&rsquo;t the right fit</h3>
              <p>
                If your athlete needs help with anxiety, depression or anything beyond normal sports pressure, a
                licensed professional is the right call. Captain&rsquo;s Room is coaching.
              </p>
              <p>
                It also isn&rsquo;t for parents looking for a promise of playing time, rankings or scholarships.
                Nobody honest can promise those.
              </p>
            </aside>
          </div>
        </section>

        <section className={`${styles.section} ${styles.weeksSection}`} id="weeks" aria-labelledby="weeks-title">
          <div className="container">
            <h2 id="weeks-title">The 8 weeks</h2>
            <p className={styles.sectionIntro}>
              Every session runs 60 minutes in the same order: check in on last week&rsquo;s assignment, learn one
              skill built around a real story, practice it in pairs or role play, and take home a new assignment.
            </p>
            <ol className={styles.weeks}>
              {weeks.map((w) => (
                <li key={w.n}>
                  <span className={styles.weekNum}>Week {w.n}</span>
                  <h3>{w.title}</h3>
                  <p>{w.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.cardSection}`} aria-labelledby="card-title">
          <div className={`container ${styles.cardGrid}`}>
            <div>
              <p className={styles.eyebrowDark}>What they take home</p>
              <h2 id="card-title">A game-day plan that fits on one index card</h2>
              <p>
                In week 7 every athlete builds a routine for the night before, the ride to the game and the big moment,
                written on one index card they can keep in their bag. In week 2 they learn the reset that goes on the
                bottom line.
              </p>
              <p>
                The card on the right is a sample filled in for a basketball player. Your athlete writes their own, for
                their own sport and their own role on the team.
              </p>
            </div>
            <figure className={styles.indexCard} aria-label="Sample game-day card">
              <figcaption>Sample game-day card</figcaption>
              <dl>
                <dt>Night before</dt>
                <dd>Bag packed by 9. Lights out by 10:30.</dd>
                <dt>Ride there</dt>
                <dd>One playlist. Say my one job out loud: talk on defense.</dd>
                <dt>Big moment</dt>
                <dd>Long breath out. Cue word: &ldquo;next.&rdquo; Do the very next thing.</dd>
              </dl>
            </figure>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="how-title">
          <div className={`container ${styles.narrow}`}>
            <h2 id="how-title">How it works</h2>
            <ul className={styles.checkList}>
              {howItWorks.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>
        </section>

        <section className={`${styles.section} ${styles.coachSection}`} aria-labelledby="coach-title">
          <div className={`container ${styles.coach}`}>
            <img
              src="/images/about-portrait.jpg"
              alt="Chris Marvel Davis"
              width={1200}
              height={1759}
              className={styles.coachPhoto}
              loading="lazy"
            />
            <div>
              <p className={styles.eyebrowDark}>Who leads it</p>
              <h2 id="coach-title">Chris Marvel Davis</h2>
              <p>
                Chris has spent more than ten years training people to perform when it counts. He was personal
                development coach to NFL Hall of Famer Terrell Owens and life coach to NBA champion Lamar Odom. With
                his wife and business partner Jazmine, he has led more than 40 events on stage for schools, companies
                and Head Start programs. Chris has delivered keynotes and training for Cleveland Metropolitan School District and Clark County Schools.
              </p>
              <p>
                He is the author of <em>The What If Effect</em>, and his new book on performance,{' '}
                <a href="/pinklemon"><em>The Pink Lemon</em></a>, comes out December 30, 2026. He is also a father of
                three sons, including a youth basketball player.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.price} aria-labelledby="price-title">
          <div className="container">
            <h2 id="price-title">Program pricing and enrollment</h2>
            <div className={styles.priceGrid}>
              <div className={styles.priceMain}>
                <span className={styles.priceTag}>Founding families</span>
                <strong>$797</strong>
                <p>For the first 10 families who enroll by December 31.</p>
                {checkoutReady && (
                  <div style={{ marginTop: 20, marginBottom: 20 }}>
                    <a className={`btn ${styles.btnMain}`} href={foundingUrl}
                      style={{ display: 'block', textAlign: 'center', whiteSpace: 'normal', paddingInline: 12 }}>
                      Enroll for $797
                    </a>
                    <p style={{ marginTop: 10, fontSize: '0.93rem' }}>One payment through Stripe. Use a parent or guardian’s email for enrollment.</p>
                  </div>
                )}
                <p className={styles.priceAfter}>
                  After the founding spots fill: $997, or 2 payments of $525 ($1,050 total).
                </p>
                <p className={styles.priceAfter}>
                  Payment is due January 10, the day before the first session. On the 2-payment plan, the second
                  payment is due February 1. Enrollment closes after the first session; families who sign up later
                  join the next group.
                </p>
              </div>
              <div className={styles.priceIncluded}>
                <p className={styles.priceTag}>What the price covers</p>
                <ul className={styles.checkList}>
                  {included.map((line) => <li key={line}>{line}</li>)}
                </ul>
                <p className={styles.priceSmall}>Plus 8 live sessions, two parent sessions and a recap email every Tuesday.</p>
                <p className={styles.priceSmall}>
                  <strong className={styles.promise}>Our promise:</strong> if you&rsquo;re not satisfied after the first
                  session, tell us before the second session and we&rsquo;ll refund 75% of what you paid.
                  If we ever have to cancel a session, we&rsquo;ll reschedule it and email you the new date.
                </p>
              </div>
            </div>
            <FoundingSpot />
            <p className={styles.priceSmall}>Asking about a spot is free. Chris will follow up by email. This form does not take payment or reserve a place.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.cream}`} aria-labelledby="faq-title">
          <div className={`container ${styles.narrow}`}>
            <h2 id="faq-title">Questions parents ask</h2>
            <div className={styles.faqs}>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing}>
          <div className="container">
            <div className={styles.closingCrest}><RoomLogo width={290} /></div>
            <h2>Start with the free parent webinar</h2>
            <p>Monday, December 21 at 7:00 PM ET. 45 minutes on Zoom.</p>
            <a className={`btn ${styles.btnVolt}`} href="#register">Save my seat</a>
            <p className={styles.disclaimer}>
              Captain&rsquo;s Room is leadership and performance coaching. It is not therapy or clinical treatment and
              does not promise playing time, rankings or scholarships.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
