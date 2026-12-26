import { faq, studio } from '../content/site.js'

export default function Faq() {
  return (
    <section id="faq" className="pp" aria-labelledby="faq-title">
      <div className="wrap section faq">
        <div className="faq-head">
          <span className="mono muted">{faq.label}</span>
          <h2 id="faq-title" className="h2">{faq.heading} <span className="serif">{faq.highlight}</span></h2>
          <p className="muted">{faq.sub}</p>
          <div className="faq-cta">
            <p className="h3">{faq.cta.title}</p>
            <a href={faq.cta.href} className="btn btn-ink" target="_blank" rel="noopener noreferrer">{faq.cta.button} <span aria-hidden="true">→</span></a>
            <a href={studio.phone.href} className="strong">{studio.phone.value}</a>
          </div>
        </div>
        <div className="faq-list">
          {/* The shared name makes the browser keep only one open at a time. */}
          {faq.items.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>{f.q}<span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14" /><path className="plus-v" d="M12 5v14" /></svg></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
