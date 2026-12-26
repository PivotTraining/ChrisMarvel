import type { Metadata } from 'next'
import './door.css'
import content from './five-to-go/content.json'
import DoorMotion from './DoorMotion'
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

const question = 'If you weren’t nervous, would you know what to do next?'

/* The still version of the opening, for readers who ask for less motion and for
   browsers with scripts turned off: the open door, then the words under it. */
const still = `
.dr-film,.dr-q{height:auto}
.dr-stick{position:relative;height:auto;overflow:visible}
.dr-q .dr-stick{padding:90px 0}
.dr-poster{position:relative;height:88vh}
.dr-canvas,.dr-shade,.dr-scroll{display:none}
.dr-hint{position:static;padding:20px 24px 0;text-align:left}
.dr .dr-cap{position:static;opacity:1;visibility:visible;transform:none;padding:26px 24px 0;margin:auto;max-width:1120px}
.dr .dr-w{opacity:1}
.dr-leaf{transition:none}
@media(min-width:900px){.dr .dr-poster{left:0;width:100%;-webkit-mask:none;mask:none}.dr .dr-hint{max-width:1120px;margin:auto}}`

export default function GoNervousPage() {
  return (
    <main className="dr">
      <style>{`@media(prefers-reduced-motion:reduce){${still}}`}</style>
      <noscript><style>{still}</style></noscript>
      <h1 className="dr-sr">GO NERVOUS: The Lie We Believe About Being Ready, by Chris Marvel Davis</h1>

      <section className="dr-film" id="dr-film" aria-label="The door opens">
        <div className="dr-stick">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/go-nervous-door/47.webp" />
            <img className="dr-poster" src="/images/go-nervous-door/00.webp" alt="A dark hallway with a door at the end. The door opens onto a bright orange room where the GO NERVOUS book is standing." width={612} height={1088} fetchPriority="high" />
          </picture>
          <canvas className="dr-canvas" id="dr-canvas" aria-hidden="true" />
          <div className="dr-shade" id="dr-shade" />
          <div className="dr-top">
            <a href="/">Chris Marvel Davis</a>
            <a href="#launch">Sign up</a>
          </div>
          <div className="dr-cap dr-cap-top" data-from="-1" data-to=".13"><p className="dr-big">You&rsquo;ve done the work.</p></div>
          <div className="dr-cap" data-from=".14" data-to=".27"><p>You know what you want to say, and you know who you need to say it to.</p></div>
          <div className="dr-cap" data-from=".28" data-to=".40"><p>You&rsquo;re still standing in the hallway, waiting to feel ready.</p></div>
          <div className="dr-cap" data-from=".88" data-to="2">
            <p>The new book by Chris Marvel Davis comes out January 18, 2027.</p>
            <a className="dr-btn" href="#launch">Tell me when it&rsquo;s out</a>
          </div>
          <div className="dr-hint" id="dr-hint">
            <b>GO NERVOUS, the new book</b>
            <span className="dr-scroll">Scroll to open the door<i /></span>
          </div>
        </div>
      </section>

      <section className="dr-q" id="dr-question" aria-label="The question in the book">
        <div className="dr-stick">
          <p className="dr-big">{question.split(' ').map((w, i) => <span className="dr-w" key={i}>{w} </span>)}</p>
        </div>
      </section>

      <section className="dr-who" aria-label="Who you'll meet in the book">
        <div className="dr-wrap">
          <p className="dr-rise dr-lead">Chris Marvel Davis goes after the idea that you have to feel ready before you begin. In the book you&rsquo;ll meet these three.</p>
          <div className="dr-line dr-rise"><h2 className="dr-big">A general</h2><p>who took the blame before the battle started</p></div>
          <div className="dr-line dr-rise"><h2 className="dr-big">A singer</h2><p>who only came to dance</p></div>
          <div className="dr-line dr-rise"><h2 className="dr-big">The calmest man on television</h2><p>who couldn&rsquo;t get himself to start typing</p></div>
          <div className="dr-more dr-rise">
            <p>
              Chris also tells you about the invitation to New York he turned down and the season when half his family&rsquo;s income went
              away. The research is real, and he&rsquo;ll tell you what it can&rsquo;t prove.
            </p>
            <p>
              The book also says when to wait. Some steps call for more training, better information or a safer way to go about it, and
              anxiety that keeps someone from living their life deserves real help.
            </p>
          </div>
        </div>
      </section>

      <section className="dr-five" aria-labelledby="dr-five-h">
        <div className="dr-wrap dr-rise">
          <h2 className="dr-big" id="dr-five-h">Five to Go</h2>
          <p>These are five steps from the book for the few minutes before you walk in. Tap a door to open it.</p>
        </div>
        <div className="dr-row" id="dr-row">
          {content.steps.map((s, i) => (
            <button className="dr-door" type="button" aria-expanded="false" key={s.name}>
              <span className="dr-in">
                <b>{s.name}</b>
                <span>{s.short.split('______').flatMap((part, j) => (j ? [<span className="dr-blank" key={j} role="img" aria-label="blank" />, part] : [part]))}</span>
              </span>
              <span className="dr-leaf" aria-hidden="true"><b>{i + 1}</b><i /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="dr-me" aria-labelledby="dr-me-h">
        <img src="/images/go-nervous-portrait.webp" alt="Black-and-white portrait of Chris Marvel Davis seated in an armchair, hands clasped" loading="lazy" width={1000} height={1466} />
        <div className="dr-wrap dr-tx dr-rise">
          <h2 className="dr-big" id="dr-me-h">Chris Marvel Davis</h2>
          <p>
            Chris Marvel Davis is a speaker, a coach and the author of <a href="/book/what-if-effect"><em>The What If Effect</em></a>. He
            lives in the Atlanta area with his wife, Jazmine, and their three sons.
          </p>
          <p>
            He speaks to schools, companies and sports teams. If you want copies for a group, or want Chris to speak at your event, send a
            note through <a href="/#contact">the booking form</a>.
          </p>
        </div>
      </section>

      <section className="dr-get" aria-labelledby="dr-get-h">
        <div className="dr-im" aria-hidden="true" />
        <div className="dr-wrap dr-tx" id="launch">
          <h2 className="dr-big" id="dr-get-h">Be there when it opens</h2>
          <p>
            Leave your name and email, and I&rsquo;ll send you the link when the book comes out on January 18. You&rsquo;ll also get Five to
            Go right away.
          </p>
          <LaunchForm />
          <p className="dr-small">The Kindle book comes out Monday, January 18. A paperback will follow.</p>
        </div>
      </section>

      <footer className="dr-foot">
        <nav aria-label="Main navigation">
          <a href="/">Home</a><a href="/about">About</a><a href="/#keynotes">Keynotes</a><a href="/book">Books</a><a href="/captains-room">Captain&rsquo;s Room</a><a href="/communities">Communities</a><a href="/#contact">Book Chris</a>
        </nav>
        <p>&copy; 2026 Chris Marvel Davis</p>
      </footer>
      <DoorMotion />
    </main>
  )
}
