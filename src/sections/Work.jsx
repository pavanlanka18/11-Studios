import { film, pages, projects, services, work } from '../content/site.js'
import { SHOW_PENDING } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

const categoryName = (id) => services.items.find((s) => s.id === id)?.name ?? id
const code = (prefix, i) => `${prefix}${String(i + 1).padStart(2, '0')}`

// Dev-only stand-ins, drawn with the same components as real content.
const REEL_STUBS = ['A01', 'A03', 'A04', 'A06'].map((category, i) => ({
  slug: `stub-${i}`, title: '[Project title]', category, runtime: '[0:30]', client: '[Client]', oneLine: '[One line, 20 words max.]',
}))
const FILM_STUB = { title: '[Film title]', category: 'A01', runtime: '[MM:SS]', client: '[Client]', oneLine: '[One line about the film, 20 words max.]' }
const PAGE_STUBS = ['instagram', 'youtube', 'instagram'].map((platform, i) => ({
  stub: true, handle: `@[${i === 2 ? 'brand' : 'creator'}.handle]`, platform, audience: platform === 'youtube' ? '[0.0M] subscribers' : '[000K] followers',
  growth: 80 - i * 8, growthText: '[00]', stats: { views: '[0.0M]', engagement: '[0.0%]', followers: '[+00K]' },
  services: ['[Service delivered]', '[Service delivered]'], idea: '[One or two sentences on the concept behind the reel, in plain words.]',
}))

const PlayIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>

// Opens the mp4 in the browser's own player until the in-page player is built; a stub shows the square only.
function Play({ video, label, big }) {
  const cls = `play-sq${big ? ' big' : ''}`
  if (!video) return <span className={cls} aria-hidden="true"><PlayIcon size={big ? 26 : 22} /></span>
  return <a className={cls} href={video} target="_blank" rel="noopener" aria-label={label}><PlayIcon size={big ? 26 : 22} /></a>
}

function Media({ src, ratio, label, runtime, video, title, big }) {
  return (
    <div className="media">
      {src
        ? <img src={src} alt="" width={ratio === '9:16' ? 1080 : 1920} height={ratio === '9:16' ? 1920 : 1080} loading="lazy" decoding="async" />
        : <div className="slot">{label}</div>}
      {runtime && <span className="chip">{runtime}</span>}
      <Play video={video} label={`Play ${title}`} big={big} />
    </div>
  )
}

function Reel({ p, i }) {
  return (
    <article className="reel-card" id={`reel-${p.slug}`}>
      <Media src={p.thumb} ratio="9:16" label="Reel · 9:16" runtime={p.runtime} video={p.video} title={p.title} />
      <p className="mono reel-meta"><span className="tag">{code('R', i)}</span><span>{p.category}</span></p>
      <h3 className="h3">{p.title}</h3>
      <p className="mono" style={{ margin: 0 }}>{categoryName(p.category)}</p>
      <p className="muted" style={{ margin: 0 }}>{p.client ? `${p.client} · ` : ''}{p.oneLine}</p>
    </article>
  )
}

function Film({ f }) {
  return (
    <article className="film">
      <Media src={f.poster} ratio="16:9" label="Film · 16:9" runtime={f.runtime} video={f.video} title={f.title} big />
      <div className="film-head">
        <h3 className="h3">{f.title}</h3>
        <span className="mono"><span className="tag">F01</span> · {f.category} · {categoryName(f.category)}</span>
      </div>
      <p className="muted" style={{ margin: 0 }}>{f.client ? `${f.client} · ` : ''}{f.oneLine}</p>
    </article>
  )
}

// Instagram's brand gradient, used for the growth ring and the Instagram mark.
function IgGradient({ id }) {
  return (
    <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stopColor="#FEDA75" /><stop offset="0.3" stopColor="#FA7E1E" /><stop offset="0.6" stopColor="#D62976" />
      <stop offset="0.85" stopColor="#962FBF" /><stop offset="1" stopColor="#4F5BD5" />
    </linearGradient>
  )
}

function PlatformIcon({ platform, id }) {
  if (platform === 'youtube') {
    return <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="3" fill="#FF0000" /><path d="M10 9.5v5l4.5-2.5z" fill="#fff" /></svg>
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={`url(#${id})`} strokeWidth="2" aria-hidden="true">
      <defs><IgGradient id={id} /></defs>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="#962FBF" />
    </svg>
  )
}

const RING = 2 * Math.PI * 27

function PageCard({ p, i }) {
  const reelIndex = projects.findIndex((r) => r.slug === p.reel)
  return (
    <article className={`page-card${i === 0 ? ' featured' : ''}`}>
      <div className="page-top">
        {p.photo ? <img className="avatar" src={p.photo} alt="" width="56" height="56" loading="lazy" /> : <div className="avatar slot">Photo</div>}
        <div className="page-who">
          <span className="page-handle">{p.handle}</span>
          <span className="page-platform"><PlatformIcon platform={p.platform} id={`ig-icon-${i}`} />{p.platform === 'youtube' ? 'YouTube' : 'Instagram'}</span>
          <strong>{p.audience}</strong>
        </div>
        <div className="ring">
          <div className="ring-dial">
            <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
              <defs><IgGradient id={`ig-ring-${i}`} /></defs>
              <circle cx="32" cy="32" r="27" fill="none" stroke="var(--dk-line)" strokeWidth="6" />
              <circle cx="32" cy="32" r="27" fill="none" stroke={`url(#ig-ring-${i})`} strokeWidth="6" strokeLinecap="round"
                strokeDasharray={`${(RING * Math.min(p.growth, 100)) / 100} ${RING}`} transform="rotate(-90 32 32)" />
            </svg>
            <span>{p.growthText ?? p.growth}</span>
          </div>
          <span className="ring-label">Growth %</span>
        </div>
      </div>
      <dl className="page-stats">
        <div><dt>Views</dt><dd>{p.stats.views}</dd></div>
        <div><dt>Engagement rate</dt><dd>{p.stats.engagement}</dd></div>
        <div><dt>Follower growth</dt><dd>{p.stats.followers}</dd></div>
      </dl>
      <div className="page-box">
        <p className="mono">What we did</p>
        <ul>
          {p.services.map((s, k) => (
            <li key={k}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{s}</li>
          ))}
        </ul>
      </div>
      <div className="page-box idea">
        <p className="mono">The idea</p>
        <p>{p.idea}</p>
      </div>
      {(reelIndex >= 0 || p.stub) && (
        <a className="page-link" href={reelIndex >= 0 ? `#reel-${p.reel}` : '#work'}>
          <span className="tag">{code('R', reelIndex >= 0 ? reelIndex : i)}</span> Watch the reel →
        </a>
      )}
    </article>
  )
}

function Part({ n, label, pending, children }) {
  return (
    <div className={pending ? 'is-pending work-part' : 'work-part'}>
      <div className="part-label mono"><span className="tag">V2.{n}</span><span>{label}</span></div>
      {children}
    </div>
  )
}

// Production shows each part only once its real content exists (App hides the section when none does); dev shows stubs.
export default function Work({ num }) {
  const realReels = projects.length >= work.minimum
  const reels = realReels ? projects : SHOW_PENDING ? REEL_STUBS : []
  const f = film ?? (SHOW_PENDING ? FILM_STUB : null)
  const cards = pages.length ? pages : SHOW_PENDING ? PAGE_STUBS : []

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="head ruled">
          <h2 id="work-title" className="h2">{work.heading}</h2>
          <span className="mono"><span className="tag">{num} / V2</span> · Reels · Film · Pages</span>
        </div>

        {reels.length > 0 && (
          <Part n={1} label="Reels · 9:16" pending={!realReels}>
            {/* Focusable so keyboard users can scroll the row with arrow keys on narrow screens. */}
            <div className="reel-row" tabIndex={0} role="region" aria-label="Reels">
              {reels.map((p, i) => <Reel key={p.slug} p={p} i={i} />)}
            </div>
            {!realReels && <DevFlag item={{ status: 'pending' }}>Pending · 3+ real reels</DevFlag>}
          </Part>
        )}

        {f && (
          <Part n={2} label="Film · 16:9" pending={!film}>
            <Film f={f} />
            {!film && <DevFlag item={{ status: 'pending' }}>Pending · one real film</DevFlag>}
          </Part>
        )}
      </div>

      {cards.length > 0 && (
        <div className="pages-band dk">
          <div className="wrap">
            <Part n={3} label="Pages we manage" pending={!pages.length}>
              <div className="page-grid">
                {cards.map((p, i) => <PageCard key={p.handle + i} p={p} i={i} />)}
              </div>
              {!pages.length && <DevFlag item={{ status: 'pending' }}>Pending · real results, with client permission</DevFlag>}
            </Part>
          </div>
        </div>
      )}
    </section>
  )
}
