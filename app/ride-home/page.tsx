import type { Metadata } from 'next'
import '../globals.css'
import styles from '../captains-room/captains-room.module.css'
import RoomLogo from '../captains-room/RoomLogo'
import own from './ride-home.module.css'
import SignUpForm from './SignUpForm'
import { RIDE_HOME, rideHomeOpen } from './session'

// Rebuilt at most once a minute, so sign-up closes by itself when the webinar ends.
export const revalidate = 60

const title = 'The Ride Home | Free webinar for sports parents'
const description = `Practice what to say to your kid in the car after a game. Free on Zoom, ${RIDE_HOME.day} at ${RIDE_HOME.time}, with Chris Marvel Davis.`

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/ride-home' },
  openGraph: {
    title,
    description,
    url: '/ride-home',
    type: 'website',
    siteName: 'Chris Marvel Speaks',
    images: [{ url: '/images/og-card.jpg' }],
  },
  twitter: { card: 'summary_large_image', title, description, creator: '@chrismarvel' },
}

export default function RideHomePage() {
  const open = rideHomeOpen()
  return (
    <div className={styles.page}>
      <nav className={styles.nav} aria-label="Main navigation">
        <div className="container">
          <a href="/captains-room" aria-label="Captain’s Room" style={{ minWidth: 0 }}>
            <RoomLogo width={170} />
          </a>
        </div>
      </nav>
      <main>
        <section className={own.hero}>
          <div className={`container ${own.grid}`}>
            <div>
              <span className={own.free}>Free webinar for parents</span>
              <h1>What to say to your kid in the car after a game</h1>
              {open && (
                <p className={own.when}>
                  {RIDE_HOME.day}, {RIDE_HOME.time}. 45 minutes on Zoom.
                </p>
              )}
              <p>
                Your kid already knows about the mistake. When we bring it up before the car door closes, they have to
                go through it all over again. We&rsquo;re going to practice three questions you can ask in place of that talk:
              </p>
              <ol className={own.questions}>
                <li>What do you think happened?</li>
                <li>Where do you think you could be better?</li>
                <li>Who did you help on your team today?</li>
              </ol>
            </div>
            {open ? (
              <SignUpForm />
            ) : (
              <div className={styles.formDone}>
                <h3>This webinar is over.</h3>
                <p>
                  You can still use the three questions after your kid&rsquo;s next game. To see the leadership group Chris
                  runs for athletes ages 10 to 18, go to <a href="/captains-room"><u>Captain&rsquo;s Room</u></a>.
                </p>
              </div>
            )}
          </div>
        </section>
        <section className={own.about}>
          <div className={`container ${own.aboutRow}`}>
            <img src="/images/about-portrait.jpg" alt="Chris Marvel Davis" width={1200} height={1759} loading="lazy" />
            <div>
              <h2 className={own.aboutTitle}>Led by Chris Marvel Davis</h2>
              <p>
                Chris has three sons, and two of them play basketball. He was personal development coach to Terrell Owens
                and life coach to Lamar Odom.
              </p>
              <p>
                Near the end, he&rsquo;ll tell you about <a href="/captains-room">Captain&rsquo;s Room</a>, his paid
                leadership group for athletes ages 10 to 18. You don&rsquo;t have to buy anything to come.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
