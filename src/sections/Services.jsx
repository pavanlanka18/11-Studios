import { services } from '../content/site.js'

const LOGO = '/brand/eleven-mark-120.webp'

// One small picture per service, showing the service at work. Decorative: the card text says it all.
const ART = {
  A01: (
    <div className="art art-search">
      <div className="art-query"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5" /></svg>[your business] near me</div>
      <div className="art-hit">Your brand · yourbrand.in</div>
      <span className="art-line" style={{ width: '80%' }} /><span className="art-line" style={{ width: '64%' }} />
      <div className="art-legend"><span>Visibility</span><span className="hi">▲</span></div>
      <svg viewBox="0 0 200 50" preserveAspectRatio="none" className="art-chart"><polyline points="0,46 30,42 55,44 80,34 110,30 140,18 170,14 200,3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
    </div>
  ),
  A02: (
    <div className="art art-grid">
      <span className="ring r1" /><span className="ring r2" /><span className="axis x" /><span className="axis y" />
      <span className="art-tile"><img src={LOGO} alt="" width="35" height="46" loading="lazy" /></span>
      <span className="swatches"><i /><i /><i /></span>
    </div>
  ),
  A03: (
    <div className="art art-video">
      <span className="art-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
      <div className="art-scrub"><span>0:12</span><span className="bar"><i /></span><span>0:30</span></div>
    </div>
  ),
  A04: (
    <div className="art art-phone">
      <div className="art-profile"><span className="avatar-ring"><img src={LOGO} alt="" width="15" height="20" loading="lazy" /></span>[yourbrand]</div>
      <div className="art-feed">{Array.from({ length: 9 }, (_, i) => <span key={i} />)}</div>
      <span className="art-ping"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" /></svg>New follower</span>
    </div>
  ),
  A05: (
    <div className="art art-site">
      <div className="art-chrome"><i /><i /><i /></div>
      <div className="art-page"><span className="art-line dark" style={{ width: '70%' }} /><span className="art-line" style={{ width: '90%' }} /><span className="art-line" style={{ width: '60%' }} /><span className="art-enquire">Enquire now</span></div>
    </div>
  ),
  A06: (
    <div className="art art-ads">
      <div className="ad ad-google"><span><b>Sponsored</b> · yourbrand.in</span><strong>[Your Brand] · [Your offer] in Visakhapatnam</strong><span className="sub">[Why customers choose you]</span><span className="src">Google Ads</span></div>
      <div className="ad ad-meta"><span className="who"><i /><b>[Your Brand]</b> · Sponsored</span><span className="creative">[Your offer]</span><span className="foot"><span>Meta Ads</span><span className="more">Learn more</span></span></div>
    </div>
  ),
}

// Bento order and shape: wide search, tall social, branding, video, wide ads, website.
const LAYOUT = [['A01', 'wide light'], ['A04', 'tall dark'], ['A02', 'light'], ['A03', 'light'], ['A06', 'wide yellow'], ['A05', 'light']]

export default function Services({ onChoose }) {
  return (
    <section id="services" className="pp" aria-labelledby="services-title">
      <div className="wrap section">
        <div className="head">
          <div className="head-title">
            <span className="mono muted">{services.label}</span>
            <h2 id="services-title" className="h2">{services.heading} <span className="serif">{services.highlight}</span></h2>
          </div>
          <p className="head-note muted">{services.intro}</p>
        </div>
        <div className="bento">
          {LAYOUT.map(([id, shape]) => {
            const s = services.items.find((x) => x.id === id)
            return (
              <article key={id} className={`svc ${shape}`} aria-labelledby={`svc-${id}`}>
                <div className="svc-art" aria-hidden="true">{ART[id]}</div>
                <div className="svc-body">
                  <span className="mono num">{id.slice(1)}</span>
                  <h3 id={`svc-${id}`} className="h3">{s.name}</h3>
                  <p>{s.desc}</p>
                  {s.deliverables.length > 0 && (
                    <ul className="chips" aria-label={`${s.name} deliverables`}>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                  )}
                  <button type="button" className="link-btn" onClick={() => onChoose({ service: s.name })}>{services.cta} →</button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
