import { pricing } from '../content/site.js'
import { SHOW_PENDING } from '../lib/pending.js'

const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)

// One card per plan. "Included" becomes the checklist; other rows are a list of terms.
// A missing value (null) shows as PENDING in dev and is left out in production.
export default function Pricing({ onChoose }) {
  const included = pricing.rows.find((r) => r.label === 'Included')
  const terms = pricing.rows.filter((r) => r !== included)
  return (
    <section id="pricing" className="wrap section" aria-labelledby="pricing-title">
      <div className="head">
        <h2 id="pricing-title" className="h2">{pricing.heading} <span className="serif hi">{pricing.highlight}</span></h2>
        <span className="pill">{pricing.sub}</span>
      </div>
      <div className="plans">
        {pricing.plans.map((p, i) => {
          const rows = terms.filter((r) => SHOW_PENDING || r.cells[i] != null)
          return (
            <article key={p.key} className={`plan${p.featured ? ' featured' : ''}`} aria-labelledby={`plan-${p.key}`}>
              <div className="plan-top">
                <h3 id={`plan-${p.key}`} className="h3">{p.key}</h3>
                {p.badge && <span className="mono plan-badge">{p.badge}</span>}
              </div>
              <span className="plan-price">{p.price}</span>
              <span className="plan-note">{p.note}</span>
              {included?.cells[i] && (
                <ul className="plan-inc" aria-label={`${p.key} includes`}>
                  {included.cells[i].split(' · ').map((t) => <li key={t}><Check />{t}</li>)}
                </ul>
              )}
              {rows.length > 0 && (
                <dl className="plan-terms">
                  {rows.map((r) => (
                    <div key={r.label}><dt>{r.label}</dt><dd>{r.cells[i] ?? <span className="chip-pending">PENDING</span>}</dd></div>
                  ))}
                </dl>
              )}
              <button type="button" className={`btn ${p.featured ? 'btn-ink' : 'btn-light'}`} onClick={() => onChoose({ package: p.key })}>{p.cta}</button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
