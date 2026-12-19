import { useState } from 'react'
import { credits, faq, projects, showreel, work } from './content/site.js'
import { SHOW_PENDING, isVisible } from './lib/pending.js'
import Nav from './components/Nav.jsx'
import Opening from './sections/Opening.jsx'
import Showreel from './sections/Showreel.jsx'
import Work from './sections/Work.jsx'
import About from './sections/About.jsx'
import Services from './sections/Services.jsx'
import Pipeline from './sections/Pipeline.jsx'
import Credits from './sections/Credits.jsx'
import Pricing from './sections/Pricing.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

// Sections without ready content are dropped (with their nav link); the rest are numbered in order after the hero.
const SECTIONS = [
  { id: 'showreel', C: Showreel, show: isVisible(showreel) },
  { id: 'work', C: Work, show: projects.length >= work.minimum || SHOW_PENDING, nav: 'Work' },
  { id: 'about', C: About, show: true, nav: 'About' },
  { id: 'services', C: Services, show: true, nav: 'Services' },
  { id: 'process', C: Pipeline, show: true },
  { id: 'credits', C: Credits, show: credits.testimonials.length > 0 || SHOW_PENDING },
  { id: 'pricing', C: Pricing, show: true, nav: 'Pricing' },
  { id: 'faq', C: Faq, show: faq.items.some(isVisible) },
].filter((s) => s.show)

const NAV_LINKS = SECTIONS.filter((s) => s.nav).map((s) => ({ id: s.id, label: s.nav }))
const num = (i) => String(i + 2).padStart(2, '0')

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
        {SECTIONS.map(({ id, C }, i) => <C key={id} num={num(i)} onChoose={onChoose} />)}
        <Contact num={num(SECTIONS.length)} preset={preset} />
      </main>
      <Footer links={NAV_LINKS} />
    </div>
  )
}
