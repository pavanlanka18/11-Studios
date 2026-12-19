import { faq } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

// Only answered (ready) questions render in production.
export default function Faq({ num }) {
  const items = faq.items.filter(isVisible)
  return (
    <section id="faq" className="wrap section faq" aria-labelledby="faq-title">
      <div className="split">
        <div className="side">
          <span className="mono"><span className="tag">{num}</span> · {faq.label}</span>
          <h2 id="faq-title" className="h2">{faq.heading}</h2>
        </div>
        <div className="main ruled-top">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className={pendingClass(f)} style={{ outlineOffset: 2 }}>
              <summary>{f.q}<span className="plus" aria-hidden="true">+</span></summary>
              <p>{f.a ?? 'Answer pending from the owner.'} <DevFlag item={f} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
