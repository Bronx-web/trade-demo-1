// BHL Bricklaying Ltd (Hamilton): content for the revamp preview, 8 Dec 2026.
// Sources: bhl.nz (services, phone, PO Box, email, LBP number, membership),
// Hinuera Stone installers list (approved installer, contact Kevin).
// Not found: reviews, ratings, Facebook, year established. Demo items are tagged on the page.

export const BIZ = {
  name: 'BHL Bricklaying Ltd',
  short: 'BHL Bricklaying',
  owner: 'Kevin',
  established: 0, // 0 hides "Est." everywhere
  phoneDisplay: '027 4964 607',
  phoneHref: 'tel:+64274964607',
  whatsappHref: 'https://wa.me/64274964607',
  facebookHref: '', // '' hides the Facebook links
  builderscrackHref: '',
  base: 'Hamilton',
  region: 'Waikato',
  areas: ['Hamilton', 'Waikato'],
  heroBlurb: 'Brick, block and Hinuera stone work for homes and light commercial builds across Hamilton and the Waikato, by a Licensed Building Practitioner',
  intro: [
    'BHL Bricklaying is a Hamilton brick and block contractor, building for homeowners, builders and light commercial projects across the Waikato',
    'Licensed Building Practitioner, member of Brick and Block Layers Waikato and an approved Hinuera Stone installer',
  ],
  aboutHeading: 'Hamilton brick, block and stone',
  about: [
    'BHL Bricklaying lays brick, block and stone for homes and light commercial buildings around Hamilton and the wider Waikato',
    'We are Licensed Building Practitioners (BP 118693), members of Brick and Block Layers Waikato, and an approved installer for Hinuera Stone',
    'From a brick fence or feature wall to a full commercial facade, every job gets the same care: square set-out, clean joints and a tidy site',
  ],
  footerBlurb: 'Brick, block and Hinuera stone work for homes and light commercial builds across Hamilton and the Waikato',
  credentials: [
    'Licensed Building Practitioner BP 118693',
    'Member, Brick and Block Layers Waikato',
    'Approved Hinuera Stone installer',
    'Residential & light commercial',
  ],
  // Set a score to '' to hide that platform from the rating strip.
  ratings: {
    google: { score: '', count: '' },
    builderscrack: { score: '', count: '' },
  },
};

export const LOGO = {
  dark: '/images/bhl/logo.png',
  light: '/images/bhl/logo-light.png',
};

// Placeholder photo pool: generic stock until the client's own work is dropped in.
const STOCK = {
  a: '/images/hero-home.jpg',
  b: '/images/my-work-1.jpg',
  c: '/images/my-work-2.jpg',
  d: '/images/my-work-3.jpg',
  e: '/images/hart-pic.jpg',
  f: '/images/my-work-2.jpg',
  g: '/images/my-work-3.jpg',
  h: '/images/hart-pic.jpg',
};

// Anything still pointing at STOCK gets a "Demo image" tag on the page, so a
// prospect sees how their site would look without mistaking stock for their work.
export const DEMO_IMAGES: string[] = Object.values(STOCK);
export const isDemo = (src: string) => DEMO_IMAGES.includes(src);

// Every slot the pages use. BHL's own photos are the three in /images/bhl/;
// everything else is template stock and shows a "Demo image" tag.
const OWN = {
  commercial: '/images/bhl/red-brick-commercial.jpg',
  house: '/images/bhl/red-brick-house-fence.jpg',
  centre: '/images/bhl/commercial-centre.jpg',
};
export const IMG = {
  hero: OWN.commercial,
  texture: STOCK.f,
  trowel: STOCK.e,
  redGable: OWN.house,
  redGableHd: OWN.commercial,
  redHome: OWN.house,
  letterbox: STOCK.d,
  blackHome2: STOCK.g,
  whiteFeature: OWN.centre,
  whiteFins: STOCK.h,
  whiteGarage: STOCK.b,
  darkGable: OWN.centre,
  blockScaffold: STOCK.d,
  chimney: STOCK.c,
  creamCorner: STOCK.e,
  redWide: STOCK.g,
  whiteColumns: STOCK.a,
  bcRedBuild: STOCK.b,
  bcBlock: STOCK.d,
  bcPainted: STOCK.c,
  bcPaintedDetail: STOCK.f,
  bcRepair: STOCK.e,
  bcPlanter: STOCK.g,
  bcCream: STOCK.h,
  bcStoneFire: STOCK.a,
  bcOutdoorFire: STOCK.h,
  bcLetterbox: STOCK.d,
};

// Home hero slideshow (crossfades). pos = CSS object-position for framing.
export const HERO_SLIDES = [
  { img: OWN.commercial, title: 'Red brick commercial building', pos: '40% 50%' },
  { img: OWN.house, title: 'Red brick home and boundary wall', pos: '55% 50%' },
  { img: OWN.centre, title: 'Brick commercial centre', pos: '60% 50%' },
];

export const NAV = [
  { n: '01', label: 'Home', to: '/' },
  { n: '02', label: 'About', to: '/about' },
  { n: '03', label: 'Services', to: '/services' },
  { n: '04', label: 'Projects', to: '/projects' },
  { n: '05', label: 'Contact', to: '/contact' },
];

export interface Service {
  n: string;
  title: string;
  line: string;
  body: string;
  points: string[];
  img: string;
}

export const SERVICES: Service[] = [
  {
    n: '01',
    title: 'Brick laying',
    line: 'Brick veneer homes, boundary walls and features',
    body: 'Brick veneer for new homes and additions, brick boundary walls, pillars and feature work, laid to the builder\u2019s programme',
    points: ['New homes & additions', 'Boundary walls & pillars', 'Feature brickwork', 'Alterations'],
    img: OWN.house,
  },
  {
    n: '02',
    title: 'Block laying',
    line: 'Foundations, retaining and structural block',
    body: 'Structural and feature blockwork for foundations, garages, retaining and boundary walls, set out square, laid level and filled to spec',
    points: ['Block foundations', 'Retaining walls', 'Garages & boundary walls', 'Structural block'],
    img: IMG.blockScaffold,
  },
  {
    n: '03',
    title: 'Stone & Hinuera stone',
    line: 'Approved Hinuera Stone installer',
    body: 'Hinuera stone and stone veneer for feature walls, fireplaces, entrances and outdoor living, installed by an approved Hinuera Stone installer',
    points: ['Hinuera stone', 'Stone veneer', 'Feature walls & entrances', 'Outdoor fireplaces'],
    img: IMG.bcStoneFire,
  },
  {
    n: '04',
    title: 'Light commercial',
    line: 'Shops, offices and commercial facades',
    body: 'Brick and block for light commercial buildings: retail, offices and mixed-use facades, worked around the main contractor\u2019s programme',
    points: ['Retail & offices', 'Brick facades', 'Commercial blockwork', 'Working to programme'],
    img: OWN.commercial,
  },
];

export interface Project {
  title: string;
  tag: 'Brick' | 'Block' | 'Stone' | 'Repairs';
  place: string;
  img: string;
  detail?: string;
}

export const FEATURED: { title: string; note: string; main: string; detail: string }[] = [
  { title: 'Red brick commercial', note: 'Two-storey red brick facade with arched entry, light commercial', main: OWN.commercial, detail: OWN.centre },
  { title: 'Brick home & boundary wall', note: 'Red brick home with matching brick pillars and boundary wall', main: OWN.house, detail: OWN.commercial },
  { title: 'Commercial centre', note: 'Red brick commercial centre with brick pillars', main: OWN.centre, detail: OWN.house },
];

export const PROJECTS: Project[] = [
  { title: 'Red brick commercial facade', tag: 'Brick', place: 'Commercial', img: OWN.commercial },
  { title: 'Brick home & boundary wall', tag: 'Brick', place: 'Residential', img: OWN.house },
  { title: 'Brick commercial centre', tag: 'Brick', place: 'Commercial', img: OWN.centre },
  { title: 'Example: brick veneer home', tag: 'Brick', place: 'Demo', img: STOCK.a },
  { title: 'Example: blockwork', tag: 'Block', place: 'Demo', img: STOCK.d },
  { title: 'Example: stone feature', tag: 'Stone', place: 'Demo', img: STOCK.e },
  { title: 'Example: feature brick', tag: 'Brick', place: 'Demo', img: STOCK.b },
  { title: 'Example: new build', tag: 'Brick', place: 'Demo', img: STOCK.c },
];

// Real reviews (Google / Builderscrack), trimmed to the key lines.
// avatar: optional reviewer photo path (Google profile pic); without one a coloured initial shows.
// demo: true shows an "Example review" tag. Swap in real ones from Kevin's clients.
export const REVIEWS: { quote: string; who: string; where: string; avatar?: string; demo?: boolean }[] = [
  { quote: 'Your best client reviews show here word for word, and a line about quality and tidy work goes a long way', who: 'Homeowner, Hamilton', where: 'Google review', demo: true },
  { quote: 'Builders and project managers you work with regularly make strong references for commercial work', who: 'Builder, Waikato', where: 'Google review', demo: true },
  { quote: 'Three short, specific reviews beat a long list and we can pull these from Google once you have them', who: 'Client, Hamilton', where: 'Google review', demo: true },
];

export const PILLARS = [
  { title: 'Square set-out', body: 'Lines, levels and corners checked before the first course goes down' },
  { title: 'Clean joints', body: 'Consistent mortar and tidy joints, course after course' },
  { title: 'Tidy site', body: 'We clean up as we go and leave it ready for the next trade' },
];

export const PROCESS = [
  { n: '01', title: 'Quote', body: 'Free quote on site or from plans, with honest advice on brick and detail' },
  { n: '02', title: 'Set-out', body: 'We confirm levels, openings and timing with you or your builder' },
  { n: '03', title: 'Build', body: 'Laid by trade-qualified hands, checked as we go' },
  { n: '04', title: 'Clean-up', body: 'Brickwork washed down and site cleared, ready for the next trade' },
];
