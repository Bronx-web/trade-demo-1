// West Bricklaying Waikato Ltd: all business content for the preview site.
// Sources: Builderscrack profile + West Bricklaying Facebook page (Dec 2026).
// Every page reads from here, so edits for the client happen in one place.

export const BIZ = {
  name: 'West Bricklaying Waikato Ltd',
  short: 'West Bricklaying',
  owner: 'Dave',
  established: 2015,
  phoneDisplay: '021 0863 3658',
  phoneHref: 'tel:+642108633658',
  whatsappHref: 'https://wa.me/642108633658',
  facebookHref: 'https://www.facebook.com/profile.php?id=61592221902412',
  builderscrackHref: 'https://builderscrack.co.nz/tradies/1vwengkc/west-bricklaying-waikato-ltd',
  base: 'Hamilton',
  region: 'Waikato',
  areas: ['Hamilton', 'Waikato', 'Waipā', 'Matamata-Piako'],
  credentials: [
    'Trade-qualified bricklayer',
    'Member, Master Brick & Blocklayers',
    'Public liability insured',
    'ID & NZBN verified (Builderscrack)',
  ],
  ratings: {
    google: { score: '4.9', count: 14 },
    builderscrack: { score: '5.0', count: 27 },
  },
};

const I = (f: string) => `/images/west/${f}`;

export const IMG = {
  logo: I('logo.jpg'),
  logoBlack: I('logo-black.png'),
  logoWhite: I('logo-white.png'),
  hero: I('hero-black-brick-home.jpg'),
  texture: I('dark-brick-texture.jpg'),
  trowel: I('trowel-and-brick.jpg'),
  redGable: I('red-brick-gable-pillar.jpg'),
  redGableHd: I('red-brick-gable-hd.jpg'), // 2x upscaled + sharpened for full-width banners
  redHome: I('red-brick-home.jpg'),
  letterbox: I('brick-letterbox.jpg'),
  blackHome2: I('black-brick-home-2.jpg'),
  whiteFeature: I('white-brick-feature-home.jpg'),
  whiteFins: I('white-brick-fins.jpg'),
  whiteGarage: I('white-brick-garage.jpg'),
  darkGable: I('dark-brick-gable.jpg'),
  blockScaffold: I('blockwork-scaffold.jpg'),
  chimney: I('chimney-scaffold.jpg'),
  creamCorner: I('cream-brick-corner.jpg'),
  redWide: I('red-brick-wide.jpg'),
  whiteColumns: I('white-stone-columns.jpg'),
  bcRedBuild: I('bc-red-brick-build.jpg'),
  bcBlock: I('bc-block-extension.jpg'),
  bcPainted: I('bc-painted-brick-home.jpg'),
  bcPaintedDetail: I('bc-painted-brick-detail.jpg'),
  bcRepair: I('bc-brick-repair.jpg'),
  bcPlanter: I('bc-brick-planter.jpg'),
  bcCream: I('bc-cream-brick-wall.jpg'),
  bcStoneFire: I('bc-stone-fireplace.jpg'),
  bcOutdoorFire: I('bc-outdoor-fireplace.jpg'),
  bcLetterbox: I('bc-letterbox.jpg'),
};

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
    line: 'New builds in clay, concrete and painted brick.',
    body: 'Full brick veneer for new homes and additions, from classic red clay to black-on-black and painted finishes. We work to the builder’s programme and keep the site ready for the next trade.',
    points: ['New builds & extensions', 'Clay, concrete & German brick', 'Painted & feature brickwork', 'Gables, pillars & fins'],
    img: IMG.redHome,
  },
  {
    n: '02',
    title: 'Blockwork',
    line: 'Block walls, foundations and garages, built true.',
    body: 'Structural and feature blockwork for foundations, garages, retaining and boundary walls. Set out square, laid level and filled to spec.',
    points: ['Block foundations', 'Garages & boundary walls', 'Retaining walls', 'Commercial blockwork'],
    img: IMG.blockScaffold,
  },
  {
    n: '03',
    title: 'Stone & outdoor living',
    line: 'Fireplaces, chimneys and outdoor rooms.',
    body: 'Stone-veneer fireplaces, outdoor kitchens and chimneys that turn a patio into somewhere you actually use. Built solid, finished neat.',
    points: ['Outdoor fireplaces', 'Stone veneer', 'Chimneys', 'Planters & garden walls'],
    img: IMG.bcOutdoorFire,
  },
  {
    n: '04',
    title: 'Repairs & small jobs',
    line: 'Letterboxes, steps, sills and damaged brick.',
    body: 'No job too small. Brick letterboxes, steps, window sills, new door openings in existing walls and matching repairs to damaged brickwork.',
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
  {
    title: 'Black on black',
    note: 'Dark brick veneer with timber accents. New build, Waikato.',
    main: IMG.hero,
    detail: IMG.blackHome2,
  },
  {
    title: 'White brick feature home',
    note: 'Light brick with split vertical fins. New build, Hamilton.',
    main: IMG.whiteFeature,
    detail: IMG.whiteFins,
  },
  {
    title: 'Red brick new build',
    note: 'Blended red clay brick with full-height pillars. Hamilton.',
    main: IMG.redHome,
    detail: IMG.redGable,
  },
];

export const PROJECTS: Project[] = [
  { title: 'Black-on-black veneer', tag: 'Brick', place: 'Waikato', img: IMG.hero },
  { title: 'Red brick gable & pillar', tag: 'Brick', place: 'Hamilton', img: IMG.redGable },
  { title: 'White brick feature home', tag: 'Brick', place: 'Hamilton', img: IMG.whiteFeature },
  { title: 'Brick letterbox', tag: 'Repairs', place: 'Hamilton', img: IMG.letterbox },
  { title: 'Charcoal brick gable', tag: 'Brick', place: 'Waikato', img: IMG.darkGable },
  { title: 'Painted brick garage', tag: 'Brick', place: 'Hamilton', img: IMG.whiteGarage },
  { title: 'Outdoor fireplace', tag: 'Stone', place: 'Waikato', img: IMG.bcOutdoorFire },
  { title: 'Blockwork in progress', tag: 'Block', place: 'Hamilton', img: IMG.blockScaffold },
  { title: 'Vertical brick fins', tag: 'Brick', place: 'Hamilton', img: IMG.whiteFins },
  { title: 'Red brick new build', tag: 'Brick', place: 'Hamilton', img: IMG.redHome },
  { title: 'Stone veneer fireplace', tag: 'Stone', place: 'Waikato', img: IMG.bcStoneFire },
  { title: 'Chimney build', tag: 'Brick', place: 'Waikato', img: IMG.chimney },
  { title: 'Black brick home', tag: 'Brick', place: 'Waikato', img: IMG.blackHome2 },
  { title: 'Cream brick corner', tag: 'Brick', place: 'Hamilton', img: IMG.creamCorner },
  { title: 'Painted brick home', tag: 'Brick', place: 'Hamilton', img: IMG.bcPainted },
  { title: 'Block extension', tag: 'Block', place: 'Waikato', img: IMG.bcBlock },
  { title: 'Brick repair', tag: 'Repairs', place: 'Hamilton', img: IMG.bcRepair },
  { title: 'Painted letterbox', tag: 'Repairs', place: 'Hamilton', img: IMG.bcLetterbox },
  { title: 'Brick planter', tag: 'Repairs', place: 'Hamilton', img: IMG.bcPlanter },
  { title: 'Cream brick wall', tag: 'Brick', place: 'Hamilton', img: IMG.bcCream },
  { title: 'Red brick, under way', tag: 'Brick', place: 'Waikato', img: IMG.bcRedBuild },
  { title: 'Rendered stone columns', tag: 'Stone', place: 'Hamilton', img: IMG.whiteColumns },
];

// Real reviews (Google + Builderscrack), trimmed to the key lines, spelling tidied.
export const REVIEWS = [
  {
    quote:
      'Dave from West Bricklaying Waikato did an excellent job repairing my small brick window sill. His workmanship was neat and precise. He clearly takes pride in what he does.',
    who: 'Haylee F.',
    where: 'Google review',
  },
  {
    quote:
      'Dave did an excellent job, completed quickly with the site left clean and tidy afterwards. He offered good advice during quoting.',
    who: 'Brick windows, Forest Lake',
    where: 'Builderscrack',
  },
  {
    quote: 'Amazing work, very easy communication, beautiful workmanship. 10/10 recommend.',
    who: 'Brick mail box, Rototuna',
    where: 'Builderscrack',
  },
];

export const PILLARS = [
  { title: 'Square set-out', body: 'Lines, levels and corners checked before the first course goes down.' },
  { title: 'Clean joints', body: 'Consistent mortar and tidy joints, course after course.' },
  { title: 'Tidy site', body: 'We clean up as we go and leave it ready for the next trade.' },
];

export const PROCESS = [
  { n: '01', title: 'Quote', body: 'Free quote on site or from plans, with honest advice on brick and detail.' },
  { n: '02', title: 'Set-out', body: 'We confirm levels, openings and timing with you or your builder.' },
  { n: '03', title: 'Build', body: 'Laid by trade-qualified hands, checked as we go.' },
  { n: '04', title: 'Clean-up', body: 'Brickwork washed down, site cleared, ready for the next trade.' },
];
