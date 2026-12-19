import { pipeline } from '../content/site.js'

export default function Pipeline({ num }) {
  return (
    <section id="process" className="wrap section" aria-labelledby="process-title">
      <div className="head ruled">
        <h2 id="process-title" className="h2">{pipeline.heading}</h2>
        <span className="mono"><span className="tag">{num}</span> · {pipeline.label}</span>
      </div>
      <ol className="stages">
        {pipeline.stages.map((s) => (
          <li key={s.n}>
            <span className="stage-n" aria-hidden="true">{s.n}</span>
            <h3 className="h3">{s.name}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
