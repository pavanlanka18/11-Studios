import { projects, services, work } from '../content/site.js'
import DevFlag from '../components/DevFlag.jsx'

const categoryName = (id) => services.items.find((s) => s.id === id)?.name ?? id
const code = (i) => `R${String(i + 1).padStart(2, '0')}`

function Reel({ p, i }) {
  return (
    <article className="reel-card">
      <img src={p.thumb} alt="" width="1080" height="1920" loading="lazy" decoding="async" />
      <p className="mono reel-meta"><span className="tag">{code(i)}</span>{p.runtime ? <span>{p.runtime}</span> : null}</p>
      <h3 className="h3">{p.title}</h3>
      <p className="mono" style={{ margin: 0 }}>{categoryName(p.category)}</p>
      <p className="muted" style={{ margin: 0 }}>{p.client ? `${p.client} · ` : ''}{p.oneLine}</p>
      {/* shortcut: case-study pages (?project=slug) come with the first real projects. */}
    </article>
  )
}

function Placeholder({ i }) {
  return (
    <article className="reel-card">
      <div className="slot">Reel · 9:16</div>
      <p className="mono reel-meta"><span className="tag">{code(i)}</span><span>[0:30]</span></p>
      <h3 className="h3">[Project title]</h3>
      <p className="muted" style={{ margin: 0 }}>[Client] · [One line, 20 words max.]</p>
    </article>
  )
}

// Production: renders only when the owner has supplied at least work.minimum real projects (App decides).
export default function Work({ num }) {
  const real = projects.length >= work.minimum
  return (
    <section id="work" className="wrap section" aria-labelledby="work-title">
      <div className={real ? '' : 'is-pending'}>
        <div className="head ruled">
          <h2 id="work-title" className="h2">{work.heading}</h2>
          <span className="mono"><span className="tag">{num} / V2</span>{real ? '' : ' · Pending · 3+ real reels'}</span>
        </div>
        {/* Focusable so keyboard users can scroll the row with arrow keys on narrow screens. */}
        <div className="reel-row" tabIndex={0} role="region" aria-label="Reels">
          {real ? projects.map((p, i) => <Reel key={p.slug} p={p} i={i} />) : [0, 1, 2, 3].map((i) => <Placeholder key={i} i={i} />)}
        </div>
        {!real && <DevFlag item={{ status: 'pending' }}>Pending · real projects only, never sample stills</DevFlag>}
      </div>
    </section>
  )
}
