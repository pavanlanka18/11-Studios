import { useState } from 'react'
import { credits, faq } from './content/site.js'
import { SHOW_PENDING, isVisible } from './lib/pending.js'
import Nav from './components/Nav.jsx'
import Opening from './sections/Opening.jsx'
import WhatWeDo from './sections/WhatWeDo.jsx'
import Services from './sections/Services.jsx'
import Why from './sections/Why.jsx'
import Pipeline from './sections/Pipeline.jsx'
import Work from './sections/Work.jsx'
import About from './sections/About.jsx'
import Credits from './sections/Credits.jsx'
import Pricing from './sections/Pricing.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

// Sections without ready content are dropped (with their nav link).
const SECTIONS = [
  { id: 'what-we-do', C: WhatWeDo, show: true },
  { id: 'services', C: Services, show: true, nav: 'Services' },
  { id: 'why', C: Why, show: true, nav: 'Why us' },
  { id: 'process', C: Pipeline, show: true, nav: 'Process' },
  { id: 'work', C: Work, show: true },
  { id: 'about', C: About, show: true },
  { id: 'credits', C: Credits, show: credits.testimonials.length > 0 || SHOW_PENDING },
  { id: 'pricing', C: Pricing, show: true, nav: 'Pricing' },
  { id: 'faq', C: Faq, show: faq.items.some(isVisible), nav: 'FAQ' },
].filter((s) => s.show)

const NAV_LINKS = SECTIONS.filter((s) => s.nav).map((s) => ({ id: s.id, label: s.nav }))

export default function App() {
  // { service?, package?, at } set by "Discuss This Service" / "Choose …"; `at` makes repeat clicks re-run.
  const [preset, setPreset] = useState(null)
  const onChoose = (p) => setPreset({ ...p, at: Date.now() })

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Nav links={NAV_LINKS} />
      <main id="main" tabIndex={-1}>
        <Opening />
        {SECTIONS.map(({ id, C }) => <C key={id} onChoose={onChoose} />)}
        <Contact preset={preset} />
      </main>
      <Footer links={NAV_LINKS} />
    </div>
  )
}
