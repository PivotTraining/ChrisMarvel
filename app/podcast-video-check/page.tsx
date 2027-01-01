import type { Metadata } from 'next'
import '../globals.css'
import '../podcast/podcast.css'
import PodcastArt from '../podcast/PodcastArt'
import PodcastNav from '../podcast/PodcastNav'
import PreviewPlayer from '../podcast/PreviewPlayer'
import SignUpForm from '../podcast/SignUpForm'
import { LINE, QUESTION, SHOW, type PreviewVideo } from '../podcast/show'
const previewVideo = { file: '/test.mp4', poster: '/images/podcast/share.jpg', description: 'Placeholder.' } as PreviewVideo | null

const description =
  'The Chris Marvel Davis Podcast is coming soon. Chris asks every guest about the moment right before they did the thing they did not feel ready for. Sign up to hear when the first episode is out.'
const url = 'https://chrismarvelspeaks.com/podcast'
const share = { url: '/images/podcast/share.jpg', width: 1200, height: 630, alt: `${SHOW}. ${LINE}`, type: 'image/jpeg' }

export const metadata: Metadata = {
  title: { absolute: SHOW },
  description,
  alternates: { canonical: url },
  openGraph: { title: SHOW, description, url, type: 'website', siteName: 'Chris Marvel Speaks', images: [share] },
  twitter: { card: 'summary_large_image', title: SHOW, description, images: [share.url], creator: '@chrismarvel' },
}

const podcastSchema = {
  '@context': 'https://schema.org',
  '@type': 'PodcastSeries',
  '@id': `${url}#podcast`,
  name: SHOW,
  description: `${LINE} Every guest answers one question: ${QUESTION}`,
  url,
  image: 'https://chrismarvelspeaks.com/images/podcast/cover.jpg',
  inLanguage: 'en-US',
  author: { '@id': 'https://chrismarvelspeaks.com/#person' },
}

export default function PodcastPage() {
  return (
    <main className="pod">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastSchema) }} />
      <PodcastNav />

      <header className="pod-hero">
        <div className="pod-wrap">
          <h1 className="pod-hero-art"><PodcastArt eager /></h1>
          <div className="pod-hero-copy">
            <p className="pod-soon">Coming soon</p>
            <p className="pod-line">{LINE.split(/(?<=\.) /).map((part) => <span key={part}>{part} </span>)}</p>
            <p className="pod-intro">
              Chris Marvel Davis talks with people about something they did before they felt ready to do it.
            </p>
            <div className="pod-sign" id="sign-up">
              <p className="pod-ask">Leave your name and email, and you&rsquo;ll hear from us when the first episode is out.</p>
              <SignUpForm />
            </div>
          </div>
        </div>
      </header>

      {previewVideo && (
        <section className="pod-video" aria-labelledby="pod-video-h">
          <div className="pod-wrap">
            <h2 id="pod-video-h">Watch the preview</h2>
            <div className="pod-frame">
              {'youtube' in previewVideo ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${previewVideo.youtube}?rel=0&modestbranding=1&playsinline=1`}
                  title={`${SHOW}, preview`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <PreviewPlayer {...previewVideo} title={`${SHOW}, preview`} />
              )}
            </div>
            {'description' in previewVideo && previewVideo.description && (
              <details className="pod-described">
                <summary>What the video shows</summary>
                <p>{previewVideo.description}</p>
              </details>
            )}
          </div>
        </section>
      )}

      <section className="pod-question" aria-labelledby="pod-question-h">
        <div className="pod-wrap">
          <h2 id="pod-question-h">Every guest answers this</h2>
          <blockquote>{QUESTION}</blockquote>
          <p>Some guests come from sports, and others come from well outside it.</p>
        </div>
      </section>

      <section className="pod-host" aria-labelledby="pod-host-h">
        <div className="pod-wrap">
          <img src="/images/podcast/host.webp" alt="Chris Marvel Davis yelling upward, with sound lines coming from his mouth" width={640} height={640} loading="lazy" />
          <div>
            <h2 id="pod-host-h">Your host is Chris Marvel Davis</h2>
            <p>
              Chris is a speaker, a coach and the author of <a href="/book/what-if-effect">The What If Effect</a> and the new
              book <a href="/go-nervous">GO NERVOUS</a>. He lives in the Atlanta area with his wife, Jazmine, and their three sons.
            </p>
            <a className="pod-btn" href="#sign-up">Tell me when it&rsquo;s out</a>
          </div>
        </div>
      </section>

      <footer className="pod-foot">
        <div className="pod-wrap">
          <div>
            <a href="/">Home</a><a href="/about">About</a><a href="/#keynotes">Keynotes</a><a href="/book">Books</a><a href="/captains-room">Captain&rsquo;s Room</a><a href="/communities">Communities</a><a href="/#contact">Book Chris</a>
          </div>
          <p>&copy; 2026 Chris Marvel Davis</p>
        </div>
      </footer>
    </main>
  )
}
