import { about, studio } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

export default function About({ num }) {
  const { body, approach, media } = about
  return (
    <section id="about" className="wrap section" aria-labelledby="about-title">
      <div className="split">
        <div className="side mono">
          <span className="tag">{num} / Marker</span>
          <span>Behind the scenes</span>
          <span>Founded {studio.founded}</span>
        </div>
        <div className="main">
          <h2 id="about-title" className="h2 xl">{about.heading} <span className="accent">{about.highlight}</span></h2>
          {isVisible(body) && (
            <div className={pendingClass(body)}>
              <div className="about-body">{body.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
              <DevFlag item={body} />
            </div>
          )}
          {isVisible(approach) && (
            <div className={pendingClass(approach)} style={{ marginTop: 56 }}>
              <ol className="approach" style={{ marginTop: 0 }}>
                {approach.items.map((a, i) => (
                  <li key={a.title}>
                    <span className="mono tag">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="h3">{a.title}</h3>
                    <p>{a.text}</p>
                  </li>
                ))}
              </ol>
              <DevFlag item={approach} />
            </div>
          )}
          {isVisible(media) && <div className="slot about-media is-pending">Pending · {media.label}</div>}
        </div>
      </div>
    </section>
  )
}
