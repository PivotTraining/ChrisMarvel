import { KEYNOTES } from './keynotes'

export default function KeynoteCards({ ids }: { ids: string[] }) {
  return (
    <div className="x-kn-list">
      {ids.map((id, i) => {
        const k = KEYNOTES[id]
        return (
          <article className="x-kn fade-in" key={k.id}>
            <div className="x-kn-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
            <h3>{k.title}</h3>
            <div className="x-kn-body">
              {k.body && <p>{k.body}</p>}
              {k.bestFor && <p className="x-kn-best"><b>Best for</b>{k.bestFor}</p>}
              {k.tbd && <p><span className="tbd">{k.tbd}</span></p>}
              {k.href && <a className="x-kn-link" href={k.href}>{k.linkLabel} &rarr;</a>}
            </div>
          </article>
        )
      })}
    </div>
  )
}
