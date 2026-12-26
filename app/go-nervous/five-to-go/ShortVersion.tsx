import content from './content.json'

export default function ShortVersion() {
  return (
    <ol className="gr-steps">
      {content.steps.map((s, i) => (
        <li key={s.name}>
          <span className="gr-n" aria-hidden="true">{i + 1}</span>
          <div>
            <h3>{s.name}</h3>
            <p>{s.short.split('______').flatMap((part, j) => (j ? [<span className="gr-blank" key={j} role="img" aria-label="blank" />, part] : [part]))}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
