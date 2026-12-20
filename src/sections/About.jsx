import { about, studio } from '../content/site.js'
import { isVisible, pendingClass } from '../lib/pending.js'
import DevFlag from '../components/DevFlag.jsx'

export default function About() {
  const { body, approach } = about
  return (
    <section id="about" className="pp" aria-labelledby="about-title">
      <div className="wrap section about">
        <div className="about-head">
          <span className="mono muted">{about.label}</span>
          <h2 id="about-title" className="h2 xl">{about.heading} <span className="serif">{about.highlight}</span></h2>
          <div className="pills mono"><span>{studio.location}</span><span>Est. {studio.founded}</span></div>
        </div>
        {isVisible(body) && (
          <div className={`about-body ${pendingClass(body)}`}>
            {body.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <DevFlag item={body} />
          </div>
        )}
        {isVisible(approach) && (
          <div className={`about-approach ${pendingClass(approach)}`}>
            <ol className="approach">
              {approach.items.map((a, i) => (
                <li key={a.title}>
                  <span className="serif approach-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h3">{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ol>
            <DevFlag item={approach} />
          </div>
        )}
      </div>
    </section>
  )
}
