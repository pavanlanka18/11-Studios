import { about } from '../content/site.js'

export default function About() {
  return (
    <section id="about" className="pp" aria-labelledby="about-title">
      <div className="wrap section about">
        <div className="head-title">
          <p className="mono muted">{about.label}</p>
          <h2 id="about-title" className="h2">{about.heading}<br /><span className="serif">{about.highlight}</span></h2>
        </div>
        <div className="about-body">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="about-founder">
            <p className="h3">{about.founder.name}</p>
            <p>{about.founder.role}</p>
          </div>
        </div>
        <ol className="values">
          {about.values.map((v, i) => (
            <li key={v.title}>
              <span className="serif value-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h3">{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
