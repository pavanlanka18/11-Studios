import { useState } from 'react'
import { services } from '../content/site.js'

// Design B's "edit decision list": one disclosure row per service, one open at a time.
export default function Services({ num, onChoose }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="wrap section" aria-labelledby="services-title">
      <div className="head">
        <h2 id="services-title" className="h2">{services.heading}</h2>
        <span className="mono"><span className="tag">{num} / A1–A6</span> · {services.label}</span>
      </div>
      <ul className="edl" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {services.items.map((s, k) => {
          const on = k === open
          return (
            <li key={s.id} className={`edl-row${on ? ' open' : ''}`}>
              <button type="button" aria-expanded={on} aria-controls={`svc-${s.id}`} onClick={() => setOpen(on ? -1 : k)}>
                <span className="edl-id">{s.id}</span>
                <span className="edl-name">{s.name}</span>
                <span className="edl-desc">{s.desc}</span>
                <span className="edl-sign" aria-hidden="true">{on ? '−' : '+'}</span>
              </button>
              <div id={`svc-${s.id}`} className="edl-panel" hidden={!on}>
                {s.deliverables.length > 0 && <ul aria-label={`${s.name} deliverables`}>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>}
                <button type="button" className="btn sm" onClick={() => onChoose({ service: s.name })}>{services.cta} →</button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
