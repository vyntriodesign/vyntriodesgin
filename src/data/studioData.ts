export type ProjectCategory =
  | 'Web Experiences'
  | 'E-Commerce'
  | 'Web Apps'
  | '3D & Motion';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  client: string;
  industry: string;
  category: ProjectCategory;
  year: string;
  services: string[];
  shortDescription: string;
  overview: string;
  objectives: string[];
  designApproach: string;
  technologies: string[];
  heroImage?: string;
  useInteractive3DPreview?: boolean;
  cardTone: 'dark' | 'light';
  metrics: ProjectMetric[];
  desktopHighlight: {
    headline: string;
    subline: string;
    url: string;
  };
  mobileHighlight: {
    headline: string;
    actionLabel: string;
  };
  galleryNotes: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  outcome: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  designation: string;
  company: string;
  location: string;
  linkType: 'LinkedIn' | 'Website';
  initials: string;
  isSamplePlaceholder: boolean;
}

export interface StudioStat {
  id: string;
  value: number;
  suffix: string;
  headline: string;
  label: string;
  detail: string;
}

export interface TeamNetworkRole {
  name: string;
  role: string;
}

export interface CapabilityPillar {
  number: string;
  title: string;
  description: string;
  visualType: 'optics' | 'aperture' | 'orbital' | 'monolith';
}

export interface IndustrySector {
  id: string;
  name: string;
  tagline: string;
  previewSlug: string;
  uiPrompt: string;
  metricsPreview: string;
}

export interface TechStackCategory {
  category: string;
  items: { name: string; role: string }[];
}

export const STUDIO_INFO = {
  brandName: 'Vyntrio',
  fullName: 'VYNTRIO DESIGN',
  tagline:
    'Harnessing Cutting-Edge Visualization & Web Engineering to Transform Vision into Tailored Digital Reality.',
  email: 'hello@vyntrio.design',
  phone: '+91 80 4128 9400',
  address: 'Indiranagar 100ft Road, Bengaluru · Global Remote',
  locations: 'Bengaluru · Mumbai · Worldwide',
  timezone: 'IST (UTC+5:30) / Global Remote',
  copyright: '© 2026 VYNTRIO DESIGN. All rights reserved.',
  socials: [
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Behance', url: 'https://behance.net' },
    { name: 'Dribbble', url: 'https://dribbble.com' },
  ],
};

export const STUDIO_MEDIA = {
  aboutEditorial: '/src/assets/images/studio_about_editorial_1796321671589.jpg',
};

export const ARCHITECTURE_PILLARS = [
  { id: 'brand', label: 'Brand', detail: 'Identity & Positioning' },
  { id: 'web', label: 'Web', detail: 'React & Custom Builds' },
  { id: 'motion', label: 'Motion', detail: 'GSAP & 3D WebGL' },
  { id: 'marketing', label: 'Growth', detail: 'SEO & Conversion' },
];

export const PROJECTS: Project[] = [
  {
    id: 'velour-atelier',
    slug: 'velour-atelier',
    index: '01',
    title: 'Velour Atelier',
    client: 'Maison Velour',
    industry: 'Luxury Fragrance & E-Commerce',
    category: 'E-Commerce',
    year: '2025',
    services: ['E-Commerce Development', 'Brand Storytelling', 'Custom Checkout'],
    shortDescription:
      'Tactile headless storefront blending sculptural product photography with effortless editorial shopping flows.',
    overview:
      'Maison Velour crafts small-batch botanical extracts bottled in hand-finished glass and brushed brass. We engineered a bespoke headless storefront where sensory storytelling seamlessly transitions into a frictionless checkout.',
    objectives: [
      'Elevate average order value through curated scent-pairing narratives',
      'Replace sluggish template cart drawers with instant optimistic transitions',
      'Maintain ultra-crisp photography across retina desktop and mobile screens',
    ],
    designApproach:
      'Warm travertine tones, sunlit shadow play, and editorial pacing create an unhurried boutique atmosphere while keeping checkout interactions under two taps.',
    technologies: ['React', 'Headless Commerce API', 'GSAP', 'Stripe', 'Edge CDN'],
    heroImage: '/src/assets/images/project_velour_atelier_1796321670047.jpg',
    cardTone: 'light',
    metrics: [
      { label: 'Checkout Completion', value: '+41%' },
      { label: 'Average Order Value', value: '+28%' },
      { label: 'Global Storefront Uptime', value: '99.99%' },
    ],
    desktopHighlight: {
      headline: 'Botanical Alchemy in Hand-Poured Glass.',
      subline: 'Editioned fragrances crafted in Grasse and Bengaluru.',
      url: 'velour-atelier.com',
    },
    mobileHighlight: {
      headline: 'Extrait No. 04',
      actionLabel: 'Add to Bag',
    },
    galleryNotes: [
      'Full-bleed warm travertine framing with interactive scent profile notes',
      'Slide-over editorial bag drawer with live complimentary sample selection',
    ],
  },
  {
    id: 'aether-architects',
    slug: 'aether-architects',
    index: '02',
    title: 'Aether Architects',
    client: 'Aether Spatial Practice',
    industry: 'Architecture & Spatial Design',
    category: 'Web Experiences',
    year: '2026',
    services: ['Editorial Web Design', 'Custom React Build', 'Motion Direction'],
    shortDescription:
      'A serene, brutalist digital monograph presenting coastal concrete residences and civic pavilions across India and Europe.',
    overview:
      'Aether Architects sought an online presence that respected architectural silence, natural proportion, and material texture. Every transition was tuned to feel like turning heavy archival linen paper.',
    objectives: [
      'Showcase large-format architectural photography without interface clutter',
      'Build an intuitive project index filterable by typology and climate zone',
      'Create seamless page transitions between spatial case studies',
    ],
    designApproach:
      'Generous negative space alternates with deep obsidian gallery rooms, using clip-path aperture reveals and measured horizontal cadence.',
    technologies: ['React 19', 'Lenis Smooth Scroll', 'GSAP', 'Headless CMS', 'TypeScript'],
    heroImage: '/src/assets/images/project_aether_arch_1796321669438.jpg',
    cardTone: 'dark',
    metrics: [
      { label: 'Inbound Commission Inquiries', value: '3.2x' },
      { label: 'Portfolio Depth Viewed', value: '86%' },
      { label: 'Mobile Speed Index', value: '0.9s' },
    ],
    desktopHighlight: {
      headline: 'Board-Formed Concrete Meets Tidal Light.',
      subline: 'Monograph archive across 18 built residences and cultural spaces.',
      url: 'aether-practice.studio',
    },
    mobileHighlight: {
      headline: 'Monograph Index',
      actionLabel: 'Explore Blueprints',
    },
    galleryNotes: [
      'Asymmetric grid pairing twilight elevation photography with floorplate notes',
      'Smooth aperture transition from index list to full-screen gallery',
    ],
  },
  {
    id: 'kinetik-mobility',
    slug: 'kinetik-mobility',
    index: '03',
    title: 'Kinetik Mobility',
    client: 'Kinetik Automotive AG',
    industry: 'Electric Mobility & Automotive',
    category: '3D & Motion',
    year: '2026',
    services: ['Website Design', '3D WebGL Configurator', 'GSAP Storytelling'],
    shortDescription:
      'Flagship digital launch platform and real-time vehicle showcase engineered for a next-generation electric hypercar.',
    overview:
      'Kinetik needed a flagship digital destination capable of communicating 1,400 horsepower of silent architectural engineering without relying on conventional automotive templates. We crafted a dark, monolithic launch narrative anchored by tactile scroll choreography.',
    objectives: [
      'Translate physical carbon-fiber aerodynamics into responsive browser motion',
      'Enable instant reservation inquiries across European and APAC markets',
      'Maintain sub-1.5s first contentful paint alongside rich WebGL geometry',
    ],
    designApproach:
      'We paired razor-sharp architectural grid lines with low-key studio lighting, staggered headline reveals, and precision telemetry typography to mirror the vehicle cockpit.',
    technologies: ['React 19', 'TypeScript', 'Three.js', 'GSAP ScrollTrigger', 'Tailwind CSS'],
    heroImage: '/src/assets/images/project_kinetik_ev_1796321668586.jpg',
    cardTone: 'dark',
    metrics: [
      { label: 'Reservation Conversion', value: '+64%' },
      { label: 'Avg. Session Dwell', value: '4m 18s' },
      { label: 'Lighthouse Performance', value: '98/100' },
    ],
    desktopHighlight: {
      headline: 'Silent Velocity. Sculpted in Carbon.',
      subline: 'Interactive aerodynamics, torque vectoring specs & private allocation.',
      url: 'kinetik-mobility.com',
    },
    mobileHighlight: {
      headline: 'Configure Edition 01',
      actionLabel: 'Reserve Allocation',
    },
    galleryNotes: [
      'Full-bleed dusk pavilion reveal with real-time scroll lighting shifts',
      'Modular specification drawer with tabular performance comparisons',
    ],
  },
  {
    id: 'solaris-capital',
    slug: 'solaris-capital',
    index: '04',
    title: 'Solaris Capital',
    client: 'Solaris Quantitative Partners',
    industry: 'FinTech & Institutional SaaS',
    category: 'Web Apps',
    year: '2025',
    services: ['Web Application', 'Design System', 'Full-Stack Engineering'],
    shortDescription:
      'Institutional treasury dashboard and brand flagship designed around precision hardware aesthetics and zero-latency clarity.',
    overview:
      'Solaris Capital manages cross-border liquidity for high-growth technology enterprises. They approached Vyntrio to unify their public positioning and client analytics portal under one cohesive industrial-grade design system.',
    objectives: [
      'Eliminate visual fatigue across multi-currency portfolio views',
      'Establish unmistakable authority for institutional LP onboarding',
      'Deliver real-time tabular data hierarchy with zero layout shift',
    ],
    designApproach:
      'Inspired by anodized titanium instruments and Swiss financial broadsheets, we built a dark-mode-first interface grounded in tabular monospace precision.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'WebSockets'],
    heroImage: '/src/assets/images/project_solaris_fintech_1796321669125.jpg',
    cardTone: 'dark',
    metrics: [
      { label: 'LP Onboarding Time', value: '-45%' },
      { label: 'Daily Active Analysts', value: '4,200+' },
      { label: 'UI Latency Budget', value: '<16ms' },
    ],
    desktopHighlight: {
      headline: 'Institutional Liquidity Terminal.',
      subline: 'Real-time multi-currency execution and risk exposure modeling.',
      url: 'app.solaris-capital.io',
    },
    mobileHighlight: {
      headline: 'Treasury Snapshot',
      actionLabel: 'Approve Mandate',
    },
    galleryNotes: [
      'Hardware-inspired dark basalt palette with sharp hairline data grids',
      'Custom keyboard-navigable command bar for institutional operators',
    ],
  },
  {
    id: 'verve-spatial',
    slug: 'verve-spatial',
    index: '05',
    title: 'Verve Spatial',
    client: 'Verve Computing Labs',
    industry: 'Spatial Computing & AI',
    category: '3D & Motion',
    year: '2026',
    services: ['Interactive 3D', 'Creative Engineering', 'Brand Platform'],
    shortDescription:
      'Kinetic WebGL launch experience and developer documentation platform for a spatial operating engine.',
    overview:
      'Verve builds spatial rendering SDKs for industrial robotics and architecture. We translated their complex spatial math into an evocative monolith experience that reacts fluidly to cursor velocity and scroll depth.',
    objectives: [
      'Demonstrate real-time spatial rendering directly in the browser',
      'Unify developer documentation with an iconic brand narrative',
      'Attract Series B enterprise partnerships across North America and India',
    ],
    designApproach:
      'Obsidian glass prisms, brushed aluminum orbital rings, and razor-sharp monochrome typography convey deep technical rigor without visual noise.',
    technologies: ['React 19', 'Three.js', 'Custom GLSL', 'GSAP', 'MDX'],
    heroImage: '/src/assets/images/project_verve_spatial_1796321670046.jpg',
    cardTone: 'dark',
    metrics: [
      { label: 'SDK Signups (30d)', value: '18.4k' },
      { label: 'Enterprise Demos', value: '+112%' },
      { label: 'Frame Stability', value: '60 FPS' },
    ],
    desktopHighlight: {
      headline: 'Spatial Intelligence at Browser Speed.',
      subline: 'Zero-overhead WebGPU and WebGL scene graph architecture.',
      url: 'vervespatial.dev',
    },
    mobileHighlight: {
      headline: 'Spatial SDK v3',
      actionLabel: 'Read Docs',
    },
    galleryNotes: [
      'Interactive kinetic gallery framing sculptural precision',
      'Seamless handoff between narrative showcase and technical reference',
    ],
  },
  {
    id: 'orion-acoustics',
    slug: 'orion-acoustics',
    index: '06',
    title: 'Orion Acoustics',
    client: 'Orion Reference Audio',
    industry: 'Precision Audio Hardware',
    category: 'E-Commerce',
    year: '2025',
    services: ['Interactive 3D Viewport', 'Custom E-Commerce', 'Performance SEO'],
    shortDescription:
      'Real-time interactive acoustic sculpture and direct-to-audiophile flagship built with procedural Three.js engineering.',
    overview:
      'Orion Reference Audio manufactures CNC-milled aluminum studio monitors. Instead of static product thumbnails, Vyntrio engineered an interactive 3D inspection chamber allowing listeners to explore chassis geometry and finish tolerances in real time.',
    objectives: [
      'Build a tactile 3D acoustic inspection experience with zero heavy downloads',
      'Streamline global direct-to-collector ordering across 24 countries',
      'Achieve top organic rankings for reference acoustic engineering keywords',
    ],
    designApproach:
      'Procedural PBR metallic shaders paired with stark studio contrast put the precision geometry at the center of the browsing journey.',
    technologies: ['React 19', 'Three.js PBR', 'Tailwind CSS', 'TypeScript', 'Lenis'],
    useInteractive3DPreview: true,
    cardTone: 'dark',
    metrics: [
      { label: 'Direct Pre-Orders', value: '+88%' },
      { label: 'Return Rate Reduction', value: '-31%' },
      { label: 'Organic Search Growth', value: '+190%' },
    ],
    desktopHighlight: {
      headline: 'CNC-Milled Acoustic Reference.',
      subline: 'Real-time 3D finish inspection and acoustic dispersion mapping.',
      url: 'orion-acoustics.audio',
    },
    mobileHighlight: {
      headline: 'Monolith M1',
      actionLabel: 'Inspect 3D Model',
    },
    galleryNotes: [
      'Live procedural WebGL viewport embedded directly into the product narrative',
      'Acoustic specification matrix engineered with crisp tabular alignment',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    index: '01',
    title: 'Website Design',
    summary:
      'Art-directed digital flagships crafted from scratch to command attention and clarify complex brand stories.',
    deliverables: [
      'UI/UX design',
      'Brand-focused web experiences',
      'Responsive interfaces',
      'Interactive prototypes',
    ],
    outcome: 'Editorial systems built for memorability and conversion.',
  },
  {
    id: 'website-development',
    index: '02',
    title: 'Website Development',
    summary:
      'Clean, resilient frontend and full-stack architecture engineered for sub-second speed and long-term scale.',
    deliverables: [
      'Custom React development',
      'Next.js applications',
      'Full-stack web development',
      'Performance optimization',
    ],
    outcome: 'Production-grade codebases with 95+ Core Web Vitals.',
  },
  {
    id: 'ecommerce-development',
    index: '03',
    title: 'E-commerce Development',
    summary:
      'Bespoke headless storefronts that elevate product perception and turn browsing into effortless purchasing.',
    deliverables: [
      'Custom online stores',
      'Product experiences',
      'Shopping cart systems',
      'Payment integrations',
    ],
    outcome: 'High-converting commerce built without template constraints.',
  },
  {
    id: 'web-applications',
    index: '04',
    title: 'Web Applications',
    summary:
      'Purpose-built software interfaces, SaaS platforms, and internal operational tools designed with consumer-grade polish.',
    deliverables: [
      'SaaS platforms',
      'Admin dashboards',
      'Business management systems',
      'Custom application development',
    ],
    outcome: 'Complex workflows distilled into fast, intuitive software.',
  },
  {
    id: 'motion-interactive',
    index: '05',
    title: 'Motion & Interactive Experiences',
    summary:
      'Choreographed scroll narratives, WebGL worlds, and tactile micro-interactions that give brands an unmistakable signature.',
    deliverables: [
      'GSAP animations',
      'Scroll-based storytelling',
      '3D web experiences',
      'Interactive visual elements',
    ],
    outcome: '60 FPS GPU-composited motion that deepens engagement.',
  },
  {
    id: 'maintenance-optimization',
    index: '06',
    title: 'Website Maintenance & Optimization',
    summary:
      'Continuous technical stewardship, search architecture, and iterative tuning to keep flagship platforms sharp.',
    deliverables: [
      'Technical improvements',
      'SEO implementation',
      'Website performance',
      'Ongoing support',
    ],
    outcome: 'Sustained speed, security, and search visibility post-launch.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Immersion & Audit',
    description:
      'Understanding the business, audience, goals, and vision through stakeholder workshops, competitive mapping, and technical auditing.',
    deliverable: 'Strategic Brief & Experience Architecture',
  },
  {
    number: '02',
    title: 'Strategize',
    subtitle: 'Structure & Direction',
    description:
      'Planning the experience, structure, functionality, and technical direction so every page serves both brand equity and commercial outcomes.',
    deliverable: 'Information Architecture & Tech Blueprint',
  },
  {
    number: '03',
    title: 'Design',
    subtitle: 'Visual & Motion Craft',
    description:
      'Creating the visual identity, interface, and interaction system—pairing bespoke typography, art direction, and kinetic prototypes.',
    deliverable: 'High-Fidelity Design System & Prototypes',
  },
  {
    number: '04',
    title: 'Develop',
    subtitle: 'Engineering & WebGL',
    description:
      'Building a responsive, scalable, and high-performance website with clean TypeScript, GSAP choreography, and 3D pipelines.',
    deliverable: 'Production Codebase & Staging Environment',
  },
  {
    number: '05',
    title: 'Launch',
    subtitle: 'QA & Evolution',
    description:
      'Testing, optimizing, and delivering the final experience across devices, viewports, and search engines with seamless handover.',
    deliverable: 'Global Deployment & Performance Baseline',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'We were blown away by the precision and care Vyntrio brought to our project. Their team truly listened, collaborated seamlessly, and delivered a website that far exceeded our expectations.',
    clientName: 'Arjun Deshmukh',
    designation: 'President of Kinetik Mobility',
    company: 'Kinetik Automotive',
    location: 'Bengaluru, India',
    linkType: 'LinkedIn',
    initials: 'AD',
    isSamplePlaceholder: true,
  },
  {
    id: 't2',
    quote:
      'Vyntrio built a website that feels as architectural as the spaces we design. It captures our studio discipline perfectly and gives clients a first impression that matches our real-world work.',
    clientName: 'Elena Lindqvist',
    designation: 'Partner at Aether Architects',
    company: 'Aether Spatial',
    location: 'Zurich, Switzerland',
    linkType: 'Website',
    initials: 'EL',
    isSamplePlaceholder: true,
  },
  {
    id: 't3',
    quote:
      'Vyntrio turned a complex technical story into a clear, confident, and genuinely memorable web destination. The team moved fast, sweated every interaction, and built exactly what we needed.',
    clientName: 'Rohan Malhotra',
    designation: 'CEO of Verve Spatial',
    company: 'Verve Labs',
    location: 'Mumbai, India',
    linkType: 'LinkedIn',
    initials: 'RM',
    isSamplePlaceholder: true,
  },
  {
    id: 't4',
    quote:
      'Vyntrio gave us a secure, authoritative digital flagship that projects the exact precision our institutional partners expect. Their engineering craft put us ahead of the market.',
    clientName: 'Alexander Woltan',
    designation: 'Managing Director at Solaris',
    company: 'Solaris Capital',
    location: 'Singapore',
    linkType: 'LinkedIn',
    initials: 'AW',
    isSamplePlaceholder: true,
  },
];

export const STUDIO_STATS: StudioStat[] = [
  {
    id: 'projects',
    value: 48,
    suffix: '+',
    headline: 'projects',
    label: 'Projects Delivered',
    detail: 'digital products & flagship websites launched across India and worldwide (sample metric).',
  },
  {
    id: 'experiences',
    value: 120,
    suffix: '+',
    headline: 'experiences',
    label: 'Digital Experiences',
    detail: 'interactive interfaces, WebGL builds, and custom design systems engineered (sample metric).',
  },
  {
    id: 'satisfaction',
    value: 98,
    suffix: '%',
    headline: 'retention',
    label: 'Client Satisfaction',
    detail: 'partners continuing into long-term optimization and product retainers (sample metric).',
  },
];

export const TEAM_NETWORK: TeamNetworkRole[] = [
  { name: 'Creative Direction & Brand Systems', role: 'Bengaluru · Mumbai' },
  { name: 'Frontend Architecture & React 19', role: 'Core Engineering' },
  { name: 'Motion & Interactive 3D / WebGL', role: 'Spatial Experience' },
  { name: 'Full-Stack & Headless Commerce', role: 'Platform Systems' },
  { name: 'Performance & Technical SEO', role: 'Growth Stewardship' },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'Your website should be more than functional—it should resonate. We craft bespoke digital experiences that merge innovation with creativity, delivering intuitive, visually stunning platforms that reflect your brand essence and adapt to future scale.',
    visualType: 'optics',
  },
  {
    number: '02',
    title: 'E-Commerce & Growth',
    description:
      'Impactful digital commerce goes beyond checkout—it builds desire. We fuse strategy, speed, and storytelling to craft storefronts that engage audiences authentically and deliver measurable conversion lift.',
    visualType: 'aperture',
  },
  {
    number: '03',
    title: 'Design & Motion',
    description:
      'Design is your brand’s voice. We craft visual systems, oversized editorial typography, and GSAP/WebGL motion choreography that communicate authority, inspire trust, and turn first visits into lasting memory.',
    visualType: 'orbital',
  },
  {
    number: '04',
    title: 'Software Development',
    description:
      'We build custom web applications and SaaS interfaces that evolve with your business. By addressing complex operational workflows, our tailored platforms streamline execution and give your team an unmistakable edge.',
    visualType: 'monolith',
  },
];

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'tech-ai',
    name: 'Technology & AI',
    tagline: 'Spatial computing interfaces, developer flagships & kinetic product narratives.',
    previewSlug: 'verve-spatial',
    uiPrompt: 'What would you like to build today?',
    metricsPreview: '60 FPS WebGL · 18.4k SDK Signups',
  },
  {
    id: 'architecture-real-estate',
    name: 'Architecture & Real Estate',
    tagline: 'Editorial monographs and coastal architectural residences presented with restraint.',
    previewSlug: 'aether-architects',
    uiPrompt: 'Board-Formed Concrete & Light',
    metricsPreview: '3.2x Commission Inquiries · 0.9s LCP',
  },
  {
    id: 'saas-fintech',
    name: 'SaaS & FinTech',
    tagline: 'Precision treasury dashboards, analytics portals & high-trust enterprise software.',
    previewSlug: 'solaris-capital',
    uiPrompt: 'Institutional Liquidity Terminal',
    metricsPreview: '-45% Onboarding Time · <16ms UI',
  },
  {
    id: 'automotive-hardware',
    name: 'Mobility & Hardware',
    tagline: 'Interactive 3D product configurators and CNC-milled industrial showcases.',
    previewSlug: 'kinetik-mobility',
    uiPrompt: 'Real-Time 3D Finish Inspection',
    metricsPreview: '+64% Reservations · 98/100 Performance',
  },
  {
    id: 'luxury-ecommerce',
    name: 'Luxury & E-Commerce',
    tagline: 'Headless storefronts uniting editorial sensory storytelling with effortless checkout.',
    previewSlug: 'velour-atelier',
    uiPrompt: 'Botanical Extrait · Edition 04',
    metricsPreview: '+41% Checkout Completion · +28% AOV',
  },
];

export const TECH_STACK: TechStackCategory[] = [
  {
    category: 'Frontend & Frameworks',
    items: [
      { name: 'React 19', role: 'Component architecture & concurrent UI' },
      { name: 'Next.js', role: 'SSR, edge routing & SEO platforms' },
      { name: 'TypeScript', role: 'Strict type safety & domain modeling' },
      { name: 'Tailwind CSS 4', role: 'Design token & responsive layout systems' },
    ],
  },
  {
    category: 'Motion & Spatial 3D',
    items: [
      { name: 'GSAP & ScrollTrigger', role: 'Choreographed scroll timelines & pinning' },
      { name: 'Three.js / WebGL', role: 'Procedural PBR scenes & custom shaders' },
      { name: 'Lenis', role: 'Inertia-matched smooth scroll physics' },
      { name: 'Motion', role: 'Layout transitions & micro-interactions' },
    ],
  },
  {
    category: 'Backend & Commerce',
    items: [
      { name: 'Node.js & Express', role: 'Custom APIs & integration middleware' },
      { name: 'Headless CMS', role: 'Sanity, Strapi & structured editorial content' },
      { name: 'Headless Commerce', role: 'Shopify Storefront API & Stripe pipelines' },
      { name: 'Edge Infrastructure', role: 'Global CDN caching & zero-downtime CI/CD' },
    ],
  },
];
