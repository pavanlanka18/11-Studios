import { credits } from '../content/site.js'

// Production: rendered only once a real, permitted testimonial exists (App decides).
export default function Credits({ num }) {
  const real = credits.testimonials.length > 0
  const items = real ? credits.testimonials : [{ quote: '[A real client quote, used with written permission.]', name: '[Name]', role: '[Role, Company]' }]
  return (
    <section id="credits" className="wrap section" aria-labelledby="credits-title">
      <div className={`credits${real ? '' : ' is-pending'}`}>
        <p className="mono" style={{ margin: 0 }}><span className="tag">{num}</span> · The credits{real ? '' : ' · Pending · testimonials & logos'}</p>
        <h2 id="credits-title" className="h2" style={{ marginTop: 20 }}>{credits.heading}</h2>
        {items.map((t) => (
          <figure key={t.name} style={{ margin: 0 }}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption className="mono" style={{ marginTop: 16 }}>{t.name} · {t.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
