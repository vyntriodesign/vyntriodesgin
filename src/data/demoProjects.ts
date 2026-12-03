export type DemoFilterCategory =
  | 'E-commerce'
  | 'SaaS'
  | 'Portfolio'
  | 'Landing Page'
  | 'Business Website';

export interface DemoProjectSpec {
  id: string;
  slug: string;
  index: string;
  name: string;
  tagline: string;
  industry: string;
  category: DemoFilterCategory;
  shortDescription: string;
  overview: string;
  designApproach: string;
  technologies: string[];
  heroImage: string;
  secondaryImage: string;
  palette: {
    bg: string;
    surface: string;
    text: string;
    accent: string;
  };
  features: string[];
  desktopUrl: string;
  isFeatured: boolean;
}

export const DEMO_PROJECTS: DemoProjectSpec[] = [
  {
    id: 'noire',
    slug: 'noire',
    index: '01',
    name: 'NOIRÉ',
    tagline: 'Minimal Luxury Fashion & Tailoring',
    industry: 'Luxury Fashion',
    category: 'E-commerce',
    shortDescription:
      'Editorial luxury fashion storefront featuring curated collections, product filtering, wishlist state, gallery switching, and slide-over bag checkout.',
    overview:
      'A fictional luxury couture concept crafted to demonstrate bespoke e-commerce storytelling, tactile material presentation, and fluid purchasing mechanics in an ivory-and-obsidian palette.',
    designApproach:
      'High-contrast Cormorant Garamond serif headlines paired with crisp charcoal stone surfaces, disciplined whitespace, and instant non-blocking cart & wishlist drawers.',
    technologies: ['React 19', 'TypeScript', 'GSAP', 'Tailwind CSS', 'Cart State'],
    heroImage: '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
    secondaryImage: '/src/assets/images/project_velour_atelier_1796321670047.jpg',
    palette: {
      bg: '#0B0B0C',
      surface: '#141416',
      text: '#F5F2EB',
      accent: '#C2A878',
    },
    features: [
      'Cinematic collection hero & lookbook editorial',
      'Category & price filtering with quick wishlist toggles',
      'Interactive Product Detail drawer with multi-angle gallery',
      'Slide-over shopping bag & demo checkout validation',
    ],
    desktopUrl: 'noire-maison.demo',
    isFeatured: true,
  },
  {
    id: 'nexora',
    slug: 'nexora',
    index: '02',
    name: 'NEXORA',
    tagline: 'Real-Time Revenue & Telemetry Intelligence',
    industry: 'Cloud Analytics & SaaS',
    category: 'SaaS',
    shortDescription:
      'Dark-mode SaaS platform combining a high-conversion product landing experience with an interactive live analytics workspace, charts, pricing matrix, and auth UI.',
    overview:
      'A fictional enterprise telemetry SaaS concept demonstrating dense tabular alignment, multi-view dashboard switching, interactive SVG charting, and transparent pricing matrices.',
    designApproach:
      'Deep slate night surfaces with hairline structural borders, monospace tabular numerals, and restrained electric sky accents strictly scoped to live data series.',
    technologies: ['React 19', 'TypeScript', 'Interactive SVG Charts', 'GSAP', 'Tailwind CSS'],
    heroImage: '/src/assets/images/project_solaris_fintech_1796321669125.jpg',
    secondaryImage: '/src/assets/images/project_verve_spatial_1796321670046.jpg',
    palette: {
      bg: '#090D16',
      surface: '#111827',
      text: '#F8FAFC',
      accent: '#38BDF8',
    },
    features: [
      'Interactive embedded analytics workspace with view tabs',
      'Live time-window switching (7D / 30D / 90D) across SVG charts',
      'Monthly & Annual pricing toggle with comparison table',
      'Interactive Sign-in & Workspace Creation modal UI',
    ],
    desktopUrl: 'app.nexora-cloud.demo',
    isFeatured: true,
  },
  {
    id: 'atelier',
    slug: 'atelier',
    index: '03',
    name: 'ATELIER',
    tagline: 'Spatial Architecture & Interior Practice',
    industry: 'Architecture & Interiors',
    category: 'Portfolio',
    shortDescription:
      'Editorial ivory-and-charcoal architectural studio portfolio featuring horizontal project scrolling, spatial monographs, practice services, and commission inquiries.',
    overview:
      'A fictional architectural monograph concept designed around serene limestone proportions, horizontal gallery pacing, and unhurried spatial documentation.',
    designApproach:
      'Warm ivory canvas (#F4F1EA) paired with crisp charcoal typography, measured hairline dividers, and smooth horizontal gallery controls.',
    technologies: ['React 19', 'GSAP ScrollTrigger', 'TypeScript', 'Editorial Grid'],
    heroImage: '/src/assets/images/project_aether_arch_1796321669438.jpg',
    secondaryImage: '/src/assets/images/studio_about_editorial_1796321671589.jpg',
    palette: {
      bg: '#F4F1EA',
      surface: '#EAE5DC',
      text: '#1C1B19',
      accent: '#8C6B4F',
    },
    features: [
      'Horizontal architectural project showcase with scroll controls',
      'Interactive case study view with blueprint specs & gallery',
      'Studio philosophy, discipline index & architectural services',
      'Commission inquiry form with client-side validation',
    ],
    desktopUrl: 'atelier-spatial.demo',
    isFeatured: true,
  },
  {
    id: 'form-and-frame',
    slug: 'form-and-frame',
    index: '04',
    name: 'FORM & FRAME',
    tagline: 'Digital Direction & Brand Systems Agency',
    industry: 'Creative Agency',
    category: 'Landing Page',
    shortDescription:
      'Asymmetric creative agency flagship showcasing oversized typography, kinetic GSAP reveals, services index, creative process, and fictional brand case work.',
    overview:
      'A fictional creative agency landing page demonstrating high-impact editorial typography, asymmetric visual rhythm, and structured capability storytelling.',
    designApproach:
      'Raw bone paper backdrop contrasted with pitch-black ink blocks and restrained vermilion accents for primary call-to-actions.',
    technologies: ['React 19', 'GSAP', 'ScrollTrigger', 'TypeScript', 'Tailwind CSS'],
    heroImage: '/src/assets/images/demo_form_frame_1796324938470.jpg',
    secondaryImage: '/src/assets/images/project_verve_spatial_1796321670046.jpg',
    palette: {
      bg: '#EFECE6',
      surface: '#E4E0D8',
      text: '#0D0D0D',
      accent: '#D94E28',
    },
    features: [
      'GSAP animated oversized asymmetric hero lockup',
      'Interactive services & creative process breakdown',
      'Selected agency work showcase with hover aperture reveals',
      'Clearly labeled fictional client perspectives & contact CTA',
    ],
    desktopUrl: 'formandframe.demo',
    isFeatured: true,
  },
  {
    id: 'pulse',
    slug: 'pulse',
    index: '05',
    name: 'PULSE',
    tagline: 'Athletic Conditioning & Performance Club',
    industry: 'Fitness & Wellness',
    category: 'Business Website',
    shortDescription:
      'High-energy athletic club experience with interactive weekly class schedules, coach profiles, membership tier selector, facilities showcase, and trial booking form.',
    overview:
      'A fictional performance training club website balancing bold condensed Oswald typography, matte carbon surfaces, and practical interactive class scheduling.',
    designApproach:
      'Carbon black architectural surfaces paired with sharp volt-lime action points reserved exclusively for active class reservations and membership CTAs.',
    technologies: ['React 19', 'TypeScript', 'GSAP', 'Schedule Filtering', 'Tailwind CSS'],
    heroImage: '/src/assets/images/demo_pulse_fitness_1796324936485.jpg',
    secondaryImage: '/src/assets/images/project_kinetik_ev_1796321668586.jpg',
    palette: {
      bg: '#090A0C',
      surface: '#14161A',
      text: '#FFFFFF',
      accent: '#C8FF00',
    },
    features: [
      'Day-of-week class timetable filter & spot reservation state',
      'Coach roster with discipline specialties & credentials',
      'Tiered membership comparison with billing cycle switch',
      'Facilities gallery & club trial inquiry form UI',
    ],
    desktopUrl: 'pulse-club.demo',
    isFeatured: true,
  },
  {
    id: 'maison',
    slug: 'maison',
    index: '06',
    name: 'MAISON',
    tagline: 'Contemporary Tasting Room & Wine Cellar',
    industry: 'Fine Dining Hospitality',
    category: 'Business Website',
    shortDescription:
      'Warm atmospheric restaurant website featuring an interactive multi-course menu with dietary filters, culinary gallery, chef story, and table reservation UI.',
    overview:
      'A fictional Michelin-inspired dining destination crafted to showcase warm hospitality pacing, tactile menu exploration, and frictionless reservation booking.',
    designApproach:
      'Deep espresso charcoal tones, warm parchment typography, antique amber highlights, and candlelit photography.',
    technologies: ['React 19', 'TypeScript', 'GSAP', 'Menu Filtering', 'Tailwind CSS'],
    heroImage: '/src/assets/images/demo_maison_dining_1796324937147.jpg',
    secondaryImage: '/src/assets/images/project_velour_atelier_1796321670047.jpg',
    palette: {
      bg: '#12100E',
      surface: '#1C1815',
      text: '#F2ECE1',
      accent: '#C99E5B',
    },
    features: [
      'Interactive course tabs & dietary preference filtering',
      'Culinary story & private cellar gallery',
      'Interactive table reservation form with confirmation receipt',
      'Location, evening seating hours & dress-code guide',
    ],
    desktopUrl: 'maison-table.demo',
    isFeatured: true,
  },
  {
    id: 'haven',
    slug: 'haven',
    index: '07',
    name: 'HAVEN',
    tagline: 'Architectural Residences & Coastal Estates',
    industry: 'Luxury Real Estate',
    category: 'Business Website',
    shortDescription:
      'Architectural real estate platform featuring live property search, typology & bedroom filters, multi-image property detail view, and private tour scheduling.',
    overview:
      'A fictional architectural real estate brokerage showcasing coastal residences and modern penthouses with crystal-clear search filtering and quiet editorial framing.',
    designApproach:
      'Crisp alabaster surfaces, deep pine-slate typography, generous photography ratios, and tabular architectural specifications.',
    technologies: ['React 19', 'TypeScript', 'Search & Filters', 'GSAP', 'Tailwind CSS'],
    heroImage: '/src/assets/images/demo_haven_estate_1796324937368.jpg',
    secondaryImage: '/src/assets/images/project_aether_arch_1796321669438.jpg',
    palette: {
      bg: '#FAF9F6',
      surface: '#EFECE4',
      text: '#1A2220',
      accent: '#7A6A4F',
    },
    features: [
      'Live keyword search with typology & bedroom filters',
      'Curated architectural residence listing grid',
      'Interactive Property Detail modal with image switcher & specs',
      'Private viewing request form with validation',
    ],
    desktopUrl: 'haven-estates.demo',
    isFeatured: true,
  },
  {
    id: 'alex-morgan',
    slug: 'alex-morgan',
    index: '08',
    name: 'ALEX MORGAN',
    tagline: 'Principal Product & Design Engineer',
    industry: 'Personal Portfolio',
    category: 'Portfolio',
    shortDescription:
      'Monochrome personal portfolio featuring oversized GSAP intro choreography, career timeline, skills index, interactive case study reader, and direct contact UI.',
    overview:
      'A fictional creative technologist portfolio demonstrating stark Swiss-editorial clarity, disciplined typographic hierarchy, and tactile case study inspection.',
    designApproach:
      'Pure paper white canvas (#F8F8F6), stark ink-black typography, Leica monochrome portraiture, and clean hairline dividers.',
    technologies: ['React 19', 'GSAP', 'ScrollTrigger', 'TypeScript', 'Tailwind CSS'],
    heroImage: '/src/assets/images/demo_alex_morgan_1796324937345.jpg',
    secondaryImage: '/src/assets/images/project_kinetik_ev_1796321668586.jpg',
    palette: {
      bg: '#F8F8F6',
      surface: '#ECECE8',
      text: '#0A0A0A',
      accent: '#18181B',
    },
    features: [
      'Oversized monochrome typographic introduction',
      'Structured career timeline & engineering capability index',
      'Interactive Case Study reader drawer with outcomes & stack',
      'Direct studio inquiry form with instant validation feedback',
    ],
    desktopUrl: 'alexmorgan.demo',
    isFeatured: true,
  },
];
