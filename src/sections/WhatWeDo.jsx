import { Fragment } from 'react'
import { whatWeDo as w } from '../content/site.js'

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="wrap section" aria-labelledby="wwd-title">
      <span className="mono muted">{w.label}</span>
      <h2 id="wwd-title" className="statement">
        {w.lead} <span className="serif hi">{w.highlight}</span> <span className="dim">{w.body.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="word">{word}</span></Fragment>)}</span>
      </h2>
      <p className="equation" aria-label={`${w.ingredients.join(' plus ')} equals ${w.result}`}>
        {w.ingredients.map((t, i) => (
          <span key={t} className="eq-term" aria-hidden="true">
            {i > 0 && <span className="serif hi eq-sign">+</span>}
            <span className="chip-lg">{t}</span>
          </span>
        ))}
        <span className="eq-term" aria-hidden="true">
          <span className="serif hi eq-sign">=</span>
          <span className="chip-lg solid">{w.result}</span>
        </span>
      </p>
      <ol className="goals">
        {w.goals.map((g, i) => (
          <li key={g}><span className="mono hi">{String(i + 1).padStart(2, '0')}</span>{g}</li>
        ))}
      </ol>
    </section>
  )
}
