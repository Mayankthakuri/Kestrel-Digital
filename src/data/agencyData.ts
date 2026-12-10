export type ProjectCategory = 'All Work' | 'Web Platforms' | 'Mobile Apps' | 'Enterprise Systems';

export type ProjectScope =
  | 'Web Application'
  | 'Mobile App (iOS & Android)'
  | 'End-to-End Product'
  | 'System Modernization';

export const CONTACT_EMAIL = 'mayankchand9865@gmail.com';
export const WHATSAPP_NUMBER = '+919818693563';
export const WHATSAPP_URL = 'https://wa.me/919818693563';

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  priceRange: string;
  summary: string;
  deliverables: string[];
  typicalTimeline: string;
  scopeMatch: ProjectScope;
  featured?: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  platform: string;
  headlineMetric: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  outcomes: {label: string; value: string}[];
  techStack: string[];
  timeline: string;
  scopeMatch: ProjectScope;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  beforeContext: string;
  outcomeStatement: string;
  authorName: string;
  authorRole: string;
  organization: string;
  projectTitle: string;
  projectId: string;
  sector: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_engineering_studio_1796886000642.jpg',
  alt: 'Kestrel Digital software engineering and product design studio interior with walnut worktables and natural daylight',
};

export const STUDIO_METRICS = [
  {value: '$5 – $10', label: 'Standard custom website development packages'},
  {value: '$50 – $100', label: 'Complete iOS & Android app development packages'},
  {value: '48+', label: 'Web & mobile products shipped since 2021'},
  {value: '99.94%', label: 'Measured production uptime across managed systems'},
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'web-platforms',
    number: '01.',
    title: 'Custom Website Development',
    priceRange: '$5 – $10',
    summary:
      'Responsive business websites, high-converting landing pages, and custom web portals built with clean TypeScript architecture and fast page loads.',
    deliverables: ['Responsive Web UI', 'Contact & Lead Forms', 'SEO & Mobile Ready'],
    typicalTimeline: '3–7 days',
    scopeMatch: 'Web Application',
    featured: true,
  },
  {
    id: 'mobile-apps',
    number: '02.',
    title: 'iOS & Android Mobile Apps',
    priceRange: '$50 – $100',
    summary:
      'Native and cross-platform mobile applications engineered for smooth 60fps performance, secure authentication, and clean app store deployment.',
    deliverables: ['iOS & Android Builds', 'Push & Offline Support', 'Store Submission Ready'],
    typicalTimeline: '2–4 weeks',
    scopeMatch: 'Mobile App (iOS & Android)',
    featured: false,
  },
  {
    id: 'product-design',
    number: '03.',
    title: 'Product Design & UI Systems',
    priceRange: '$5 – $10',
    summary:
      'Clean wireframes, clickable prototypes, and accessible design systems that keep your website or mobile app cohesive across every screen size.',
    deliverables: ['UX Flows & Prototyping', 'WCAG AA Component Kits', 'Responsive Layouts'],
    typicalTimeline: '3–5 days',
    scopeMatch: 'End-to-End Product',
    featured: false,
  },
  {
    id: 'cloud-modernization',
    number: '04.',
    title: 'App Backends & Website Modernization',
    priceRange: '$50 – $100',
    summary:
      'Upgrading outdated sites or connecting mobile apps to reliable APIs, databases, and automated email inquiry workflows.',
    deliverables: ['REST APIs & Database', 'Legacy Site Upgrades', 'Cloud Deployment'],
    typicalTimeline: '1–3 weeks',
    scopeMatch: 'System Modernization',
    featured: true,
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'clearledger-treasury',
    title: 'ClearLedger Treasury Workspace',
    client: 'ClearLedger Financial',
    category: 'Web Platforms',
    year: '2026',
    platform: 'Web Application',
    headlineMetric: '+140% Monthly Active Corporate Accounts in 6 Months',
    summary:
      'Multi-currency cashflow visibility, automated reconciliation, and approval workflows for mid-market finance teams.',
    image: '/src/assets/images/portfolio_fintech_web_1796886001423.jpg',
    imageAlt: 'ClearLedger B2B financial treasury web platform displayed on a silver laptop',
    challenge:
      'Finance controllers were exporting CSVs from four regional banks every morning, causing a 36-hour lag on cash position reporting and frequent manual entry errors.',
    solution:
      'We engineered a unified React and TypeScript treasury workspace backed by an event-driven PostgreSQL ledger, automated bank feed ingestion, and granular dual-approval controls.',
    outcomes: [
      {label: 'Active Corporate Accounts', value: '+140% in 6 mo'},
      {label: 'Daily Reconciliation Time', value: '3.5 hrs → 18 min'},
      {label: 'Audit Trail Accuracy', value: '99.98%'},
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    timeline: '16 Weeks',
    scopeMatch: 'Web Application',
  },
  {
    id: 'carebridge-patient-app',
    title: 'CareBridge Patient & Vitals App',
    client: 'CareBridge Health Network',
    category: 'Mobile Apps',
    year: '2026',
    platform: 'iOS & Android',
    headlineMetric: '-42% Missed Follow-Up Visits Across 18 Clinics',
    summary:
      'HIPAA-compliant mobile scheduling, real-time vitals tracking, and direct clinician messaging for outpatient care.',
    image: '/src/assets/images/portfolio_healthcare_mobile_1796886001078.jpg',
    imageAlt: 'CareBridge patient scheduling and vitals mobile app displayed on two smartphones',
    challenge:
      'Patients struggled with a fragmented web portal that failed on mobile browsers, leading to high call-center volume and missed post-discharge check-ins.',
    solution:
      'Our team designed and shipped native-feeling iOS and Android apps with biometric sign-in, two-tap appointment rescheduling, and encrypted Bluetooth vitals syncing.',
    outcomes: [
      {label: 'Missed Appointments', value: '-42% in 4 mo'},
      {label: 'App Store Rating', value: '4.8 / 5.0'},
      {label: 'Patient Onboarding Time', value: 'Under 3 min'},
    ],
    techStack: ['React Native', 'Swift', 'Kotlin', 'GraphQL', 'AWS KMS'],
    timeline: '15 Weeks',
    scopeMatch: 'Mobile App (iOS & Android)',
  },
  {
    id: 'freightpulse-dispatch',
    title: 'FreightPulse Dispatch & Routing Suite',
    client: 'FreightPulse Logistics',
    category: 'Enterprise Systems',
    year: '2025',
    platform: 'Web & Telemetry API',
    headlineMetric: '-38% Dispatch Turnaround Time Across 1,200 Trucks',
    summary:
      'Live fleet route monitoring, exception alerts, and automated carrier settlement replacing legacy desktop dispatch software.',
    image: '/src/assets/images/portfolio_logistics_platform_1796886000999.jpg',
    imageAlt: 'FreightPulse enterprise fleet routing and dispatch dashboard on a widescreen monitor',
    challenge:
      'Dispatchers relied on a 15-year-old Windows desktop client that froze during peak freight hours and lacked live GPS corridor visibility.',
    solution:
      'We migrated the core dispatch workflow into a low-latency web platform using WebSocket telemetry streams, spatial route clustering, and zero-downtime data sync.',
    outcomes: [
      {label: 'Dispatch Turnaround', value: '-38% faster'},
      {label: 'On-Time Corridor Delivery', value: '96.4% (+11 pts)'},
      {label: 'Fleet Units Tracked', value: '1,240 active'},
    ],
    techStack: ['TypeScript', 'React', 'Go', 'WebSockets', 'TimescaleDB'],
    timeline: '18 Weeks',
    scopeMatch: 'System Modernization',
  },
  {
    id: 'nordik-retail-companion',
    title: 'Nordik Mobile Commerce & Inventory',
    client: 'Nordik Home Goods',
    category: 'Mobile Apps',
    year: '2025',
    platform: 'iOS, Android & Tablet POS',
    headlineMetric: '+64% Mobile Repeat Purchase Revenue in Q4',
    summary:
      'Unified mobile shopping app and showroom tablet companion synced directly to warehouse stock across 14 retail locations.',
    image: '/src/assets/images/portfolio_commerce_app_1796886003202.jpg',
    imageAlt: 'Nordik mobile commerce and tablet inventory companion app on stone countertop',
    challenge:
      'In-store associates could not check regional warehouse stock in real time, and mobile shoppers abandoned carts on a slow third-party web wrapper.',
    solution:
      'We built a crisp native-speed mobile storefront alongside an iPad showroom inventory app sharing a unified GraphQL inventory and Apple Pay checkout core.',
    outcomes: [
      {label: 'Mobile Repeat Revenue', value: '+64% YoY'},
      {label: 'Checkout Completion', value: '78% (+29 pts)'},
      {label: 'Showroom Stock Lookups', value: '< 400ms'},
    ],
    techStack: ['React Native', 'TypeScript', 'Shopify Storefront API', 'Stripe'],
    timeline: '12 Weeks',
    scopeMatch: 'End-to-End Product',
  },
  {
    id: 'gridsync-energy-portal',
    title: 'GridSync Commercial Energy Portal',
    client: 'GridSync Renewables',
    category: 'Enterprise Systems',
    year: '2026',
    platform: 'Web Analytics Portal',
    headlineMetric: '$1.8M Annual Demand-Charge Savings for Clients',
    summary:
      'Real-time solar generation, battery storage, and commercial HVAC load-balancing portal for multi-site property operators.',
    image: '/src/assets/images/portfolio_energy_portal_1796886002734.jpg',
    imageAlt: 'GridSync commercial clean-energy analytics web portal on an ultrawide office monitor',
    challenge:
      'Facility engineers had to log into separate inverter and utility portals per building, missing peak demand spikes until monthly utility bills arrived.',
    solution:
      'We built a consolidated multi-tenant web portal with live 15-minute interval telemetry charts, automated peak-shaving alerts, and exportable ESG reports.',
    outcomes: [
      {label: 'Client Peak Demand Savings', value: '$1.8M / year'},
      {label: 'Monitored Commercial Sites', value: '210 properties'},
      {label: 'Alert Response Window', value: '< 90 seconds'},
    ],
    techStack: ['Next.js', 'TypeScript', 'Python FastAPI', 'PostgreSQL', 'D3'],
    timeline: '14 Weeks',
    scopeMatch: 'Web Application',
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'testimonial-clearledger',
    quote:
      'Before Kestrel stepped in, our finance clients spent every morning reconciling bank CSVs by hand. Their team architected and shipped our new treasury workspace in sixteen weeks without missing a single milestone, cutting daily close prep from hours to eighteen minutes.',
    beforeContext: 'Replaced manual 4-bank CSV reconciliation',
    outcomeStatement: '+140% active corporate accounts in 6 months',
    authorName: 'Marcus Vance',
    authorRole: 'VP of Product',
    organization: 'ClearLedger Financial',
    projectTitle: 'ClearLedger Treasury Workspace',
    projectId: 'clearledger-treasury',
    sector: 'B2B FinTech',
  },
  {
    id: 'testimonial-carebridge',
    quote:
      'Our previous patient portal had a 54% mobile drop-off rate and overwhelmed our front-desk phones. Kestrel rebuilt the entire scheduling and vitals workflow as a calm, reliable mobile app—missed follow-ups dropped by 42% across all eighteen clinics.',
    beforeContext: 'Replaced slow legacy browser portal',
    outcomeStatement: '-42% missed outpatient follow-ups',
    authorName: 'Dr. Elena Rostova',
    authorRole: 'Chief Medical Officer',
    organization: 'CareBridge Health Network',
    projectTitle: 'CareBridge Patient & Vitals App',
    projectId: 'carebridge-patient-app',
    sector: 'Digital Health',
  },
  {
    id: 'testimonial-freightpulse',
    quote:
      'We needed engineers who understood operational software, not just marketing slides. Kestrel migrated 1,200 active trucks off a brittle legacy desktop tool onto a real-time web dispatch console with zero operational downtime during peak shipping season.',
    beforeContext: 'Migrated off legacy Windows desktop software',
    outcomeStatement: '-38% faster dispatch turnaround',
    authorName: 'David Chen',
    authorRole: 'Director of Operations',
    organization: 'FreightPulse Logistics',
    projectTitle: 'FreightPulse Dispatch & Routing Suite',
    projectId: 'freightpulse-dispatch',
    sector: 'Supply Chain',
  },
  {
    id: 'testimonial-nordik',
    quote:
      'Having one studio design and build both our customer mobile app and our showroom iPad inventory tool eliminated the handoff friction we had with past vendors. Our mobile checkout completion jumped by 29 percentage points in its first quarter live.',
    beforeContext: 'Unified mobile storefront & store tablet POS',
    outcomeStatement: '+64% mobile repeat purchase revenue',
    authorName: 'Hannah Lindqvist',
    authorRole: 'Head of Digital',
    organization: 'Nordik Home Goods',
    projectTitle: 'Nordik Mobile Commerce & Inventory',
    projectId: 'nordik-retail-companion',
    sector: 'Retail & Commerce',
  },
];

export const STUDIO_OFFICES = [
  {
    city: 'New Delhi, India',
    address: 'Connaught Place, Block B, New Delhi 110001, India',
    hours: 'Mon–Sat · 9:30 AM – 6:30 PM IST',
  },
  {
    city: 'Kathmandu, Nepal',
    address: 'Durbar Marg, Ward 1, Kathmandu 44600, Nepal',
    hours: 'Sun–Fri · 9:30 AM – 6:00 PM NPT',
  },
  {
    city: 'Austin, TX',
    address: '814 Congress Ave, Suite 420, Austin, TX 78701',
    hours: 'Mon–Fri · 9:00 AM – 6:00 PM CT',
  },
  {
    city: 'Toronto, ON',
    address: '215 Spadina Ave, Suite 310, Toronto, ON M5T 2C7',
    hours: 'Mon–Fri · 9:00 AM – 6:00 PM ET',
  },
];
