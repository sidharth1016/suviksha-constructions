export const services = [
  {
    title: 'Residential Construction',
    description: 'Custom homes built to your specifications, on time and on budget.',
  },
  {
    title: 'Commercial Construction',
    description: 'Offices, retail spaces, and industrial buildings built for durability.',
  },
  {
    title: 'Renovation & Remodeling',
    description: 'Transform existing spaces with expert renovation services.',
  },
  {
    title: 'Interior Design',
    description: 'Functional and beautiful interiors tailored to your taste.',
  },
  {
    title: 'Project Management',
    description: 'End-to-end oversight from permits to final inspection.',
  },
  {
    title: 'Architectural Planning',
    description: 'Detailed plans and 3D visualizations before breaking ground.',
  },
]

// Placeholder images (Unsplash) - replace with your own
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`

export const serviceStack = [
  {
    eyebrow: '01 — Residential',
    title: 'Residential Construction',
    description: 'Custom homes built to your specifications, on time and on budget.',
    image: img('photo-1564013799919-ab600027ffc6'),
    imageAlt: 'Modern residential house',
    background: '#ffffff',
    foreground: '#08080a',
  },
  {
    eyebrow: '02 — Commercial',
    title: 'Commercial Construction',
    description: 'Offices, retail spaces, and industrial buildings built for durability.',
    image: img('photo-1486406146926-c627a92ad1ab'),
    imageAlt: 'Commercial office building',
    background: '#c9ced6',
    foreground: '#08080a',
  },
  {
    eyebrow: '03 — Renovation',
    title: 'Renovation & Remodeling',
    description: 'Transform existing spaces with expert renovation services.',
    image: img('photo-1503387762-592deb58ef4e'),
    imageAlt: 'Renovation work in progress',
    background: '#1a1a1f',
    foreground: '#ffffff',
  },
  {
    eyebrow: '04 — Interiors',
    title: 'Interior Design',
    description: 'Functional and beautiful interiors tailored to your taste.',
    image: img('photo-1618221195710-dd6b41faaea6'),
    imageAlt: 'Stylish interior',
    background: '#ffffff',
    foreground: '#08080a',
  },
  {
    eyebrow: '05 — Management',
    title: 'Project Management',
    description: 'End-to-end oversight from permits to final inspection.',
    image: img('photo-1504307651254-35680f356dfd'),
    imageAlt: 'Construction site management',
    background: '#2a2a30',
    foreground: '#ffffff',
  },
  {
    eyebrow: '06 — Planning',
    title: 'Architectural Planning',
    description: 'Detailed plans and 3D visualizations before breaking ground.',
    image: img('photo-1503387837-b154d5074bd2'),
    imageAlt: 'Architectural blueprints',
    background: '#c9ced6',
    foreground: '#08080a',
  },
]

export const marqueeImages = [
  'photo-1564013799919-ab600027ffc6',
  'photo-1486406146926-c627a92ad1ab',
  'photo-1503387762-592deb58ef4e',
  'photo-1618221195710-dd6b41faaea6',
  'photo-1504307651254-35680f356dfd',
  'photo-1503387837-b154d5074bd2',
  'photo-1600585154340-be6161a56a0c',
  'photo-1512917774080-9991f1c4c750',
  'photo-1519567241046-7f570eee3ce6',
  'photo-1545324418-cc1a3fa10c00',
  'photo-1497366216548-37526070297c',
  'photo-1541888946425-d81bb19240f5',
].map(img)

export const projects = [
  { id: 1, title: 'Green Valley Residence', category: 'Residential', image: img('photo-1600585154340-be6161a56a0c') },
  { id: 2, title: 'Suviksha Business Park', category: 'Commercial', image: img('photo-1486406146926-c627a92ad1ab') },
  { id: 3, title: 'Lakeside Villas', category: 'Residential', image: img('photo-1512917774080-9991f1c4c750') },
  { id: 4, title: 'City Center Mall', category: 'Commercial', image: img('photo-1519567241046-7f570eee3ce6') },
  { id: 5, title: 'Hilltop Apartments', category: 'Residential', image: img('photo-1545324418-cc1a3fa10c00') },
  { id: 6, title: 'Riverside Office Complex', category: 'Commercial', image: img('photo-1497366216548-37526070297c') },
]

export const companyInfo = {
  name: 'Suviksha Constructions',
  contactPerson: 'Suresh Kavati',
  phone: '+91 79818 62706',
  phoneHref: 'tel:+917981862706',
  mapEmbed:
    'https://maps.google.com/maps?q=Honda+BigWing+RP+Road+Sales+%26+Service,+Bansilalpet,+Secunderabad&z=17&output=embed',
  mapUrl: 'https://maps.app.goo.gl/VjMq4YbAPpU6XiKC6?g_st=awb',
  email: 'info@suvikshaconstructions.com',
  emailHref: 'mailto:info@suvikshaconstructions.com',
  address: 'Your Address, City, State, PIN',
}
