export type ProductStatus = 'live' | 'client' | 'beta' | 'building' | 'idea';

export interface ProductFeature {
  title: string;
  detail: string;
}

export interface Product {
  slug: string;
  name: string;
  /** 'own' = an Orenty product, 'client' = built for a client. Client work never shows a waitlist. */
  kind: 'own' | 'client';
  outcome: string; // One outcome-led line in plain English
  description: string;
  features: ProductFeature[];
  audience: {
    forWho: string;
    problemSolved: string;
    keyBenefit: string;
  };
  accentColor: string; // product glow tint only
  status: ProductStatus;
  category: string;
  previewImage?: string;
  /** Public address. Only shown as a "Visit" button while status is 'live'. */
  websiteUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  outcome: string; // One outcome sentence
  bullets: [string, string, string];
  tags: string[];
  image: string;
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface LabStep {
  step: number;
  title: string;
  detail: string;
}

export interface LabChallenge {
  id: string;
  slug: string;
  code: string;
  title: string;
  problem: string;
  brief: string;
  track: 'Engineering' | 'Design' | 'Growth' | 'AI';
  difficulty: 'Core' | 'Advanced' | 'Pioneer';
  reward: string;
  rewardPool: string;
  deadline: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  category: string;
  summary: string;
  tags: string[];
  /** Links the case study to its page under /products and reuses its screenshot */
  productSlug?: string;
  /** Only confirmed client work is shown. Set to true once the project can be named publicly. */
  published: boolean;
}

export interface Founder {
  name: string;
  role: string;
  bio: string;
  focus: string[];
  image: string;
  imagePosition: string;
  linkedin: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    siteUrl: string;
  };
  navigation: NavLink[];
  /** Extra links that only appear in the mobile menu */
  navigationMore: NavLink[];
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: NavLink;
    ctaSecondary: NavLink;
    labLink: NavLink;
  };
  divisions: {
    headline: string;
    items: { title: string; description: string; linkText: string; href: string }[];
  };
  services: {
    headline: string;
    subheadline: string;
    items: ServiceItem[];
    processHeadline: string;
    process: ProcessStep[];
  };
  productsSection: {
    headline: string;
    subheadline: string;
    items: Product[];
  };
  products: Product[];
  caseStudies: CaseStudy[];
  lab: {
    headline: string;
    subheadline: string;
    steps: LabStep[];
    challenges: LabChallenge[];
    ownershipNote: string;
    reviewTime: string;
  };
  founders: {
    headline: string;
    subheadline: string;
    people: Founder[];
  };
  faq: FaqItem[];
  finalCta: {
    headline: string;
    subheadline: string;
    ctaPrimary: NavLink;
    ctaSecondary: NavLink;
    assurances: string[];
  };
  contact: {
    email: string;
    location: string;
    /** Digits only with country code, e.g. '919876543210'. The WhatsApp option stays hidden while empty. */
    whatsappNumber: string;
    services: { id: string; label: string; detail: string }[];
    budgets: { id: string; label: string }[];
    assurances: string[];
  };
  footer: {
    description: string;
    socials: NavLink[];
  };
}

export const productsList: Product[] = [
  {
    slug: 'syncedin',
    name: 'SyncedIn',
    kind: 'own',
    outcome: 'An AI-powered network that connects people to the right people.',
    description:
      'A professional network that removes the noise. SyncedIn matches collaborators and founders based on real goals, verified skills, and shared working styles.',
    features: [
      { title: 'Goal-based matching', detail: 'Matches are based on active goals and what a project needs right now.' },
      { title: 'Warm introductions', detail: 'Every introduction comes with context, so the first meeting is already useful.' },
      { title: 'Relevance scoring', detail: 'Cold sales messages and clutter are filtered out before they reach you.' },
    ],
    audience: {
      forWho: 'Founders, senior engineers, and startup operators looking for serious collaborators.',
      problemSolved: 'Replaces cold pitches and spam with matching based on shared goals.',
      keyBenefit: 'Find co-builders whose skills complement yours and who work at your pace.',
    },
    accentColor: '#7C5CFF',
    status: 'building',
    category: 'AI networking',
    previewImage: '/products/syncedin-preview.webp',
    websiteUrl: 'https://rightin.vercel.app/',
  },
  {
    slug: 'fanbase',
    name: 'Fanbase',
    kind: 'own',
    outcome: 'A home for creators and their communities.',
    description:
      'A platform where creators own their audience. Direct communication channels, membership tiers, and digital products without algorithmic interference.',
    features: [
      { title: 'Direct channels', detail: 'Broadcasts and live sessions reach every follower, with no algorithm in between.' },
      { title: 'Memberships and drops', detail: 'Simple membership tiers, digital drops and supporter contributions.' },
      { title: 'An audience you own', detail: 'Subscriber relationships and email contacts belong to the creator.' },
    ],
    audience: {
      forWho: 'Independent creators, writers, educators, and community builders.',
      problemSolved: 'Creators stop depending on an algorithm to reach the people who follow them.',
      keyBenefit: 'Direct channels, an email list you own, and memberships that are easy to join.',
    },
    accentColor: '#FF66B2',
    status: 'building',
    category: 'Creator platform',
    previewImage: '/products/fanbase-preview.webp',
    websiteUrl: 'https://fanbase-pink.vercel.app/',
  },
  {
    slug: 'job-pilot',
    name: 'Job Pilot',
    kind: 'own',
    outcome: 'AI that tailors your resume and prepares you for interviews.',
    description:
      'A career assistant that adapts your resume to a specific job posting and generates realistic practice interviews with feedback as you go.',
    features: [
      { title: 'Resume tailoring', detail: 'Your resume is matched to the keywords in each job description.' },
      { title: 'Practice interviews', detail: 'Voice and text practice sessions with tips you can act on.' },
      { title: 'Application tracking', detail: 'Deadlines and follow-up reminders stay organised in one place.' },
    ],
    audience: {
      forWho: 'Active job seekers, career changers, and engineering candidates.',
      problemSolved: 'Takes the guesswork out of applicant tracking systems and interview preparation.',
      keyBenefit: 'A resume aligned to the role, and practice interviews that feel like the real one.',
    },
    accentColor: '#38D6FF',
    status: 'building',
    category: 'Career intelligence',
    previewImage: '/products/job-pilot-preview.webp',
    websiteUrl: 'https://jobpilot-jade-five.vercel.app/',
  },
  {
    slug: 'pujari-ai',
    name: 'Pujari.ai',
    kind: 'own',
    outcome: 'Your AI guide for puja, panchangam and mantras.',
    description:
      'An accessible spiritual assistant providing location-accurate panchangam timings, step-by-step puja rituals, and clear phonetic mantra recitations.',
    features: [
      { title: 'Daily panchangam', detail: 'Location-accurate timings, auspicious hours and tithi details.' },
      { title: 'Guided rituals', detail: 'Step-by-step puja instructions with simple ingredient checklists.' },
      { title: 'Mantra recitation', detail: 'Clear audio guides and phonetic text for traditional mantras.' },
    ],
    audience: {
      forWho: 'Individuals, families, and devotees who want clear ritual guidance and a daily panchangam.',
      problemSolved: 'Replaces scattered and contradictory online schedules with one consistent source.',
      keyBenefit: 'Timings for your location, ritual checklists, and mantra audio in one place.',
    },
    accentColor: '#FFB547',
    status: 'building',
    category: 'Spiritual tech',
    previewImage: '/products/pujari-ai-preview.webp',
    websiteUrl: 'https://pujari.ai/',
  },
  {
    slug: 'g1-mart',
    name: 'G1 Mart',
    kind: 'client',
    outcome: 'A neighbourhood supermarket you can order from online.',
    description:
      'An online grocery store for G1 Mart Supermarket. Shoppers set their delivery location, browse by category and check out, or upload a photo of a handwritten list and let the store pack it.',
    features: [
      { title: 'Browse by category', detail: 'Groceries, snacks, household and personal care, organised the way people shop.' },
      { title: 'Upload a list', detail: 'Shoppers can photograph a handwritten grocery slip and send it to the store to pack.' },
      { title: 'Order updates', detail: 'Optional alerts when an order is confirmed, packed and out for delivery.' },
    ],
    audience: {
      forWho: 'Households that want groceries and daily essentials delivered by their local supermarket.',
      problemSolved: 'Many shopping lists are handwritten. Shoppers can send the list instead of searching item by item.',
      keyBenefit: 'One storefront for browsing, list uploads, orders and delivery updates.',
    },
    accentColor: '#10B981',
    // Change to 'live' to show the "Live" badge and the "Visit live store" button on every page
    status: 'client',
    category: 'E-commerce',
    previewImage: '/products/g1-mart-store.webp',
    websiteUrl: 'https://g1mart.in/',
  },
];

export const processStepsList: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'We learn your goals, map what your users need, and agree clear milestones.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'You see wireframes, user flows and the full visual design before any code is written.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'We build in short stages with typed, tested code, and show you progress every week.',
  },
  {
    step: '04',
    title: 'Launch & Grow',
    description: 'We deploy, monitor and keep improving the product as your users respond to it.',
  },
];

export const challengesList: LabChallenge[] = [
  {
    id: 'chal-01',
    slug: 'semantic-graph-matching-engine',
    code: 'CH-01',
    title: 'Semantic Graph Matching Engine',
    problem:
      'Build fast vector search for professional skill graphs to match collaborators based on active goals.',
    brief:
      'Build fast vector search for professional skill graphs to match collaborators based on active goals.',
    track: 'AI',
    difficulty: 'Advanced',
    reward: 'Project Equity',
    rewardPool: 'Project Equity',
    deadline: 'Rolling Intake',
  },
  {
    id: 'chal-02',
    slug: 'zero-latency-audio-stream-sync',
    code: 'CH-02',
    title: 'Zero-Latency Audio Stream Sync',
    problem:
      'Build WebRTC multi-peer audio broadcast rooms with synchronized chat interactions under network jitter.',
    brief:
      'Build WebRTC multi-peer audio broadcast rooms with synchronized chat interactions under network jitter.',
    track: 'Engineering',
    difficulty: 'Advanced',
    reward: 'Project Equity',
    rewardPool: 'Project Equity',
    deadline: 'Rolling Intake',
  },
  {
    id: 'chal-03',
    slug: 'deterministic-ats-resume-parser',
    code: 'CH-03',
    title: 'Deterministic ATS Resume Parser',
    problem:
      'Extract structured information from PDF resumes and align against multi-variable job requirements.',
    brief:
      'Extract structured information from PDF resumes and align against multi-variable job requirements.',
    track: 'Engineering',
    difficulty: 'Core',
    reward: 'Project Equity',
    rewardPool: 'Project Equity',
    deadline: 'Rolling Intake',
  },
  {
    id: 'chal-04',
    slug: 'astronomical-panchangam-engine',
    code: 'CH-04',
    title: 'Astronomical Panchangam Engine',
    problem:
      'Compute high-precision Vedic solar and lunar coordinates client-side with offline ephemeris lookup.',
    brief:
      'Compute high-precision Vedic solar and lunar coordinates client-side with offline ephemeris lookup.',
    track: 'AI',
    difficulty: 'Pioneer',
    reward: 'Project Equity',
    rewardPool: 'Project Equity',
    deadline: 'Rolling Intake',
  },
  {
    id: 'chal-05',
    slug: 'creator-community-interface-system',
    code: 'CH-05',
    title: 'Creator Community Interface System',
    problem:
      'Design an intuitive subscription drop and interactive live-room experience for mobile and web.',
    brief:
      'Design an intuitive subscription drop and interactive live-room experience for mobile and web.',
    track: 'Design',
    difficulty: 'Core',
    reward: 'Project Equity',
    rewardPool: 'Project Equity',
    deadline: 'Rolling Intake',
  },
  {
    id: 'chal-06',
    slug: 'viral-collaboration-onboarding-loop',
    code: 'CH-06',
    title: 'Viral Collaboration Onboarding Loop',
    problem:
      'Engineer a self-reinforcing invitation and mutual-relevance onboarding mechanism for early network density.',
    brief:
      'Engineer a self-reinforcing invitation and mutual-relevance onboarding mechanism for early network density.',
    track: 'Growth',
    difficulty: 'Advanced',
    reward: 'Project Equity',
    rewardPool: 'Project Equity',
    deadline: 'Rolling Intake',
  },
];

export const siteContent: SiteContent = {
  meta: {
    title: 'Orenty | Software for ambitious businesses and products of our own',
    description:
      'Websites, apps and AI automation for growing companies. Plus an open Startup Lab where top builders can earn ownership in what we launch.',
    // The main address. orenty.in without "www" should redirect here.
    siteUrl: 'https://www.orenty.in',
  },
  navigation: [
    { label: 'Services', href: '/services' },
    { label: 'Products', href: '/products' },
    { label: 'Work', href: '/work' },
    { label: 'Startup Lab', href: '/lab' },
    { label: 'About', href: '/about' },
    { label: 'Apply', href: '/apply' },
  ],
  navigationMore: [
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  hero: {
    headline: 'Build what’s next.',
    subheadline:
      'Websites, apps and AI automation for growing companies. Plus a Startup Lab where top builders can earn ownership in what we launch.',
    ctaPrimary: { label: 'Start a project', href: '/contact' },
    ctaSecondary: { label: 'See our products', href: '/products' },
    labLink: { label: 'Startup Lab is open', href: '/lab' },
  },
  divisions: {
    headline: 'Three divisions, one mission: building what matters.',
    items: [
      {
        title: 'Software for businesses',
        description: 'Websites, web apps, mobile apps and AI automation, built around your business goals.',
        linkText: 'See our services',
        href: '/services',
      },
      {
        title: 'Products we build',
        description: 'SyncedIn, Fanbase, Job Pilot and Pujari.ai. Designed, built and owned by Orenty.',
        linkText: 'See our products',
        href: '/products',
      },
      {
        title: 'Startup Lab',
        description: 'We post real startup problems. The best contributors can earn ownership in the product they help build.',
        linkText: 'See open challenges',
        href: '/lab',
      },
    ],
  },
  services: {
    headline: 'What we build for clients.',
    subheadline:
      'From custom web applications to automated AI workflows, we deliver software that moves your business forward.',
    items: [
      {
        id: 'web-apps',
        title: 'Websites & Web Apps',
        outcome: 'Fast, modern sites and web platforms built to convert visitors.',
        bullets: [
          'High-performance Next.js architectures with fast load times',
          'Custom client portals, administrative dashboards, and internal tools',
          'Responsive design, clean code, and solid search engine foundations',
        ],
        tags: ['Next.js', 'Client portals', 'Dashboards'],
        image: '/images/services/web-apps.webp',
        href: '/services#web-apps',
      },
      {
        id: 'mobile-apps',
        title: 'Mobile Apps',
        outcome: 'iOS and Android applications designed for everyday usability.',
        bullets: [
          'Cross-platform mobile applications with smooth native performance',
          'Push notifications, offline functionality, and secure authentication',
          'Full preparation and guidance for App Store and Play Store submission',
        ],
        tags: ['iOS & Android', 'Cross-platform', 'Offline ready'],
        image: '/images/services/mobile-apps.webp',
        href: '/services#mobile-apps',
      },
      {
        id: 'ai-automation',
        title: 'AI & Automation',
        outcome: 'Automate repetitive workflows and connect smart assistants.',
        bullets: [
          'Custom conversational assistants and customer support automations',
          'Automated data processing, lead capture, and CRM syncing',
          'Integrations with your existing tools, databases, and APIs',
        ],
        tags: ['AI agents', 'Data pipelines', 'LLM integrations'],
        image: '/images/services/ai-automation.webp',
        href: '/services#ai-automation',
      },
      {
        id: 'growth-strategy',
        title: 'Growth & Product Strategy',
        outcome: 'Product roadmaps and analytics to ensure what we build delivers results.',
        bullets: [
          'Product roadmap planning and MVP scoping for rapid validation',
          'Analytics setup and user journey tracking to measure real outcomes',
          'Performance optimization and user experience refinements',
        ],
        tags: ['Roadmaps', 'Conversion UX', 'Analytics'],
        image: '/images/services/growth-strategy.webp',
        href: '/services#growth-strategy',
      },
    ],
    processHeadline: 'How we work.',
    process: processStepsList,
  },
  productsSection: {
    headline: 'Our products, and platforms we have built.',
    subheadline: 'Four products of our own in development, plus the store we built for a client.',
    items: productsList,
  },
  products: productsList,
  caseStudies: [
    {
      id: 'g1-mart',
      client: 'G1 Mart',
      category: 'E-commerce platform',
      summary:
        'G1 Mart is a neighbourhood supermarket. We built the online store where its customers browse by category, upload a photo of a handwritten grocery list for the store to pack, and follow their order to the door.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      productSlug: 'g1-mart',
      published: true,
    },
    // Hidden until these projects can be named publicly
    {
      id: 'fintech-app',
      client: 'Enterprise Financial Gateway',
      category: 'Mobile platform & security',
      summary:
        'A cross-platform mobile client with biometric authentication and an encrypted local cache.',
      tags: ['React Native', 'TypeScript', 'FastAPI'],
      published: false,
    },
    {
      id: 'ai-automation-pipeline',
      client: 'Autonomous Operations Pipeline',
      category: 'AI workflow automation',
      summary:
        'A document ingestion and extraction pipeline that combines OCR parsing with LLM validation.',
      tags: ['Python', 'LangChain', 'PostgreSQL'],
      published: false,
    },
  ],
  lab: {
    headline: 'Build with us. Earn ownership.',
    subheadline:
      'We post real startup problems. You submit a solution, and we build the strongest ones together.',
    ownershipNote:
      'The best contributors can earn ownership in the product they help build. Terms are set per challenge.',
    reviewTime: '7 to 10 business days',
    steps: [
      {
        step: 1,
        title: 'Pick a challenge',
        detail: 'Explore open engineering and product challenges with defined milestones.',
      },
      {
        step: 2,
        title: 'Submit your solution',
        detail: 'Send working code, a prototype, or an architecture proposal.',
      },
      {
        step: 3,
        title: 'We review',
        detail: 'We look at the quality of the solution, the user experience and the architecture.',
      },
      {
        step: 4,
        title: 'Build together',
        detail: 'The best builders join the project team and may earn ownership in the product.',
      },
    ],
    challenges: challengesList,
  },
  founders: {
    headline: 'The builders behind Orenty.',
    subheadline: 'One leads the engineering, one leads the business.',
    people: [
      {
        name: 'Vamsi Vardhan',
        role: 'Co-Founder & CTO',
        bio: 'Vamsi leads technology at Orenty: system architecture, AI engineering, and the technical side of client work, our own products and the Startup Lab.',
        focus: ['Full-stack architecture', 'AI & automation', 'Product engineering', 'Startup Lab direction'],
        // This file is only 150 x 150 px. Replace it with a photo of at least 600 x 600 px for a sharp portrait.
        image: '/team/vamsi-vardhan.jpg',
        imagePosition: 'center',
        linkedin: 'https://www.linkedin.com/in/vamsi-vardhan09',
      },
      {
        name: 'Sai Ganesh',
        role: 'Co-Founder & CEO',
        bio: 'Sai leads the business at Orenty: product vision, client partnerships, company growth, and working with founders in the Startup Lab.',
        focus: ['Product vision', 'Venture operations', 'Client partnerships', 'Startup Lab growth'],
        image: '/team/sai-ganesh.jpg',
        imagePosition: 'center 20%',
        linkedin: 'https://linkedin.com/company/orenty',
      },
    ],
  },
  faq: [
    {
      question: 'What do you build?',
      answer:
        'We design and develop custom websites, web applications, mobile apps (iOS & Android), and AI automations. We also launch our own proprietary software products.',
    },
    {
      question: 'How long does a website or app take?',
      answer:
        'Most website and MVP web app projects take between 3 to 8 weeks depending on scope, integrations, and design requirements. We agree on fixed milestones before kickoff.',
    },
    {
      question: 'How much does a project cost?',
      answer:
        'Pricing depends on the scope, timeline, and complexity of what you need built. We provide transparent, fixed-scope proposals so there are no surprise charges or hidden retainer markups.',
    },
    {
      question: 'How do we work together?',
      answer:
        'We follow a simple four-step process: Discover, Design, Build, and Launch. You get regular demos, direct communication via Slack or WhatsApp, and complete code ownership.',
    },
    {
      question: 'Do you build custom AI automations?',
      answer:
        'Yes. We build intelligent chatbots, retrieval-augmented assistants, automated document parsers, and custom integrations that connect directly to your CRM, databases, and communication channels.',
    },
    {
      question: 'How does the Startup Lab work?',
      answer:
        'We publish real challenges for products we are building. Anyone can submit a solution. The top contributors are invited to join the project team and may earn equity in the product they help create.',
    },
  ],
  finalCta: {
    headline: "Let's build something iconic.",
    subheadline: 'Tell us what you need. We reply within 24 hours with a plan, a timeline and an honest price.',
    ctaPrimary: { label: 'Start a project', href: '/contact' },
    ctaSecondary: { label: 'Book a call', href: '/contact#book-a-call' },
    assurances: ['Direct engineer access', '24h response time', 'Full IP ownership'],
  },
  contact: {
    email: 'contact@orenty.in',
    location: 'Bengaluru, India',
    whatsappNumber: '',
    services: [
      { id: 'Web app', label: 'Website or web app', detail: 'Sites, platforms and portals' },
      { id: 'Mobile app', label: 'Mobile app', detail: 'iOS and Android' },
      { id: 'AI automation', label: 'AI & automation', detail: 'Agents and workflows' },
      { id: 'Architecture Advisory', label: 'Technical advice', detail: 'Code review and audit' },
      { id: '30-min Scoping Call', label: '30-minute call', detail: 'Talk it through first' },
      { id: 'Startup Lab', label: 'Startup Lab', detail: 'Build with us' },
    ],
    budgets: [
      { id: 'Under $5,000', label: 'Under $5k' },
      { id: '$5,000 - $15,000', label: '$5k – $15k' },
      { id: '$15,000 - $30,000', label: '$15k – $30k' },
      { id: '$30,000+', label: '$30k+' },
      { id: 'Flexible / To be discussed', label: 'Not sure yet' },
    ],
    assurances: [
      'We sign an NDA before reviewing anything confidential.',
      'You work directly with the engineers building your project.',
      'You own all of the code and intellectual property.',
      'Fixed milestones, with a weekly build you can open and test.',
    ],
  },
  footer: {
    description: 'We build software for ambitious businesses and launch products of our own.',
    socials: [
      { label: 'X', href: 'https://x.com/orenty' },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/orenty' },
    ],
  },
};

/** "Visit" button target: only while a product is marked live. */
export const liveUrl = (product: Product) => (product.status === 'live' ? product.websiteUrl : undefined);
