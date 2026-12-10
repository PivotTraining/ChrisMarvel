import type { Metadata } from 'next'
import '../globals.css'
import BuyerPage from '../_components/BuyerPage'

export const metadata: Metadata = {
  title: 'Corporate & Enterprise Keynote Speaker | Sales Kickoffs, Conventions & Executive Retreats',
  description:
    'Book Chris Marvel Davis, human performance strategist, keynote speaker and author, for sales kickoffs, conventions and executive retreats. Keynotes and workshops on performance under pressure. Custom quotes.',
  alternates: { canonical: '/corporate' },
  openGraph: { url: 'https://chrismarvelspeaks.com/corporate', title: 'Chris Marvel Davis | Corporate & Enterprise Keynotes' },
}

export default function CorporatePage() {
  return (
    <BuyerPage
      slug="corporate"
      kicker="Corporate & Enterprise"
      title={<>Performance Under <span className="accent">Pressure</span></>}
      tagline="Keynotes and workshops for sales kickoffs, conventions and executive retreats."
      description={
        <p>
          Chris Marvel Davis is a human performance strategist, keynote speaker and author. He works with organizations on disengagement,
          burnout and inconsistent performance, and he builds every session around how people think, decide and perform under pressure,
          with tools they can use the same week.
        </p>
      }
      image={{ src: '/images/hero-headshot.jpg', alt: 'Chris Marvel Davis holding a microphone and giving a thumbs-up while presenting in front of a projected slide', width: 1400, height: 1419, focus: '22% center' }}
      needsHeading={<>Built for the Rooms That <span className="accent">Set the Year</span></>}
      needsLead={
        <p>
          A kickoff, a convention general session or a leadership offsite is where a company decides how the next stretch of work is going to feel.
          Chris shapes each talk to the room before he arrives, starting with a conversation about what your people are carrying.
        </p>
      }
      needs={[
        <><strong>Sales kickoffs:</strong> how pressure changes judgment, and what high performers do before a big moment.</>,
        <><strong>Conventions and conferences:</strong> a general-session keynote or a breakout tied to your theme.</>,
        <><strong>Executive retreats:</strong> a working session for senior leaders on decisions, pressure and pace.</>,
        <><strong>HR and people teams:</strong> engagement, burnout and the barriers that never show up on a report.</>,
        <><strong>Manager development:</strong> half-day and multi-session programs for the people closest to the work.</>,
        <><strong>Virtual sessions:</strong> the same content delivered online for distributed teams.</>,
      ]}
      keynoteIds={['pressure', 'pivot', 'pinkLemon', 'whatIf', 'invisible']}
      keynoteLead="Each talk is shaped to your organization and your event theme."
      proofHeading={<>Corporate <span className="accent">Experience</span></>}
      proofLead="Chris has more than ten years of experience training leaders and teams, and a master's degree in psychology."
      proof={[
        {
          title: 'Johnson & Johnson',
          body: 'Johnson & Johnson retained Chris to train its teams.',
        },
        {
          title: 'Executive and leadership coaching',
          body: 'For fifteen years Chris ran an executive and leadership coaching practice, working one on one with senior leaders and with professional athletes in the NFL and NBA.',
        },
        {
          title: 'Black In HR, POWER26',
          body: 'Chris delivered “Pressure Is a Privilege” as a virtual session for Black In HR’s POWER26 in 2026.',
        },
      ]}
      eventType="Corporate Keynote"
      formLead={
        <p>
          Tell us about your kickoff, convention or retreat: the date, the audience and what you want people to leave with.
          Every engagement is quoted to its format, audience size, location and travel.
        </p>
      }
    />
  )
}
