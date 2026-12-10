import { KEYNOTES } from './keynotes'

export default function KeynoteCards({ ids }: { ids: string[] }) {
  return (
    <div className="keynote-grid">
      {ids.map((id) => {
        const k = KEYNOTES[id]
        return (
          <article className="keynote-card fade-in" key={k.id}>
            <div className="keynote-card-icon" aria-hidden="true">{k.icon}</div>
            <h3>{k.title}</h3>
            {k.body && <p>{k.body}</p>}
            {k.bestFor && <p style={{ marginTop: 10 }}><strong>Best for:</strong> {k.bestFor}</p>}
            {k.tbd && <p style={{ marginTop: 10 }}><span className="tbd">{k.tbd}</span></p>}
            {k.href && <a className="btn btn-outline-white keynote-card-link" href={k.href}>{k.linkLabel}</a>}
          </article>
        )
      })}
    </div>
  )
}
