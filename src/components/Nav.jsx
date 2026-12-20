import { useEffect, useRef, useState } from 'react'
import { applyMotion, initialMotion } from '../lib/motion.js'

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    // A section is active while it crosses the middle of the viewport.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setActive((a) => (e.isIntersecting ? e.target.id : a === e.target.id ? null : a))),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids.join()])
  return active
}

function MotionToggle() {
  const [motion, setMotion] = useState(initialMotion)
  useEffect(() => applyMotion(motion), [])
  const toggle = () => { const next = motion === 'on' ? 'off' : 'on'; setMotion(next); applyMotion(next, true) }
  return (
    <button type="button" className="icon-btn motion-btn" onClick={toggle} aria-label={motion === 'on' ? 'Reduce motion' : 'Enable motion'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        {motion === 'on' ? <path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2" /> : <path d="M3 12h18" />}
      </svg>
    </button>
  )
}

function Brand({ onClick }) {
  return (
    <a href="#top" className="brand" aria-label="11 Studio Media, back to top" onClick={onClick}>
      <img src="/brand/eleven-mark-120.webp" alt="" width="92" height="120" />
      <span className="wordmark" aria-hidden="true">11 Studio Media</span>
    </a>
  )
}

export default function Nav({ links }) {
  const active = useActiveSection(links.map((l) => l.id))
  const menu = useRef(null)
  const close = () => menu.current?.close()

  return (
    <header className="nav">
      <nav aria-label="Main" className="wrap nav-bar">
        <Brand />
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>{l.label}</a>
          ))}
        </div>
        <MotionToggle />
        <a href="#contact" className="btn btn-hi nav-cta">Let’s Work Together<span aria-hidden="true">→</span></a>
        <button type="button" className="icon-btn menu-btn" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </nav>

      {/* Native modal dialog: traps focus, closes on Esc and returns focus to the menu button. */}
      <dialog ref={menu} className="mobile-menu" aria-label="Menu">
        <div className="wrap nav-bar">
          <Brand onClick={close} />
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <ul>
          {[...links, { id: 'contact', label: 'Let’s Work Together' }].map((l) => (
            <li key={l.id}><a href={`#${l.id}`} onClick={close}>{l.label}</a></li>
          ))}
        </ul>
      </dialog>
    </header>
  )
}
