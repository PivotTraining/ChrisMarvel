import type { Metadata } from 'next'
import '../globals.css'
import styles from './leadership.module.css'

const title = 'Next Play | Youth Athlete Leadership'
const description = 'Chris Marvel helps girls and boys in high school sports lead themselves, support teammates, and respond to pressure. Book a team workshop or a multi-session leadership program.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/youth-athlete-leadership' },
  openGraph: {
    title,
    description,
    url: '/youth-athlete-leadership',
    type: 'website',
  },
}

const skills = [
  {
    title: 'Lead yourself under pressure',
    practice: 'Build a ten-second reset and set personal standards for how you prepare, compete, and respond after a mistake.',
  },
  {
    title: 'Have the hard conversation',
    practice: 'Practice asking a coach for feedback, addressing conflict, and holding a teammate accountable with respect.',
  },
  {
    title: 'Steady the team in big moments',
    practice: 'Rehearse what to say in a huddle and how to show composure when the score, the crowd, or a mistake ratchets up the pressure.',
  },
  {
    title: 'Lead through setbacks',
    practice: 'Use a comeback plan to regroup after a tough loss, losing a starting spot, or getting cut. Practice checking in when a teammate is sidelined.',
  },
  {
    title: 'Carry your standards beyond sports',
    practice: 'Write a leadership plan for the season that applies at practice, in the classroom, in the community, and online.',
  },
]

const bookingUrl = '/?event=youth-athlete-leadership#contact'

export default function YouthAthleteLeadershipPage() {
  return (
    <div className={styles.page}>
      <nav className={styles.nav} aria-label="Main navigation">
        <div className="container">
          <a className="nav-logo" href="/" aria-label="Chris Marvel homepage">
            Chris<img src="/images/chris-marvel-logo.png" alt="" className="nav-logo-icon" width={28} height={28} /><span>Marvel</span>
          </a>
          <a className={styles.navLink} href="/#keynotes">Keynotes &amp; Workshops</a>
        </div>
      </nav>

      <main>
        <header className={styles.hero}>
          <div className="container">
            <p className={styles.eyebrow}>Youth athlete leadership with Chris Marvel</p>
            <h1>Next Play</h1>
            <p className={styles.lead}>Help your athletes lead when the game gets hard.</p>
            <p className={styles.intro}>
              Next Play helps girls and boys in high school sports build confidence, communicate with teammates,
              and lead through mistakes and setbacks. It&rsquo;s built for captains, emerging leaders, and full teams across sports.
            </p>
            <a className="btn btn-gold" href={bookingUrl}>Request a Team Booking</a>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="leadership-skills">
          <div className="container">
            <h2 id="leadership-skills">What athletes practice</h2>
            <ul className={styles.skills}>
              {skills.map(({ title, practice }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{practice}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="team-formats">
          <div className="container">
            <h2 id="team-formats">Bring Next Play to your team</h2>
            <p>For athletic directors, coaches, schools, club and travel teams, and youth sports organizations.</p>
            <div className={styles.formats}>
              <div>
                <h3>Team workshop</h3>
                <p>In one interactive session, athletes rehearse a pressure reset and work through a leadership scenario drawn from their sport.</p>
              </div>
              <div>
                <h3>Multi-session leadership program</h3>
                <p>Captains, emerging leaders, or a full roster practice all five skills over multiple sessions and build a written plan for the season.</p>
              </div>
            </div>
            <p>
              Chris draws on his graduate training in psychology and his experience coaching professional athletes on personal development.
              The setback work includes an exercise from <a href="/pinklemon"><em>The Pink Lemon</em></a> that helps athletes reflect on what happened
              and choose a next step.
            </p>
            <p className={styles.note}>Next Play is an educational leadership and mental performance program. It does not provide therapy or clinical treatment.</p>
            <a className="btn btn-navy" href={bookingUrl}>Request a Team Booking</a>
          </div>
        </section>
      </main>
    </div>
  )
}
