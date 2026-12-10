import type { Metadata } from 'next'
import '../globals.css'
import BuyerPage from '../_components/BuyerPage'

export const metadata: Metadata = {
  title: 'Sports & Athlete Development Speaker | Competitive Performance',
  description:
    'Chris Marvel Davis has coached NFL and NBA athletes one on one, including serving as personal development coach to Terrell Owens and life coach to Lamar Odom. Keynotes and programs for teams, athletic departments and athlete development.',
  alternates: { canonical: '/sports' },
  openGraph: { url: 'https://chrismarvelspeaks.com/sports', title: 'Chris Marvel Davis | Sports & Athlete Development' },
}

export default function SportsPage() {
  return (
    <BuyerPage
      slug="sports"
      kicker="Sports & Athletics"
      title={<>The Mental Side of <span className="accent">Competing</span></>}
      tagline="Athlete development and competitive performance."
      description={
        <p>
          Chris has coached professional athletes one on one. He served as personal development coach to Terrell Owens and as life coach to Lamar Odom,
          and he brings the same work on pressure, setbacks and composure to teams, athletic departments and young athletes.
        </p>
      }
      image={{ src: '/images/about-portrait.jpg', alt: 'Black-and-white portrait of Chris Marvel Davis seated in an armchair, hands clasped', width: 1200, height: 1759, focus: 'center 20%' }}
      needsHeading={<>From the Pros to the <span className="accent">Next Generation</span></>}
      needsLead={<p>Competitive performance depends on what an athlete does with pressure, a bad game and the next play. That is the work Chris does with teams and individuals.</p>}
      needs={[
        <><strong>Professional and college teams:</strong> talks and sessions on pressure, composure and setbacks.</>,
        <><strong>Athletic departments:</strong> athlete development programming across a season.</>,
        <><strong>Youth athlete leadership:</strong> Next Play, for girls&rsquo; and boys&rsquo; teams.</>,
        <><strong>Captains and team leaders:</strong> speaking up, leading peers and setting the tone.</>,
        <><strong>Coaches:</strong> how to talk with athletes after a loss.</>,
        <><strong>Sports organizations and events:</strong> keynotes for banquets, camps and conferences.</>,
      ]}
      keynoteIds={['pressure', 'pinkLemon', 'nextPlay', 'bat', 'pivot']}
      keynoteLead="Talks for athletes, coaches and the people who develop them."
      proofHeading={<>Work With <span className="accent">Athletes</span></>}
      proofLead="For fifteen years Chris ran an executive and leadership coaching practice that included one-on-one work with professional athletes in the NFL and NBA."
      proof={[
        { title: 'Terrell Owens', body: 'Chris served as personal development coach to Terrell Owens, NFL Hall of Fame wide receiver.' },
        { title: 'Lamar Odom', body: 'Chris served as life coach to Lamar Odom, two-time NBA champion.' },
        { title: 'Next Play and the Captain’s Room', body: <>Chris built Next Play, a youth athlete leadership program, and the Captain&rsquo;s Room, an 8-week live leadership group for athletes ages 10 to 18. <a href="/youth-athlete-leadership" style={{ textDecoration: 'underline' }}>Next Play</a> &middot; <a href="/captains-room" style={{ textDecoration: 'underline' }}>Captain&rsquo;s Room</a></> },
      ]}
      eventType="Sports / Athlete Development"
      formLead={<p>Tell us about your team, program or event: the level, the number of athletes and what you want them to leave with. Every engagement is quoted to its format and travel.</p>}
    />
  )
}
