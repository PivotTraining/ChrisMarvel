import type { Metadata } from 'next'
import '../globals.css'
import BuyerPage from '../_components/BuyerPage'

export const metadata: Metadata = {
  title: 'Education Keynote Speaker | Schools, Universities & Professional Development',
  description:
    'Book Chris Marvel Davis for K-12 professional development, student assemblies, university student success programs and educator training. Custom quotes.',
  alternates: { canonical: '/education' },
  openGraph: { url: 'https://chrismarvelspeaks.com/education', title: 'Chris Marvel Davis | Education Keynotes and Professional Development' },
}

export default function EducationPage() {
  return (
    <BuyerPage
      slug="education"
      kicker="Education"
      title={<>For the People Who <span className="accent">Hold the Room</span></>}
      tagline="Schools, universities and professional development."
      description={
        <p>
          Chris works with K&ndash;12 districts, universities and early learning networks on engagement, burnout and performance under pressure.
          He speaks to educators and leaders, and he has a talk written for students themselves.
        </p>
      }
      image={{ src: '/images/about-presenting.jpg', alt: 'Chris Marvel Davis speaking to a room of learners seated at long training-room desks', width: 1400, height: 2489, focus: '22% 40%' }}
      needsHeading={<>Staff, Leaders and <span className="accent">Students</span></>}
      needsLead={<p>Sessions are built around what your staff or students are actually carrying this year, not a topic chosen months in advance.</p>}
      needs={[
        <><strong>Professional development days:</strong> keynotes and workshops for teachers and support staff.</>,
        <><strong>Principals and district leaders:</strong> decisions and pace under pressure.</>,
        <><strong>Student assemblies:</strong> middle school, high school and college audiences.</>,
        <><strong>University student success:</strong> TRIO, First-Year Experience and leadership programs.</>,
        <><strong>Early learning:</strong> sessions for Head Start and early childhood staff.</>,
        <><strong>Multi-session programs:</strong> a series across a semester or school year.</>,
      ]}
      keynoteIds={['invisible', 'bat', 'pressure', 'whatIf', 'pinkLemon', 'pivot']}
      keynoteLead="Talks for educators, school leaders and students."
      proofHeading={<>Education <span className="accent">Experience</span></>}
      proofLead="Chris has delivered keynotes, workshops and training programs for audiences from 25 to more than 500."
      proof={[
        { title: 'K–12 districts', body: <>Cleveland Metropolitan School District, Northern Alaska School District and Clark County School District. <span className="tbd">Chris to confirm Clark County belongs on this list.</span></> },
        { title: 'Higher education', body: 'CUNY (City University of New York), plus TRIO and student success audiences.' },
        { title: 'Early learning and youth', body: 'Head Start networks and the Boys & Girls Club.' },
      ]}
      eventType="K–12 School District"
      formLead={<p>Tell us about your PD day, assembly or program: the date, the audience and grade levels, and what you want people to leave with. Education and nonprofit engagements are quoted to fit.</p>}
    />
  )
}
