import { pipeline } from '../content/site.js'

export default function Pipeline() {
  return (
    <section id="process" className="pp" aria-labelledby="process-title">
      <div className="wrap section proc">
        <div className="proc-head">
          <span className="mono muted">{pipeline.label}</span>
          <h2 id="process-title" className="h2">{pipeline.heading} <span className="serif">{pipeline.highlight}</span></h2>
          <p className="muted">{pipeline.sub}</p>
          <a href="#contact" className="btn btn-ink">{pipeline.cta} →</a>
        </div>
        <ol className="stages">
          {pipeline.stages.map((s) => (
            <li key={s.n}>
              <span className="serif stage-n" aria-hidden="true">{s.n}</span>
              <div><h3 className="h3">{s.name}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
