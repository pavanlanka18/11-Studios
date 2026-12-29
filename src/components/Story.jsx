import { useEffect, useRef, useState } from 'react'

const HOLD_MS = 250

// Instagram-story style player: one bar per reel, tap right for next, left for previous, hold to pause, auto-advance.
// Native modal dialog: traps focus, closes on Esc or Android back, returns focus to the reel that opened it.
export default function Story({ reels, first, start, onClose }) {
  const dialog = useRef(null)
  const video = useRef(null)
  const pressed = useRef(0)
  const [index, setIndex] = useState(first)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const reel = reels[index]

  useEffect(() => { if (!dialog.current.open) dialog.current.showModal() }, [])
  // One video element for all reels: iOS keeps sound allowed on an element the visitor has already started.
  useEffect(() => { start(video.current) }, [index, start])

  const close = () => dialog.current.close()
  const go = (step) => {
    const next = index + step
    if (next >= reels.length) return close()
    setProgress(0)
    if (next < 0) { video.current.currentTime = 0; return }
    setIndex(next)
  }
  const press = () => { pressed.current = Date.now(); video.current.pause() }
  const release = () => { if (video.current?.paused && pressed.current) start(video.current) }
  // Keyboard clicks have no press before them, so they always count as a tap.
  const tap = (step) => {
    const held = pressed.current && Date.now() - pressed.current > HOLD_MS
    pressed.current = 0
    if (!held) go(step)
  }
  const zone = (step) => ({
    onPointerDown: press, onPointerUp: release, onPointerCancel: release, onClick: () => tap(step),
    onContextMenu: (e) => e.preventDefault(),
  })
  const onKeyDown = (e) => { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1) }

  return (
    <dialog ref={dialog} className="story" aria-label="Reels" onClose={onClose} onKeyDown={onKeyDown}
      onClick={(e) => e.target === dialog.current && close()}>
      <div className="story-stage">
        <video ref={video} src={reel.video} poster={reel.thumb} playsInline aria-label={reel.title}
          onTimeUpdate={(e) => setProgress(e.target.currentTime / e.target.duration || 0)}
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onEnded={() => go(1)} />
        <button type="button" className="story-zone prev" aria-label="Previous reel" {...zone(-1)} />
        <button type="button" className="story-zone next" aria-label="Next reel" {...zone(1)} />
        <div className="story-top">
          <div className="story-bars" aria-hidden="true">
            {reels.map((r, i) => <span key={r.slug}><i style={{ transform: `scaleX(${i < index ? 1 : i === index ? progress : 0})` }} /></span>)}
          </div>
          <div className="story-head">
            <img src="/brand/eleven-mark-120.webp" alt="" width="92" height="120" />
            <strong>11 Studio Media</strong>
            <button type="button" aria-label={paused ? 'Play' : 'Pause'} onClick={() => (video.current.paused ? start(video.current) : video.current.pause())}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} /></svg>
            </button>
            <button type="button" aria-label="Close" onClick={close}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>
        <div className="story-caption" aria-live="polite">
          <p className="h3">{reel.title}</p>
          {reel.client && <p>{reel.client}</p>}
        </div>
      </div>
    </dialog>
  )
}
