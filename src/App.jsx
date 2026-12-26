import { useState } from 'react'
import { faq } from './content/site.js'
import { isVisible } from './lib/pending.js'
import Nav from './components/Nav.jsx'
import Opening from './sections/Opening.jsx'
import About from './sections/About.jsx'
import WhatWeDo from './sections/WhatWeDo.jsx'
import Services from './sections/Services.jsx'
import Pipeline from './sections/Pipeline.jsx'
import Work from './sections/Work.jsx'
import Industries from './sections/Industries.jsx'
import Pricing from './sections/Pricing.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

// Sections without ready content are dropped (with their nav link).
const SECTIONS = [
  { id: 'about', C: About, show: true },
  { id: 'what-we-do', C: WhatWeDo, show: true },
  { id: 'services', C: Services, show: true, nav: 'Services' },
  { id: 'process', C: Pipeline, show: true, nav: 'Process' },
  { id: 'work', C: Work, show: true },
  { id: 'industries', C: Industries, show: true },
  { id: 'pricing', C: Pricing, show: true, nav: 'Pricing' },
  { id: 'faq', C: Faq, show: faq.items.some(isVisible), nav: 'FAQ' },
].filter((s) => s.show)

const NAV_LINKS = SECTIONS.filter((s) => s.nav).map((s) => ({ id: s.id, label: s.nav }))

export default function App() {
  // { service?, package?, industry?, at } set by "Discuss This Service" / "Choose …" / industry cards; `at` makes repeat clicks re-run.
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
