import type { Metadata } from 'next'
import '../../globals.css'
import '../go-nervous.css'
import '../reader.css'
import content from './content.json'
import ShortVersion from './ShortVersion'
import Yours from './Yours'

export const metadata: Metadata = {
  title: { absolute: 'Five to Go, by Chris Marvel Davis' },
  description: 'Five steps for the few minutes before you walk in. From GO NERVOUS, out January 18, 2027.',
  robots: { index: false, follow: false },
}

export default function FiveToGoPage() {
  return (
    <main className="gn-page gr">
      <header className="gr-cover">
        <div className="gn-wrap gn-narrow">
          <p className="gr-by">Chris Marvel Davis</p>
          <h1><span>Five</span> <span>to go</span></h1>
          <p className="gr-sub">{content.subtitle}</p>
          <p className="gr-from">From the new book GO NERVOUS, out January 18, 2027</p>
        </div>
      </header>
      <article className="gr-body">
        <div className="gn-wrap gn-narrow">
          {content.intro.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="gr-ask">
          <div className="gn-wrap gn-narrow">
            <p>{content.questionLead}</p>
            <p className="gr-q">{content.question}</p>
            <p>{content.questionAfter}</p>
          </div>
        </div>
        <div className="gn-wrap gn-narrow">
          {content.steps.map((s, i) => (
            <section className="gr-step" key={s.name}>
              <span className="gr-big" aria-hidden="true">{i + 1}</span>
              <h2>{s.name}</h2>
              {s.body.map((t) => <p key={t}>{t}</p>)}
            </section>
          ))}
          <section className="gr-end">
            <h2>{content.honestTitle}</h2>
            {content.honest.map((t) => <p key={t}>{t}</p>)}
          </section>
          <section className="gr-end">
            <h2>{content.yoursTitle}</h2>
            <p>{content.yoursLead}</p>
            <Yours prompts={content.yours} />
          </section>
        </div>
      </article>
      <section className="gr-short" aria-label="The short version">
        <div className="gn-wrap gn-narrow">
          <h2>The short version</h2>
          <ShortVersion />
          <p className="gr-more"><a href="/files/Five-to-Go-short-version.png" download>Save this as a picture</a> or <a href="/files/Five-to-Go.pdf">save the whole PDF</a></p>
        </div>
      </section>
      <section className="gr-src">
        <div className="gn-wrap gn-narrow">
          <h2>The studies</h2>
          {content.sources.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>
      <footer className="gr-foot"><a href="/go-nervous">GO NERVOUS comes out January 18, 2027</a></footer>
    </main>
  )
}
