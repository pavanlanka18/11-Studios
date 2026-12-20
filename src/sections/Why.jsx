import { why } from '../content/site.js'

export default function Why() {
  return (
    <section id="why" className="wrap section" aria-labelledby="why-title">
      <div className="head">
        <h2 id="why-title" className="h2">{why.lead} <span className="serif hi">{why.highlight}</span></h2>
        <span className="mono faint">{why.label}</span>
      </div>
      <ol className="why-list">
        {why.items.map((t, i) => (
          <li key={t}><span className="serif why-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span className="why-t">{t}</span></li>
        ))}
      </ol>
    </section>
  )
}
