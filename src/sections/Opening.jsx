import { useEffect, useRef } from 'react'
import { hero, services } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'

const Headline = () => <>{hero.lead} <span className="serif">{hero.highlight}</span> {hero.tail}</>

// The lit copy of the headline is clipped to a circle at --x/--y; pointer moves write those vars directly (no re-render).
function useSpotlight() {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    let frame = 0
    let pos = null
    const paint = () => { frame = 0; el.style.setProperty('--x', `${pos[0]}px`); el.style.setProperty('--y', `${pos[1]}px`); el.classList.add('is-live') }
    const move = (e) => {
      const r = el.getBoundingClientRect()
      pos = [e.clientX - r.left, e.clientY - r.top]
      frame ||= requestAnimationFrame(paint)
    }
    const leave = () => { cancelAnimationFrame(frame); frame = 0; el.style.removeProperty('--x'); el.style.removeProperty('--y'); el.classList.remove('is-live') }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame) }
  }, [])
  return box
}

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
  const spot = useSpotlight()
  return (
    <>
      <section id="opening" className="hero wrap" aria-labelledby="opening-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="spot-box" ref={spot}>
              <h1 id="opening-title" className="hero-title"><Headline /></h1>
              <p className="hero-title spot-lit" aria-hidden="true"><Headline /></p>
            </div>
            <div className="hero-foot">
              <div className="hero-intro">
                <p className="serif tagline">{hero.tagline}</p>
                <p className="muted">{hero.intro}</p>
              </div>
              <div className="ctas">
                <a href="#services" className="btn btn-light">{hero.primaryCta}</a>
                <a href="#contact" className="btn btn-line">{hero.secondaryCta}</a>
                {isVisible(hero.showreelCta) && (
                  // shortcut: no video overlay yet; build one when showreel.mp4 arrives.
                  <button type="button" className={`btn btn-line ${pendingClass(hero.showreelCta)}`}>{hero.showreelCta.label}</button>
                )}
              </div>
            </div>
          </div>
          <div className="hero-mark" aria-hidden="true">
            <img src="/brand/eleven-mark.webp" alt="" width="470" height="610" fetchPriority="high" />
          </div>
        </div>
        <div className="hero-meta mono">
          {hero.meta.map((m) => <span key={m}>{m}</span>)}
          <span className="hover-only">{hero.hint}</span>
        </div>
      </section>

      <div className="tapes" aria-hidden="true">
        <Tape className="tape-a" items={services.items.map((s) => s.name)} sep="///" />
        <Tape className="tape-b serif" items={hero.tape} sep="✕" />
      </div>
    </>
  )
}
