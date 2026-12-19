import Socials from '../components/Socials.jsx'
import { footer, studio } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'

export default function Footer({ links }) {
  return (
    <footer className="footer dk">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <img src="/brand/eleven-mark.webp" alt="11 Studio Media" width="470" height="610" loading="lazy" />
          <div>
            <p style={{ fontWeight: 600, fontSize: 18, letterSpacing: '0.36em', fontStretch: '110%' }}>STUDIO MEDIA</p>
            <p style={{ marginTop: 6, fontSize: 12, letterSpacing: '0.24em', color: 'var(--dk-muted)' }}>{studio.location.toUpperCase()}</p>
          </div>
        </div>
        {isVisible(footer.line) && <p className={`footer-line ${pendingClass(footer.line)}`}>{footer.line.value}</p>}
        <nav aria-label="Footer" className="footer-nav">
          {links.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
          <a href="#contact" style={{ color: 'var(--cobalt-light)' }}>Let’s Talk</a>
        </nav>
      </div>
      <div className="wrap footer-bottom">
        <span>{footer.copyright} · {studio.location}</span>
        {isVisible(studio.legal) && studio.legal.status !== 'ready' && (
          <span className="mono is-pending" style={{ outlineOffset: 4 }}>Pending · {studio.legal.label}</span>
        )}
        {isVisible(studio.socials) && (
          <Socials />
        )}
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
