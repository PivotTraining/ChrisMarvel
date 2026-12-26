import type { Metadata } from 'next'
import '../globals.css'
import '../book/books.css'
import './go-nervous.css'
import LaunchForm from './LaunchForm'

const title = 'GO NERVOUS by Chris Marvel Davis'
const description =
  'GO NERVOUS: The Lie We Believe About Being Ready. The new book by Chris Marvel Davis, for people who have done the work and are still waiting to feel ready. Out January 18, 2027.'
const share = {
  url: '/images/go-nervous-share.jpg',
  width: 1200,
  height: 630,
  alt: 'The orange GO NERVOUS book cover. Out January 18, 2027.',
}

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: 'https://chrismarvelspeaks.com/go-nervous' },
  openGraph: {
    title,
    description,
    url: 'https://chrismarvelspeaks.com/go-nervous',
    type: 'website',
    siteName: 'Chris Marvel Speaks',
    images: [share],
  },
  twitter: { card: 'summary_large_image', title, description, images: [share.url], creator: '@chrismarvel' },
}

export default function GoNervousPage() {
  return (
    <main className="gn-page">
      <nav id="navbar" className="books-nav" aria-label="Main navigation">
        <div className="container">
          <a href="/" className="nav-logo" aria-label="Chris Marvel homepage">Chris<img src="/images/chris-marvel-logo.png" alt="Chris Marvel logo" className="nav-logo-icon" width={28} height={28}/><span>Marvel</span></a>
          <ul className="nav-links" role="menubar">
            <li role="none"><a href="/about" role="menuitem">About</a></li><li role="none"><a href="/#keynotes" role="menuitem">Keynotes</a></li><li role="none"><a href="/book" role="menuitem">Books</a></li><li role="none"><a href="/go-nervous" role="menuitem" aria-current="page">Go Nervous</a></li><li role="none"><a href="/captains-room" role="menuitem">Captain&rsquo;s Room</a></li><li role="none"><a href="/communities" role="menuitem">Communities</a></li><li role="none"><a href="/#contact" className="nav-cta" role="menuitem">Book Chris</a></li>
          </ul>
        </div>
      </nav>

      <header className="gn-hero">
        <div className="gn-wrap gn-hero-grid">
          <div className="gn-cover">
            <img src="/images/go-nervous-cover.jpg" alt="GO NERVOUS: The Lie We Believe About Being Ready, by Chris Marvel Davis. Large black letters on a bright orange cover." width={720} height={1080} />
          </div>
          <div className="gn-hero-copy">
            <span className="gn-badge">New book &middot; Out January 18, 2027</span>
            <h1>Go Nervous</h1>
            <p className="gn-sub">The Lie We Believe About Being Ready</p>
            <p>
              You&rsquo;ve done the work. You know what you want to say, and you know who you need to say it to. You&rsquo;re waiting on a
              morning when your stomach settles down, and that morning keeps not coming.
            </p>
            <div className="gn-actions">
              <a href="#launch" className="btn gn-btn-orange">Tell me when it&rsquo;s out</a>
            </div>
            <p className="gn-small">The Kindle book comes out Monday, January 18. A paperback will follow.</p>
          </div>
        </div>
      </header>

      <section className="gn-question" aria-label="The question in the book">
        <div className="gn-wrap">
          <p>If you weren&rsquo;t nervous, would you know what to do next?</p>
        </div>
      </section>

      <section className="gn-about" aria-labelledby="gn-about-h">
        <div className="gn-wrap gn-narrow">
          <h2 id="gn-about-h">About the book</h2>
          <p>
            In <em>GO NERVOUS</em>, speaker and coach Chris Marvel Davis goes after the idea that you have to feel ready before you begin.
            He tells you about the invitation to New York he turned down and the season when half his family&rsquo;s income went away.
            You&rsquo;ll meet a general who took the blame before the battle started, a singer who only came to dance, and the calmest man
            on television, who couldn&rsquo;t get himself to start typing.
          </p>
          <p>
            The research is real, and he&rsquo;ll tell you what it can&rsquo;t prove. He&rsquo;ll also keep bringing you back to that one question.
          </p>
          <p>
            The book also says when to wait. Some steps call for more training, better information or a safer way to go about it, and anxiety
            that keeps someone from living their life deserves real help.
          </p>
        </div>
      </section>

      <section className="gn-launch" id="launch" aria-labelledby="gn-launch-h">
        <div className="gn-wrap gn-launch-grid">
          <div>
            <h2 id="gn-launch-h">Get an email when it&rsquo;s out</h2>
            <p>Leave your name and email, and I&rsquo;ll send you the link when the book comes out on January 18.</p>
            <p className="gn-also">I&rsquo;ll also send you Five to Go right away. It&rsquo;s a short piece from the book with five steps for the few minutes before you walk into something you&rsquo;re nervous about.</p>
          </div>
          <LaunchForm />
        </div>
      </section>

      <section className="gn-author" aria-labelledby="gn-author-h">
        <div className="gn-wrap gn-author-grid">
          <div className="gn-portrait">
            <img src="/images/about-portrait.jpg" alt="Black-and-white portrait of Chris Marvel Davis seated in an armchair, hands clasped" loading="lazy" width={1200} height={1759} />
          </div>
          <div>
            <h2 id="gn-author-h">Chris Marvel Davis</h2>
            <p>
              Chris Marvel Davis is a speaker, a coach and the author of <a href="/book/what-if-effect"><em>The What If Effect</em></a>. He
              lives in the Atlanta area with his wife, Jazmine, and their three sons.
            </p>
            <p>
              He speaks to schools, companies and sports teams. If you want copies for a group, or want Chris to speak at your event, send a
              note through the booking form.
            </p>
            <div className="gn-actions">
              <a href="/#contact" className="btn btn-navy">Book Chris</a>
              <a href="/book" className="gn-textlink">See all books</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer"><div className="container"><div className="footer-bottom"><p>&copy; 2026 Chris Marvel Davis</p><p><a href="/">ChrisMarvelSpeaks.com</a></p></div></div></footer>
    </main>
  )
}
