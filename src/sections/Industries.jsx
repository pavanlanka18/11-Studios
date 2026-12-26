import { industries } from '../content/site.js'

const photo = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&ar=4:5&q=70&w=${w}`

export default function Industries({ onChoose }) {
  return (
    <section id="industries" className="wrap section" aria-labelledby="industries-title">
      <div className="head">
        <div className="head-title">
          <p className="mono faint">{industries.label}</p>
          <h2 id="industries-title" className="h2">{industries.heading}<br /><span className="serif hi">{industries.highlight}</span></h2>
        </div>
        <p className="head-note muted">{industries.intro}</p>
      </div>
      <ul className="ind-grid">
        {industries.items.map(({ name, photo: id }) => (
          <li key={name} className="ind">
            <img src={photo(id, 640)} srcSet={[320, 640, 960].map((w) => `${photo(id, w)} ${w}w`).join(', ')}
              sizes="(max-width: 560px) 92vw, (max-width: 1050px) 46vw, 310px" width="640" height="800" alt="" loading="lazy" decoding="async" />
            <div className="ind-body">
              <h3 className="h3">{name}</h3>
              <button type="button" className="ind-cta" onClick={() => onChoose({ industry: name })}>
                <span>{industries.cta}<span className="sr-only"> for {name}</span></span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="ind-foot">
        <p className="h2">{industries.closing} <span className="serif hi">{industries.closingHighlight}</span></p>
        <a href="#contact" className="btn btn-hi">{industries.closingCta} <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}
