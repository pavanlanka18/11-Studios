import { why } from '../content/site.js'

export default function Why({ num }) {
  return (
    <section id="why" className="wrap section" aria-labelledby="why-title">
      <div className="head">
        <h2 id="why-title" className="h2">{why.heading}</h2>
        <span className="mono"><span className="tag">{num}</span> · {why.label}</span>
      </div>
      <ol className="approach why">
        {why.items.map((t, i) => (
          <li key={t}>
            <span className="mono tag">✓ {String(i + 1).padStart(2, '0')}</span>
            <h3 className="h3">{t}</h3>
          </li>
        ))}
      </ol>
    </section>
  )
}
