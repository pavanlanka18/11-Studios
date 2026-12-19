// Every word on the site comes from 11-studio-agent-handoff/CONTENT.md.
// status: 'ready' = published; 'draft' = written for the redesign, waiting for owner approval;
// 'pending' = missing (TODO(owner)). Only 'ready' renders in a production build.

export const studio = {
  name: '11 Studio Media',
  location: 'Visakhapatnam, India',
  founded: '2025',
  email: { value: '11studio@gmail.com', status: 'ready' },
  phone: { value: '+91 88863 11223', href: 'tel:+918886311223', status: 'ready' },
  socials: {
    status: 'ready',
    items: [
      { label: 'Instagram', href: 'https://www.instagram.com/11studio.media/' },
      { label: 'Facebook', href: 'https://www.facebook.com/share/1DusR5aAfx/' },
      { label: 'LinkedIn', href: 'https://in.linkedin.com/in/ellabelli-priyatham-773265361' },
    ],
  },
  legal: { status: 'pending', label: 'Privacy Policy · Terms' },
}

export const hero = {
  eyebrow: 'Digital Marketing | Branding | Advertising',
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
      '11 Studio Media is a multidisciplinary creative studio from Visakhapatnam, India, bringing storytelling, design, production and technology together under one roof. We started in 2025 with one laptop, an iPhone and a belief that every brand deserves work that looks world-class, whatever its size.',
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
}

export const services = {
  heading: 'Six tracks. One story.',
  label: 'The creative tracks',
  cta: 'Discuss This Service',
  // Names and descriptions are the client's own words; deliverables are phrases taken from those descriptions.
  items: [
    { id: 'A01', name: 'Digital Marketing', desc: 'Strategic digital marketing solutions that help businesses improve their online visibility and reach potential customers.', deliverables: [] },
    { id: 'A02', name: 'Branding & Graphic Design', desc: 'Build a memorable brand identity through creative design, visual communication and consistent brand presentation.', deliverables: ['Brand identity', 'Creative design', 'Visual communication', 'Brand presentation'] },
    { id: 'A03', name: 'Video Production & Motion Graphics', desc: 'Create engaging videos, promotional content, advertisements and motion graphics that bring your brand story to life.', deliverables: ['Videos', 'Promotional content', 'Advertisements', 'Motion graphics'] },
    { id: 'A04', name: 'Social Media Management', desc: 'Build a consistent social media presence through content planning, creative posts, reels, publishing and audience engagement.', deliverables: ['Content planning', 'Creative posts', 'Reels', 'Publishing', 'Audience engagement'] },
    { id: 'A05', name: 'Website Design & Development', desc: 'Professional, responsive websites designed to showcase your business, communicate your value and generate enquiries.', deliverables: [] },
    { id: 'A06', name: 'Advertising & Performance Marketing', desc: 'Reach the right audience through Google Ads and Meta Ads, supported by campaign strategy and performance tracking.', deliverables: ['Google Ads', 'Meta Ads', 'Campaign strategy', 'Performance tracking'] },
  ],
}

export const why = {
  lead: 'Why choose',
  highlight: '11 Studio Media?',
  label: 'Why us · 6 reasons',
  lockup: { word: 'Studio', sub: 'Creative Media' }, // as on the owner's logo sign
  items: [
    'Creative and strategic thinking',
    'Multiple digital services under one roof',
    'Professional content and visual production',
    'Business-focused marketing solutions',
    'Consistent brand communication',
    'Customized solutions for different business needs',
  ],
}

export const pipeline = {
  heading: 'Our Creative Process',
  label: 'Production pipeline',
  // The client's own five steps, word for word.
  stages: [
    { n: '01', name: 'Discover', text: 'Understand your business, audience and objectives.' },
    { n: '02', name: 'Strategize', text: 'Develop a creative and marketing strategy.' },
    { n: '03', name: 'Create', text: 'Design, produce and develop your digital assets.' },
    { n: '04', name: 'Launch', text: 'Publish content and execute marketing campaigns.' },
    { n: '05', name: 'Optimize', text: 'Review performance and improve results.' },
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
    { q: 'What services does 11 Studio Media provide?', a: 'Digital marketing, branding and graphic design, video production and motion graphics, social media management, website design and development, and advertising and performance marketing.', status: 'ready' },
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
  error: 'That didn’t go through. Your message is still here. Please try again, or email us at 11studio@gmail.com.',
}

export const footer = {
  line: { value: 'Independent creative studio. Video, design and digital, made with intention.', status: 'draft' },
  copyright: '© 2026 11 Studio Media. All rights reserved.',
}
