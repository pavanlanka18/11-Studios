import { credits } from '../content/site.js'

// Production: rendered only once a real, permitted testimonial exists (App decides).
export default function Credits() {
  const real = credits.testimonials.length > 0
  const items = real ? credits.testimonials : [{ quote: '[A real client quote, used with written permission.]', name: '[Name]', role: '[Role, Company]' }]
  return (
    <section id="credits" className="wrap section" aria-labelledby="credits-title">
      <div className={`credits${real ? '' : ' is-pending'}`}>
        <p className="mono faint">What clients say{real ? '' : ' · Pending · testimonials & logos'}</p>
        <h2 id="credits-title" className="h2">{credits.heading}</h2>
        {items.map((t) => (
          <figure key={t.name}>
            <blockquote className="serif">“{t.quote}”</blockquote>
            <figcaption className="mono faint">{t.name} · {t.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
