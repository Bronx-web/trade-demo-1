// DESIGN 2 (editorial layout): all business content lives here.
// Every value below is an obvious PLACEHOLDER. A reskin replaces this file's
// content (plus public/images/<slug>/ and index.html) and touches no components.

export const BIZ = {
  name: 'Your Business Name Ltd',
  short: 'Your Business Name',
  owner: 'Owner Name',
  established: 2020, // 0 hides "Est." everywhere
  phoneDisplay: '021 XXX XXXX',
  phoneHref: 'tel:+6421000000',
  whatsappHref: 'https://wa.me/6421000000',
  facebookHref: 'https://www.facebook.com/', // '' hides the Facebook links
  builderscrackHref: 'https://builderscrack.co.nz/',
  base: 'Your Town',
  region: 'Your Region',
  // First entry = base town; the rest are listed as districts on the About page.
  areas: ['Your Town', 'Suburb One', 'Suburb Two', 'Suburb Three'],
  // Hero paragraph under "Laid level. Built solid." (desktop only).
  heroBlurb: 'Brick, block and stone work across Your Region, placeholder line for trade credentials and years laying',
  // Home "Our standard" section.
  intro: [
    'Placeholder intro: who the crew is, where they are based and how long they have been laying brick and block',
    'Placeholder line on why builders and homeowners pick them: turns up, tidy site, straight answers, free quote',
  ],
  // About page.
  aboutHeading: 'A local bricklaying crew',
  about: [
    'Placeholder story: who set the business up, when, where they are based and the areas they cover',
    'Placeholder line on qualifications and memberships (LBP, Master Brick & Blocklayers and so on)',
    'Placeholder line on how they work: fair quote, honest advice, work that lasts',
  ],
  footerBlurb: 'Placeholder: one line on what they build and where',
  credentials: [
    'Credential one (placeholder)',
    'Credential two (placeholder)',
    'Public liability insured (placeholder)',
    'Verified profile (placeholder)',
  ],
  // Set a score to '' to hide that platform from the rating strip.
  ratings: {
    google: { score: 'X.X', count: 'XX' },
    builderscrack: { score: 'X.X', count: 'XX' },
  },
};

// Logo files. Leave empty to show the "YOUR LOGO" placeholder box.
// Client logos go in public/images/<slug>/ (dark-on-light and light-on-dark versions).
export const LOGO = {
  dark: '',
  light: '',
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

// Every slot the pages use. Reskin: point each at /images/<slug>/<file>.
export const IMG = {
  hero: STOCK.a,
  texture: STOCK.f,
  trowel: STOCK.e,
  redGable: STOCK.b,
  redGableHd: STOCK.a,
  redHome: STOCK.c,
  letterbox: STOCK.d,
  blackHome2: STOCK.g,
  whiteFeature: STOCK.f,
  whiteFins: STOCK.h,
  whiteGarage: STOCK.b,
  darkGable: STOCK.h,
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
  { img: IMG.hero, title: 'Project one', pos: '50% 60%' },
  { img: IMG.whiteFeature, title: 'Project two', pos: '50% 55%' },
  { img: IMG.redHome, title: 'Project three', pos: '50% 60%' },
  { img: IMG.darkGable, title: 'Project four', pos: '50% 45%' },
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
    title: 'Brick veneer homes',
    line: 'New builds in clay, concrete and painted brick',
    body: 'Full brick veneer for new homes and additions, from classic red clay to black-on-black and painted finishes, worked to the builder’s programme with the site left ready for the next trade',
    points: ['New builds & extensions', 'Clay, concrete & German brick', 'Painted & feature brickwork', 'Gables, pillars & fins'],
    img: IMG.redHome,
  },
  {
    n: '02',
    title: 'Blockwork',
    line: 'Block walls, foundations and garages, built true',
    body: 'Structural and feature blockwork for foundations, garages, retaining and boundary walls, set out square, laid level and filled to spec',
    points: ['Block foundations', 'Garages & boundary walls', 'Retaining walls', 'Commercial blockwork'],
    img: IMG.blockScaffold,
  },
  {
    n: '03',
    title: 'Stone & outdoor living',
    line: 'Fireplaces, chimneys and outdoor rooms',
    body: 'Stone-veneer fireplaces, outdoor kitchens and chimneys that turn a patio into somewhere you actually use, built solid and finished neat',
    points: ['Outdoor fireplaces', 'Stone veneer', 'Chimneys', 'Planters & garden walls'],
    img: IMG.bcOutdoorFire,
  },
  {
    n: '04',
    title: 'Repairs & small jobs',
    line: 'Letterboxes, steps, sills and damaged brick',
    body: 'No job too small: brick letterboxes, steps, window sills, new door openings in existing walls and matching repairs to damaged brickwork',
    points: ['Brick letterboxes', 'Steps & window sills', 'New openings in brick walls', 'Damaged brick replaced'],
    img: IMG.letterbox,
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
  { title: 'Featured project one', note: 'Placeholder: brick type and job, suburb', main: IMG.hero, detail: IMG.redGable },
  { title: 'Featured project two', note: 'Placeholder: brick type and job, suburb', main: IMG.whiteFeature, detail: IMG.whiteFins },
  { title: 'Featured project three', note: 'Placeholder: brick type and job, suburb', main: IMG.redHome, detail: IMG.darkGable },
];

const P = BIZ.base;
export const PROJECTS: Project[] = [
  { title: 'Brick veneer home', tag: 'Brick', place: P, img: IMG.hero },
  { title: 'Feature gable', tag: 'Brick', place: P, img: IMG.redGable },
  { title: 'New build', tag: 'Brick', place: P, img: IMG.whiteFeature },
  { title: 'Brick letterbox', tag: 'Repairs', place: P, img: IMG.letterbox },
  { title: 'Outdoor fireplace', tag: 'Stone', place: P, img: IMG.bcOutdoorFire },
  { title: 'Blockwork', tag: 'Block', place: P, img: IMG.blockScaffold },
  { title: 'Brick repair', tag: 'Repairs', place: P, img: IMG.bcRepair },
  { title: 'Stone feature', tag: 'Stone', place: P, img: IMG.bcStoneFire },
];

// Real reviews (Google / Builderscrack), trimmed to the key lines.
// demo: true shows an "Example review" tag. Remove it for real reviews.
// avatar: optional reviewer photo path (Google profile pic); without one a coloured initial shows.
export const REVIEWS: { quote: string; who: string; where: string; avatar?: string; demo?: boolean }[] = [
  { quote: 'Placeholder review: paste a real Google or Builderscrack review here', who: 'Customer name', where: 'Google review', demo: true },
  { quote: 'Placeholder review: short and specific works best', who: 'Job, suburb', where: 'Builderscrack', demo: true },
  { quote: 'Placeholder review: pick ones that mention tidy, on time, quality', who: 'Job, suburb', where: 'Builderscrack', demo: true },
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
