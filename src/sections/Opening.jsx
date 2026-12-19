import { useEffect, useRef } from 'react'
import { hero, studio } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'
import { formatTimecode } from '../lib/timecode.js'

const RUNTIME = 209 // seconds the whole page "plays" for; matches the end card's TC 00:03:29:00
const LABELS = [0, 1, 2, 3, 4, 5, 6].map((i) => formatTimecode(i * 32))
const TICKS = Array.from({ length: 97 }, (_, i) => (i % 16 === 0 ? 22 : i % 4 === 0 ? 12 : 6))

// Page scroll drives the playhead and timecode: direct manipulation, so it stays on with reduced motion.
function useScrub() {
  const playhead = useRef(null)
  const tc = useRef(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - innerHeight
      const p = max > 0 ? Math.min(1, scrollY / max) : 0
      if (playhead.current) playhead.current.style.left = `${p * 100}%`
      if (tc.current) tc.current.textContent = `TC ${formatTimecode(p * RUNTIME)}`
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [])
  return { playhead, tc }
}

export default function Opening() {
  const { playhead, tc } = useScrub()
  return (
    <section id="opening" className="dk" aria-labelledby="opening-title">
      <div className="wrap">
        <div className="slate mono">
          <span>Prod · {studio.name}</span>
          <span>Scene 01 · Opening</span>
          <span>{studio.location}</span>
          <span className="tag" ref={tc} aria-hidden="true">TC 00:00:00:00</span>
        </div>

        <div className="hero">
          <div className="hero-copy">
            <p className="mono" style={{ margin: 0, fontSize: 13 }}>{hero.eyebrow}</p>
            <h1 id="opening-title" className="display">
              {hero.headline} <span className="band">{hero.highlight}</span>
            </h1>
            <p className="lede">{hero.support}</p>
            <div className="hero-ctas">
              <a href="#contact" className="btn btn-primary">{hero.primaryCta}</a>
              {isVisible(hero.showreelCta) && (
                // shortcut: no video overlay yet; build VideoOverlay when showreel.mp4 arrives.
                <button type="button" className={`btn btn-line ${pendingClass(hero.showreelCta)}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
                  {hero.showreelCta.label}
                </button>
              )}
            </div>
          </div>
          {/* Flat stand-in for the 3D chrome 11; swap for the Three.js stage once the vector logo exists. */}
          <div className="hero-mark">
            <span className="mark-shine">
              <img src="/brand/eleven-mark.webp" alt="" width="470" height="610" fetchPriority="high" />
            </span>
          </div>
        </div>

        <div className="ruler" aria-hidden="true">
          <div className="ruler-labels">{LABELS.map((l) => <span key={l}>{l}</span>)}</div>
          <div className="ticks">{TICKS.map((h, i) => <span key={i} style={{ height: h }} />)}</div>
          <div className="playhead" ref={playhead} />
          <div className="ruler-foot mono">
            <span><span className="cue-arrow">↓</span> {hero.scrollCue}</span>
            <span><span className="tag">{hero.trackBar[0]}</span> · {hero.trackBar.slice(1).join(' · ')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
