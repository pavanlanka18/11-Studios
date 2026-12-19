// Every word on the site comes from 11-studio-agent-handoff/CONTENT.md.
// status: 'ready' = published; 'draft' = written for the redesign, waiting for owner approval;
// 'pending' = missing (TODO(owner)). Only 'ready' renders in a production build.

export const studio = {
  name: '11 Studio',
  location: 'India · Working worldwide',
  founded: '2025',
  email: { value: 'hello@11studio.in', status: 'ready' },
  socials: { status: 'pending', label: 'WhatsApp · Instagram · YouTube · LinkedIn' },
  legal: { status: 'pending', label: 'Privacy Policy · Terms' },
}

export const hero = {
  eyebrow: 'Independent Creative Studio',
  headline: 'We make creators & brands',
  highlight: 'impossible to ignore.',
  support: 'Video production, bold identities and digital experiences. Made with intention. Built to make an impact.',
  primaryCta: 'Start a Project',
  showreelCta: { label: 'Watch Showreel', status: 'pending' },
  scrollCue: 'Scroll to scrub the timeline',
  trackBar: ['V1 Reel', 'V2 Work', 'A1 Services', 'M Pricing', 'End Contact'],
}


// Real reels only (9:16). Each needs slug, title, category (A01–A06), oneLine, thumb (1080×1920); optional client, runtime, video (path to the mp4). At least 3 to show them.
export const projects = []
export const work = { heading: 'Selected sequences.', minimum: 3 }

// The one landscape film (16:9) under the reels, or null. Needs title, category, oneLine, poster (1920×1080); optional client, runtime, video.
export const film = null

// Social pages we manage, shown as result cards. Real numbers only, with the client's permission. Each needs:
// handle, platform ('instagram' | 'youtube'), audience ('412K followers'), growth (number, shown as %),
// stats: { views, engagement, followers }, services: ['…'], idea; optional photo (square), reel (a reel's slug).
export const pages = []

export const about = {
  heading: 'Not just edits.',
  highlight: 'Intent.',
  body: {
    status: 'draft',
    paragraphs: [
      '11 Studio is a multidisciplinary creative studio from India, bringing storytelling, design, production and technology together under one roof. We started in 2025 with one laptop, an iPhone and a belief that every brand deserves work that looks world-class, whatever its size.',
      'Every project starts with an idea and ends with a story people remember. We plan before we shoot, design with purpose, and edit every frame with intent.',
    ],
  },
  approach: {
    status: 'draft',
    items: [
      { title: 'Story first', text: 'Strategy and narrative come before cameras and software.' },
      { title: 'One team, every format', text: 'Video, design, motion, web and marketing, made to work together.' },
      { title: 'Built to perform', text: 'Made for the platforms where your audience actually is.' },
    ],
  },
  media: { status: 'pending', label: 'Team photo or BTS clip' },
}

export const services = {
  heading: 'Six tracks. One story.',
  label: 'The creative tracks',
  cta: 'Discuss This Service',
  items: [
    { id: 'A01', name: 'Video Production & Editing', desc: 'Reels, YouTube videos, brand films and promotional videos.', deliverables: ['Reels', 'YouTube videos', 'Brand films', 'Promotional videos'] },
    { id: 'A02', name: 'Graphic Design & Branding', desc: 'Logos, brand identity, posters, brochures and social media designs.', deliverables: ['Logos', 'Brand identity', 'Posters', 'Brochures', 'Social media designs'] },
    { id: 'A03', name: 'Motion Graphics', desc: 'Animated advertisements, logo animation and promotional graphics.', deliverables: ['Animated ads', 'Logo animation', 'Promotional graphics'] },
    { id: 'A04', name: 'Digital & Social Media Marketing', desc: 'Instagram management, content strategy, Google Ads and Meta Ads.', deliverables: ['Instagram management', 'Content strategy', 'Google Ads', 'Meta Ads'] },
    { id: 'A05', name: 'Website Design & Development', desc: 'Business websites, landing pages and e-commerce websites.', deliverables: ['Business websites', 'Landing pages', 'E-commerce websites'] },
    { id: 'A06', name: 'Brand Promotions & Advertising', desc: 'Complete brand campaigns, product promotions and advertising.', deliverables: ['Brand campaigns', 'Product promotions', 'Advertising'] },
  ],
}

export const pipeline = {
  heading: 'From raw idea to final cut.',
  label: 'Production pipeline',
  stages: [
    { n: '01', name: 'Discovery', text: 'Understand the client’s goals, target audience, requirements and creative vision.' },
    { n: '02', name: 'Creative Direction', text: 'Define the strategy, visual identity, storytelling approach and production plan.' },
    { n: '03', name: 'Production', text: 'Execute the design, filming, editing, animation or development process.' },
    { n: '04', name: 'Final Delivery', text: 'Review, refine, approve and deliver the completed project.' },
  ],
}

// Hidden until at least one real, permitted item exists. Never reuse the old site's unverified testimonials.
export const credits = { heading: 'Good work. Better together.', testimonials: [], logos: [] }

export const pricing = {
  heading: 'Pick your render preset.',
  sub: 'No hidden fees.',
  label: 'Render presets',
  plans: [
    { key: 'Starter', code: 'STARTER.PRESET', price: '₹4,999', note: 'per month · Individual creators', cta: 'Choose Starter' },
    { key: 'Growth', code: 'GROWTH.PRESET', price: '₹14,999', note: 'per month · Growing brands', cta: 'Choose Growth', featured: true, badge: 'Most popular' },
    { key: 'Custom', code: 'CUSTOM.PRESET', price: 'Custom', note: 'Custom quote · Established businesses', cta: 'Get a Custom Quote' },
  ],
  // One value per plan, in plan order. null = TODO(owner): shown as PENDING in dev, blank in production.
  rows: [
    { label: 'Billing', cells: ['Per month', 'Per month', 'Tailored'] },
    { label: 'Deliverables', cells: ['1 video per week', '4 videos per month', 'Unlimited deliverables'] },
    { label: 'Included', cells: ['Basic colour grade · Cuts + subtitles · Thumbnail design', 'Advanced editing · Motion graphics · Content strategy · Priority support · Monthly review call', 'Dedicated workflow · Full brand production · Brand strategy · Analytics & reports · Direct access to the team'] },
    { label: 'Revisions', cells: [null, null, null] },
    { label: 'Turnaround', cells: ['48-hour delivery', null, null] },
    { label: 'Not included', cells: [null, null, null] },
    { label: 'Minimum term', cells: [null, null, null] },
  ],
}

export const faq = {
  heading: 'Before we roll.',
  label: 'Director’s notes',
  items: [
    { q: 'How do I start a project?', a: 'Tell us about your project through the form below or on WhatsApp. We reply within 24 hours to set up a short discovery call.', status: 'draft' },
    { q: 'How long does production take?', a: null, status: 'pending' },
    { q: 'Are revisions included?', a: null, status: 'pending' },
    { q: 'Can I request a custom package?', a: 'Yes. Choose “Get a Custom Quote” and tell us what you need, and we’ll put together a plan and price for you.', status: 'draft' },
    { q: 'What services does 11 Studio provide?', a: 'Video production and editing, graphic design and branding, motion graphics, digital and social media marketing, website design and development, and brand promotions and advertising.', status: 'ready' },
    { q: 'What happens after project delivery?', a: null, status: 'pending' },
    { q: 'How does the payment process work?', a: null, status: 'pending' },
  ],
}

export const contact = {
  heading: 'Let’s make something',
  highlight: 'worth watching.',
  sub: 'Tell us about your project. We reply within 24 hours.',
  packages: ['Starter', 'Growth', 'Custom'],
  budgets: ['Under ₹5,000', '₹5,000–15,000', '₹15,000–50,000', '₹50,000+'],
  button: 'Send enquiry',
  sending: 'Sending…',
  success: 'Thanks, your enquiry is in. We’ll reply within 24 hours.',
  error: 'That didn’t go through. Your message is still here. Please try again, or email us at hello@11studio.in.',
}

export const footer = {
  line: { value: 'Independent creative studio. Video, design and digital, made with intention.', status: 'draft' },
  copyright: '© 2026 11 Studio. All rights reserved.',
}
