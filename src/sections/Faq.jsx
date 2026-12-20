import { faq, studio } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

// Only answered (ready) questions render in production.
export default function Faq() {
  const items = faq.items.filter(isVisible)
  return (
    <section id="faq" className="pp" aria-labelledby="faq-title">
      <div className="wrap section faq">
        <div className="faq-head">
          <span className="mono muted">{faq.label}</span>
          <h2 id="faq-title" className="h2">{faq.heading} <span className="serif">{faq.highlight}</span></h2>
          {isVisible(studio.phone) && <p className="muted">Something else? Call <a href={studio.phone.href} className="strong">{studio.phone.value}</a>.</p>}
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className={pendingClass(f)}>
              <summary>{f.q}<span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
              <p>{f.a ?? 'Answer pending from the owner.'} <DevFlag item={f} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
