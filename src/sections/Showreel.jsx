import { showreel } from '../content/site.js'
import { pendingClass } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

// Only rendered in dev until showreel.mp4, its poster and runtime exist.
export default function Showreel({ num }) {
  return (
    <section id="showreel" className="wrap section" aria-labelledby="showreel-title">
      <div className={`split ${pendingClass(showreel)}`}>
        <div className="side mono">
          <span className="tag">{num} / V1</span>
          <span>{showreel.label}</span>
          <span>Runtime [MM:SS]</span>
          <DevFlag item={showreel}>Pending · showreel.mp4</DevFlag>
        </div>
        <div className="main">
          <h2 id="showreel-title" className="h2">{showreel.line}</h2>
          <div className="reel">
            <div className="slot">Showreel poster · 1920×1080</div>
            <button type="button" className="reel-play" aria-label="Play showreel">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
