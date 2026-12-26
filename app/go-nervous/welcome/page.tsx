import type { Metadata } from 'next'
import '../../globals.css'
import '../go-nervous.css'
import '../reader.css'
import Thanks from './Thanks'
import ShortVersion from '../five-to-go/ShortVersion'
import content from '../five-to-go/content.json'

export const metadata: Metadata = {
  title: { absolute: 'You’re on the list | GO NERVOUS' },
  description: 'GO NERVOUS by Chris Marvel Davis comes out January 18, 2027.',
  robots: { index: false, follow: false },
}

export default function WelcomePage() {
  return (
    <main className="gn-page gr">
      <header className="gr-hero">
        <img className="gr-book" src="/images/go-nervous-book.jpg" alt="The orange GO NERVOUS book standing on a dark marble table" width={1080} height={905} />
        <div className="gr-hero-copy">
          <Thanks />
          <div className="gn-actions">
            <a className="btn gn-btn-orange" href="/go-nervous/five-to-go">Read Five to Go</a>
            <a className="gr-light" href="/files/go-nervous-january-18.ics" download>Add January 18 to your calendar</a>
          </div>
        </div>
      </header>
      <section className="gr-short" aria-label="Five to Go, the short version">
        <div className="gn-wrap gn-narrow">
          <h2>Five to Go</h2>
          <ShortVersion />
          <p className="gr-more"><a href="/go-nervous/five-to-go">Read the whole thing</a> or <a href="/files/Five-to-Go.pdf">save the PDF</a></p>
        </div>
      </section>
      <section className="gr-ask">
        <div className="gn-wrap gn-narrow">
          <p>{content.questionLead}</p>
          <p className="gr-q">{content.question}</p>
        </div>
      </section>
      <footer className="gr-foot"><a href="/go-nervous">Back to GO NERVOUS</a></footer>
    </main>
  )
}
