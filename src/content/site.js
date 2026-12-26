// Copy comes from the owner (CONTENT.md and the client's own message, marked "client" below);
// headings marked "draft" were written for the Spotlight redesign and await the owner's approval.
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
  // The headline reads: lead + highlight (serif, lit yellow by the spotlight) + tail.
  lead: 'We make creators & brands',
  highlight: 'impossible',
  tail: 'to ignore.',
  tagline: 'Creative Ideas. Digital Experiences. Brand Growth.', // client
  intro: 'We help businesses build powerful brands and grow their digital presence through creative content, strategic marketing and innovative digital solutions.', // client
  primaryCta: 'Explore Our Services',
  secondaryCta: 'Let’s Work Together',
  meta: ['Visakhapatnam, India', 'Est. 2025', '6 services · one team'],
  hint: 'Move your cursor over the headline',
  tape: ['Impossible to ignore', 'Creative Ideas', 'Digital Experiences', 'Brand Growth'],
}

// Client's own words.
export const whatWeDo = {
  label: 'What We Do',
  lead: 'We turn business ideas into',
  highlight: 'meaningful digital experiences.',
  body: 'At 11 Studio Media, we combine creativity, technology and marketing strategy to help businesses connect with their audience, strengthen their brand identity and reach their growth goals.',
  ingredients: ['Creativity', 'Technology', 'Marketing strategy'],
  result: 'Growth',
  goals: ['Connect with your audience', 'Strengthen your brand identity', 'Reach your growth goals'],
}


// Real reels only (9:16). Each needs slug, title, category (A01–A06), oneLine, thumb (1080×1920); optional client, runtime, video (path to the mp4). At least 3 to show them.
// Titles, categories and lines are drafts taken from each reel's caption and on-screen text; clients as seen in the video.
export const projects = [
  { slug: 'menstrual-health', title: 'Don’t ignore your menstrual health', category: 'A04', client: 'Dr. Ramarao Speciality Hospital', oneLine: 'A gynaecologist explains the warning signs, in a health-awareness reel.', thumb: '/videos/reel-1.webp', video: '/videos/reel-1.mp4', runtime: '0:36' },
  { slug: 'hair-restoration', title: 'The science behind hair restoration', category: 'A03', oneLine: 'A surgeon walks through hair transplantation, step by step.', thumb: '/videos/reel-2.webp', video: '/videos/reel-2.mp4', runtime: '0:44' },
  { slug: 'novotel-staycation', title: 'A beach-view staycation in Vizag', category: 'A06', client: 'Novotel Visakhapatnam', oneLine: 'A sea-view room tour promoting a limited-time offer.', thumb: '/videos/reel-3.webp', video: '/videos/reel-3.mp4', runtime: '1:01' },
  { slug: 'silver-jewellery', title: 'Episode 5: Silver jewellery', category: 'A03', oneLine: 'Buy value versus resale value, explained simply.', thumb: '/videos/reel-4.webp', video: '/videos/reel-4.mp4', runtime: '1:21' },
]
export const work = { heading: 'Selected', highlight: 'work.', instagram: 'See our Instagram', minimum: 3 }


// Social pages we manage, shown as result cards (Work section and the Social Media Management pop-up).
// Each needs handle, platform ('instagram' | 'youtube'), href (the profile); name, followers and photo (square, in
// public/pages) come from the public profile. Add the rest when the owner supplies it, real numbers only, with the
// client's permission: growth (number, shown as %), stats: { views, engagement, followers }, services: ['…'], idea, reel.
// Follower counts as shown on Instagram on 20 Dec 2026: update them now and then.
export const pages = [
  { handle: '@nidhisfoodandtravel', name: 'Nidhi’s Food And Travel', platform: 'instagram', followers: '105K', photo: '/pages/nidhisfoodandtravel.webp', href: 'https://www.instagram.com/nidhisfoodandtravel/' },
  { handle: '@we_society.official', name: 'Woman Entrepreneur Society', platform: 'instagram', followers: '11K', photo: '/pages/we_society.official.webp', href: 'https://www.instagram.com/we_society.official/' },
  { handle: '@ukorthovizag', name: 'Abdul D Khan', platform: 'instagram', followers: '2,406', photo: '/pages/ukorthovizag.webp', href: 'https://www.instagram.com/ukorthovizag/' },
]

export const about = {
  label: 'About the studio',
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
  label: 'Our Services',
  heading: 'Six services.', // draft
  highlight: 'One team.', // draft
  intro: 'From branding and website development to video production, social media management and digital advertising, we bring everything together under one roof.', // client
  cta: 'Discuss This Service',
  // Pop-up button on the Social Media Management card. Draft wording.
  showcase: {
    A04: { button: 'See pages we manage', title: 'Pages we manage' },
  },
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
  label: '6 reasons',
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
  label: 'How we work',
  heading: 'Our Creative',
  highlight: 'Process',
  sub: 'Five steps, every project. You always know what happens next.', // draft
  cta: 'Start with Discover', // draft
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
  label: 'Strategic social media management',
  heading: 'Social media',
  highlight: 'management packages',
  sub: 'Grow your brand. Build your presence. Get more customers. A clear monthly service structure designed to help businesses build an online presence, engage their audience, and generate predictable enquiries.',
  plans: [
    {
      key: 'Starter', price: '₹7,999', note: 'For small businesses establishing a professional social media presence.',
      included: ['8 static posts per month', '4 Instagram stories per month', '4 reels per month', 'Basic graphic designing', 'Caption writing and hashtag research', 'Monthly content calendar', 'Scheduling & Instagram/Facebook management', 'Monthly performance report'],
    },
    {
      key: 'Growth', price: '₹14,999', note: 'For brands looking to improve reach, engagement and brand awareness.', featured: true, badge: 'Most popular',
      included: ['12 creative posts per month', '8 reels per month', '12 Instagram stories per month', 'Professional graphic designing and reel editing', 'Captions and hashtag strategy', 'Content calendar and scheduling', 'Instagram and Facebook management', 'Community management', 'Monthly analytics report', 'Competitor analysis'],
    },
    {
      key: 'Premium', price: '₹24,999', note: 'For businesses aiming to scale their online presence and generate more enquiries.', badge: 'High impact',
      included: ['16 premium posts per month', '12 professionally edited reels per month', '20 stories per month', 'Advanced creative designing', 'Content strategy and planning', 'Instagram and Facebook management', 'Community management', 'Engagement and audience growth strategy', 'Competitor research', 'Monthly performance report', 'Monthly strategy consultation', 'Lead-generation content strategy'],
    },
  ],
}

export const faq = {
  label: 'FAQ',
  heading: 'Questions,',
  highlight: 'answered.',
  items: [
    { q: 'How do I start a project?', a: 'Tell us about your project through the form below, or call us on +91 88863 11223. We reply within 24 hours to set up a short discovery call.', status: 'ready' },
    { q: 'How long does production take?', a: null, status: 'pending' },
    { q: 'Are revisions included?', a: null, status: 'pending' },
    { q: 'Can I request a custom package?', a: 'Yes. Send us an enquiry through the form below, tell us what you need, and we’ll put together a plan and price for you.', status: 'ready' },
    { q: 'What services does 11 Studio Media provide?', a: 'Digital marketing, branding and graphic design, video production and motion graphics, social media management, website design and development, and advertising and performance marketing.', status: 'ready' },
    { q: 'What happens after project delivery?', a: null, status: 'pending' },
    { q: 'How does the payment process work?', a: null, status: 'pending' },
  ],
}

export const contact = {
  heading: 'Let’s Build Something', // client
  highlight: 'That Matters.',
  closing: 'Your brand deserves more than just an online presence. It deserves a strong identity, a clear message and a strategy for growth.', // client
  tagline: 'Let’s grow your brand together.', // client
  formTitle: 'Tell us about your project',
  sub: 'We reply within 24 hours.',
  packages: ['Starter', 'Growth', 'Premium'],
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
