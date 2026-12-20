import { useRef, useState } from 'react'
import { film, pages, projects, services, studio, work } from '../content/site.js'
import { SHOW_PENDING } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

const categoryName = (id) => services.items.find((s) => s.id === id)?.name ?? id

// "Coming soon" stand-ins, drawn with the same components as real content; shown (also live) until real content exists.
// Field shapes for real items are documented in content/site.js. No invented names or numbers here.
const REEL_STUBS = ['A03', 'A04', 'A02', 'A06'].map((category, i) => ({
  slug: `stub-${i}`, title: 'Coming soon', category, oneLine: 'New reel on the way.',
}))
const FILM_STUB = { title: 'Coming soon', category: 'A03', oneLine: 'Our featured film is on the way.' }
const PAGE_STUBS = ['instagram', 'youtube', 'instagram'].map((platform) => ({
  handle: 'Coming soon', platform, followers: '—', growth: 0, growthText: '—', stats: { views: '—', engagement: '—', followers: '—' },
  services: [], idea: 'Results from the pages we manage will appear here, shared with our clients’ permission.',
}))

const PlayIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>

// Only one video plays at a time: any video starting pauses the others.
document.addEventListener('play', (e) => document.querySelectorAll('video').forEach((v) => v !== e.target && v.pause()), true)

// Browsers allow sound only once the visitor has clicked, tapped or pressed a key on the page. Until then a hover
// plays muted, and the first click or tap anywhere turns the sound on for the video that is playing.
// A click on the reel itself is handled by its own toggle (first click there unmutes instead of pausing).
const unmutePlaying = (e) => !e.target.closest?.('.media') && document.querySelectorAll('video').forEach((v) => { if (!v.paused) v.muted = false })
document.addEventListener('pointerdown', unmutePlaying, true)
document.addEventListener('keydown', unmutePlaying, true)

function start(v) {
  v.muted = false
  v.play().catch(() => { v.muted = true; v.play().catch(() => {}) })
}

// Hover plays with sound from where it last paused; leaving or hovering another reel pauses it. Click or tap toggles.
// The play button hides while playing (it stays focusable as the pause control). A stub shows the button only.
function Media({ src, ratio, label, runtime, video, title, big }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const cls = `play-sq${big ? ' big' : ''}`
  const icon = <PlayIcon size={big ? 26 : 22} />

  if (!video) {
    return (
      <div className="media">
        {src
          ? <img src={src} alt="" width={ratio === '9:16' ? 1080 : 1920} height={ratio === '9:16' ? 1920 : 1080} loading="lazy" decoding="async" />
          : <div className="slot">{label}</div>}
        {runtime && <span className="chip">{runtime}</span>}
        <span className={cls} aria-hidden="true">{icon}</span>
      </div>
    )
  }

  const toggle = () => { const v = ref.current; if (v.paused) start(v); else if (v.muted) v.muted = false; else v.pause() }
  const hover = (on) => {
    if (document.documentElement.dataset.motion !== 'on') return
    if (on) start(ref.current); else ref.current.pause()
  }
  return (
    <div className="media" onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)}>
      <video ref={ref} src={video} poster={src} playsInline loop preload="metadata" aria-label={title}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={toggle} />
      {!playing && runtime && <span className="chip">{runtime}</span>}
      <button type="button" className={`${cls}${playing ? ' is-hidden' : ''}`} aria-label={`${playing ? 'Pause' : 'Play'} ${title}`} onClick={toggle}>{icon}</button>
    </div>
  )
}

function Reel({ p }) {
  return (
    <article className="reel-card" id={`reel-${p.slug}`}>
      <Media src={p.thumb} ratio="9:16" label="Reel · 9:16" runtime={p.runtime} video={p.video} title={p.title} />
      <h3 className="h3">{p.title}</h3>
      <p className="mono faint" style={{ margin: 0 }}>{categoryName(p.category)}</p>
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
        <span className="mono faint">{categoryName(f.category)}</span>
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

const RING = 2 * Math.PI * 28
const CHECK = <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>

// Client result card, after the design board's "Results" card: photo, handle, followers, growth ring, stats, what we did, the idea.
// Parts without data are left out.
function PageCard({ p, i }) {
  const reelIndex = projects.findIndex((r) => r.slug === p.reel)
  const yt = p.platform === 'youtube'
  return (
    <article className={`page-card${i === 0 ? ' featured' : ''}`}>
      <div className="page-top">
        {p.photo
          ? <img className="avatar" src={p.photo} alt="" width="56" height="56" loading="lazy" />
          : <div className="avatar empty" aria-hidden="true" />}
        <div className="page-who">
          {p.href
            ? <a className="page-handle" href={p.href} target="_blank" rel="noopener noreferrer">{p.handle}</a>
            : <span className="page-handle">{p.handle}</span>}
          {p.name && <span className="page-name">{p.name}</span>}
          <span className="page-platform">
            <PlatformIcon platform={p.platform} id={`ig-icon-${i}`} />{yt ? 'YouTube' : 'Instagram'}
            {p.followers && <> · <strong>{p.followers}</strong> {yt ? 'subscribers' : 'followers'}</>}
          </span>
        </div>
        {p.growth != null && (
          <div className="ring">
            <div className="ring-dial">
              <svg width="66" height="66" viewBox="0 0 66 66" aria-hidden="true">
                <defs><IgGradient id={`ig-ring-${i}`} /></defs>
                <circle cx="33" cy="33" r="28" fill="none" stroke="#ECEAF3" strokeWidth="7" />
                <circle cx="33" cy="33" r="28" fill="none" stroke={`url(#ig-ring-${i})`} strokeWidth="7" strokeLinecap="round"
                  strokeDasharray={`${(RING * Math.min(p.growth, 100)) / 100} ${RING}`} transform="rotate(-90 33 33)" />
              </svg>
              <span>{p.growthText ?? p.growth}</span>
            </div>
            <span className="ring-label">Growth %</span>
          </div>
        )}
      </div>
      {p.stats && (
        <dl className="page-stats">
          <div><dt>Views</dt><dd>{p.stats.views}</dd></div>
          <div><dt>Engagement rate</dt><dd>{p.stats.engagement}</dd></div>
          <div><dt>Follower growth</dt><dd>{p.stats.followers}</dd></div>
        </dl>
      )}
      {p.services?.length > 0 && (
        <div className="page-box did">
          <p>What we did</p>
          <ul>{p.services.map((s, k) => <li key={k}><span className="tick">{CHECK}</span>{s}</li>)}</ul>
        </div>
      )}
      {p.idea && (
        <div className="page-box idea">
          <p>The idea</p>
          <p>{p.idea}</p>
        </div>
      )}
      {!p.stats && <DevFlag item={{ status: 'pending' }}>Pending · growth, stats, what we did</DevFlag>}
      {p.href && <a className="page-link" href={p.href} target="_blank" rel="noopener noreferrer">View on Instagram →</a>}
      {reelIndex >= 0 && <a className="page-link" href={`#reel-${p.reel}`}>Watch the reel →</a>}
    </article>
  )
}

function Part({ label, pending, children }) {
  return (
    <div className={pending && SHOW_PENDING ? 'is-pending work-part' : 'work-part'}>
      <div className="part-label mono">{label}</div>
      {children}
    </div>
  )
}

// Reels row and pages grid are also shown in the service pop-ups (Services.jsx).
export function ReelRow() {
  const real = projects.length >= work.minimum
  return (
    <>
      {/* Focusable so keyboard users can scroll the row with arrow keys on narrow screens. */}
      <div className="reel-row" tabIndex={0} role="region" aria-label="Reels">
        {(real ? projects : REEL_STUBS).map((p) => <Reel key={p.slug} p={p} />)}
      </div>
      {!real && <DevFlag item={{ status: 'pending' }}>Pending · 3+ real reels</DevFlag>}
    </>
  )
}

export function PageGrid() {
  return (
    <>
      <div className="page-grid">
        {(pages.length ? pages : PAGE_STUBS).map((p, i) => <PageCard key={p.handle + i} p={p} i={i} />)}
      </div>
      {!pages.length && <DevFlag item={{ status: 'pending' }}>Pending · real results, with client permission</DevFlag>}
    </>
  )
}

// Each part shows its real content once it exists, and "Coming soon" frames until then; dev also flags what's missing.
export default function Work() {
  const f = film ?? FILM_STUB

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="head">
          <h2 id="work-title" className="h2">{work.heading} <span className="serif">{work.highlight}</span></h2>
          <a href={studio.socials.items[0].href} target="_blank" rel="noopener noreferrer" className="btn btn-line">{work.instagram} →</a>
        </div>

        <Part label="Reels" pending={projects.length < work.minimum}>
          <ReelRow />
        </Part>

        {f && (
          <Part label="Film" pending={!film}>
            <Film f={f} />
            {!film && <DevFlag item={{ status: 'pending' }}>Pending · one real film</DevFlag>}
          </Part>
        )}
      </div>

      <div className="pages-band">
        <div className="wrap">
          <Part label="Pages we manage" pending={!pages.length}>
            <PageGrid />
          </Part>
        </div>
      </div>
    </section>
  )
}
