import { hero, why } from '../content/site.js'

// One icon per reason, in the order of why.items.
const ICONS = [
  'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
  'M3 11l9-7 9 7M5 10v10h14V10M9 20v-5h6v5',
  'M3 8h3l2-3h8l2 3h3v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  'M3 20h18M5 16l5-5 4 3 6-7M15 7h5v5',
  'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4',
]
const TICKS = Array.from({ length: 61 }, (_, i) => (i % 10 === 0 ? 22 : i % 5 === 0 ? 14 : 7))
const code = (i) => `W${String(i + 1).padStart(2, '0')}`

export default function Why({ num }) {
  return (
    <section id="why" className="why-band dk" aria-labelledby="why-title">
      <div className="wrap">
        <div className="head ruled">
          <h2 id="why-title" className="h2">{why.lead} <span className="band">{why.highlight}</span></h2>
          <span className="mono"><span className="tag">{num}</span> · {why.label}</span>
        </div>
        <div className="bento">
          {/* Logo lockup, after the owner's sign: mark, wordmark, divider, sub line, focus tags. */}
          <div className="why-brand" role="img" aria-label={`11 ${why.lockup.word} ${why.lockup.sub}. ${hero.eyebrow}`}>
            <img src="/brand/eleven-mark.webp" alt="" width="470" height="610" loading="lazy" />
            <span className="lk-word">{why.lockup.word}</span>
            <span className="lk-rule"><i /></span>
            <span className="lk-sub">{why.lockup.sub}</span>
            <span className="lk-tags">{hero.eyebrow.split('|').map((t) => <span key={t}>{t.trim()}</span>)}</span>
          </div>
          {why.items.map((t, i) => (
            <article key={t} className="why-card">
              <div className="why-card-top">
                <span className="why-icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[i]} /></svg>
                </span>
                <span className="mono tag">{code(i)}</span>
              </div>
              <h3 className="h3">{t}</h3>
            </article>
          ))}
        </div>
        <div className="why-strip" aria-hidden="true">
          <div className="ticks">{TICKS.map((h, i) => <span key={i} style={{ height: h }} />)}</div>
          <div className="why-strip-labels mono">{why.items.map((t, i) => <span key={t}>{code(i)}</span>)}<span>End</span></div>
        </div>
      </div>
    </section>
  )
}
