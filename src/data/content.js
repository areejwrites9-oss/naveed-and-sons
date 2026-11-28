// Page content (services, expertise, values). Text comes from the company brochure.

// image = file name inside public/images
export const services = [
  {
    title: 'Manufacturing',
    text: 'UPVC and CPVC fittings made under our own brand, PLASTAFIT.',
    image: 'manufacturing.jpeg',
    alt: 'PLASTAFIT fittings being manufactured',
    to: '/products?cat=plastafit',
  },
  {
    title: 'Supply Work',
    text: 'Sanitary, tools, hardware, machinery and electrical materials for construction and building projects.',
    image: 'buildings.jpeg',
    alt: 'Construction materials, tools and hardware',
    to: '/products',
  },
  {
    title: 'Plumbing Work',
    text: 'Plumbing services and solutions for homes, commercial buildings and industrial sites.',
    image: 'plumbing.jpeg',
    alt: 'Plumbing work on site',
    to: '/contact',
  },
]

export const expertise = [
  { icon: 'pipe', title: 'UPVC & CPVC fittings', text: 'Manufactured in-house under our own brand, PLASTAFIT.' },
  { icon: 'drop', title: 'Sanitary & plumbing', text: 'PVC and G.I. pipes and fittings, valves, toilets, basins, mixers and complete bathroom ranges.' },
  { icon: 'tool', title: 'Tools & machinery', text: 'Hand tools, power tools and cutting tools for every site.' },
  { icon: 'bolt', title: 'Electrical & solar', text: 'Wire, lights, energy savers, solar panels and solar cells.' },
  { icon: 'shield', title: 'Safety equipment', text: 'Helmets, gloves, goggles, jackets, signage and first aid.' },
  { icon: 'cog', title: 'Engineering spares', text: 'Bearings, belts, chains, automation, hydraulic and pneumatic spares.' },
]

export const featuredProducts = [
  { title: 'PVC & CPVC fittings', image: 'pipes.png', alt: 'PVC and CPVC fittings', cat: 'plastafit' },
  { title: 'Bathroom & sanitary range', image: 'bathroom2.jpeg', alt: 'Bathroom and sanitary range', cat: 'sanitary' },
  { title: 'Safety & cutting tools', image: 'tools.jpeg', alt: 'Safety and cutting tools', cat: 'safety' },
]

export const aboutText =
  'Naveed Sons combines an advanced management system, strong technical capability and modern inspection instruments. ' +
  'In strategic alliance with a world-leading industrial parts manufacturer, we deliver top-of-the-range industrial ' +
  'products and solutions to a wide range of clients, with quality and on-time commitments.'

export const focus =
  'Naveed Sons is committed to providing quality industrial products and solutions through our entrepreneurial team, ' +
  'with best business practices and high ethical standards. Excellent customer service is our trademark.'

export const aim = 'Seek stable improvement for the consolidation of higher quality standards.'

export const values = [
  { icon: 'link', title: 'Relationship', text: 'Everlasting relationships for the self-esteem of our clients and stakeholders.' },
  { icon: 'check', title: 'Commitments', text: 'Our client dreams it and we make sure it transforms into reality.' },
  { icon: 'scale', title: 'Ethics', text: 'Building an ethical heritage for future generations in the business.' },
  { icon: 'shield', title: 'Integrity', text: 'Integrity is the fertile soil from which we bloom.' },
  { icon: 'eye', title: 'Vision', text: 'We believe in endless horizons.' },
]
