import { pricing, studio } from '../content/site.js'

const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)

const whatsApp = (plan) =>
  `https://wa.me/${studio.phone.value.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I’m interested in the ${plan} Package.`)}`

export default function Pricing({ onChoose }) {
  return (
    <section id="pricing" className="wrap section" aria-labelledby="pricing-title">
      <div className="head">
        <div className="head-title">
          <p className="mono faint">{pricing.label}</p>
          <h2 id="pricing-title" className="h2">{pricing.heading}<br /><span className="serif hi">{pricing.highlight}</span></h2>
        </div>
        <p className="head-note muted">{pricing.sub}</p>
      </div>
      <div className="plans">
        {pricing.plans.map((p) => (
          <article key={p.key} className={`plan${p.featured ? ' featured' : ''}`} aria-labelledby={`plan-${p.key}`}>
            <div className="plan-top">
              <h3 id={`plan-${p.key}`} className="h3">{p.key}</h3>
              {p.badge && <span className="mono plan-badge">{p.badge}</span>}
            </div>
            <span className="plan-price">{p.price}</span>
            <span className="plan-note">per month · {p.note}</span>
            <ul className="plan-inc" aria-label={`${p.key} includes`}>
              {p.included.map((t) => <li key={t}><Check />{t}</li>)}
            </ul>
            <button type="button" className={`btn ${p.featured ? 'btn-ink' : 'btn-light'}`} onClick={() => onChoose({ package: p.key })}>Choose {p.key}</button>
            <a className="link-btn plan-wa" href={whatsApp(p.key)} target="_blank" rel="noopener noreferrer">Inquire on WhatsApp</a>
          </article>
        ))}
      </div>
    </section>
  )
}
