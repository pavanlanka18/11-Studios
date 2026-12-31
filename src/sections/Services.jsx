import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { services } from '../content/site.js'
import { PageGrid } from './Work.jsx'

const SHOWCASE = { A04: { C: PageGrid, icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' } }

// Button + native modal dialog (focus trap, Esc to close, focus returns to the button). Content mounts only while open.
function Showcase({ id, dark }) {
  const { button, title } = services.showcase[id]
  const { C, icon } = SHOWCASE[id]
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const show = () => { setOpen(true); requestAnimationFrame(() => ref.current?.showModal()) }
  return (
    <>
      <button type="button" className={`btn btn-sm ${dark ? 'btn-hi' : 'btn-ink'}`} aria-haspopup="dialog" onClick={show}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon} /></svg>{button}
      </button>
      {open && createPortal(
        <dialog ref={ref} className="showcase" aria-labelledby={`showcase-${id}`} onClose={() => setOpen(false)}
          onClick={(e) => e.target === ref.current && ref.current.close()}>
          <div className="showcase-inner">
            <div className="showcase-head">
              <h2 id={`showcase-${id}`} className="h2">{title}</h2>
              <button type="button" className="icon-btn" aria-label="Close" onClick={() => ref.current.close()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <C />
          </div>
        </dialog>,
        document.body,
      )}
    </>
  )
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
                {/* Decorative: the card text says it all. */}
                <div className="svc-art"><img src={`/services/${id.toLowerCase()}.webp`} alt="" loading="lazy" decoding="async" /></div>
                <div className="svc-body">
                  <span className="mono num">{id.slice(1)}</span>
                  <h3 id={`svc-${id}`} className="h3">{s.name}</h3>
                  <p>{s.desc}</p>
                  {s.deliverables.length > 0 && (
                    <ul className="chips" aria-label={`${s.name} deliverables`}>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                  )}
                  <div className="svc-actions">
                    {services.showcase[id] && <Showcase id={id} dark={shape.includes('dark')} />}
                    <button type="button" className="link-btn" onClick={() => onChoose({ service: s.name })}>{services.cta} →</button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
