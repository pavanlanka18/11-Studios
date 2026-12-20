import Socials from '../components/Socials.jsx'
import { footer, hero, studio } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'

const [t1, t2, t3] = hero.tagline.split('. ')

export default function Footer({ links }) {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <img src="/brand/eleven-mark.webp" alt="11 Studio Media" width="470" height="610" loading="lazy" />
          <p className="serif">{t1}. {t2}. <span className="hi">{t3}</span></p>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <a href="#what-we-do">What We Do</a>
          {links.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
          <a href="#contact">Contact</a>
        </nav>
      </div>
      {isVisible(footer.line) && <p className={`wrap footer-line ${pendingClass(footer.line)}`}>{footer.line.value}</p>}
      <div className="wrap">
        <div className="footer-bottom mono">
          <span>{footer.copyright}</span>
          {isVisible(studio.legal) && studio.legal.status !== 'ready' && <span className="is-pending">Pending · {studio.legal.label}</span>}
          {isVisible(studio.socials) && <Socials />}
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
