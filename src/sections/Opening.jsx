import { hero, services } from '../content/site.js'

function Tape({ items, className, sep }) {
  const row = [...items, ...items, ...items, ...items]
  return (
    <div className={`tape ${className}`}>
      <div className="tape-row">
        {/* Two identical halves so the loop is seamless at -50%. */}
        {[0, 1].map((half) => row.map((t, i) => <span key={`${half}-${i}`}>{t}<i>{sep}</i></span>))}
      </div>
    </div>
  )
}

export default function Opening() {
  return (
    <>
      <section id="opening" className="hero wrap" aria-labelledby="opening-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="mono hi">{hero.label}</p>
            <h1 id="opening-title" className="hero-title">{hero.lines.map((l) => <span key={l}>{l} </span>)}<span className="hi">{hero.highlight}</span></h1>
            <p className="hero-intro muted">{hero.intro}</p>
            <div className="ctas">
              <a href="#contact" className="btn btn-hi">{hero.primaryCta} <span aria-hidden="true">→</span></a>
              <a href="#services" className="btn btn-line">{hero.secondaryCta}</a>
            </div>
          </div>
          <img className="hero-img" src="/brand/hero-poster.webp" alt="11 Studio Creative Media sign in metal letters: digital marketing, branding, advertising" width="916" height="1064" fetchPriority="high" />
        </div>
        <div className="hero-meta mono">
          {hero.meta.map((m) => <span key={m}>{m}</span>)}
        </div>
      </section>

      <div className="tapes" aria-hidden="true">
        <Tape className="tape-a" items={services.items.map((s) => s.name)} sep="///" />
        <Tape className="tape-b serif" items={hero.tape} sep="✕" />
      </div>
    </>
  )
}
