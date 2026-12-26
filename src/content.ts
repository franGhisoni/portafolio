/** Another version of the same project, shown on the same screen. */
export interface Look {
  id: string;
  name: string;
  alt: string;
  link?: { href: string; label: string };
  /** Milliseconds on screen, when its film needs more than the usual time. */
  ms?: number;
}

export interface Project {
  id: string;
  title: string;
  kind: string;
  line: string;
  stack: string;
  /** /work/<id>.webp, <id>-720.webp and <id>-glow.webp */
  video?: boolean;
  alt: string;
  link?: { href: string; label: string };
  /** The first one is the project's own picture. All of them have a film. */
  looks?: Look[];
}

/** The scenes of the presentation, in order. */
export const SCENES: Project[] = [
  {
    id: 'ticket',
    title: 'Lakshmi',
    kind: 'Real-time 3D and conversational AI',
    line: 'One massage studio, four worlds: a gold ticket you turn and tear, gilded letters under moving water, stars that gather into the goddess, and the quiet site. An AI host takes the bookings.',
    stack: 'Three.js, React, OpenAI, PostgreSQL',
    video: true,
    alt: 'Gold holographic 3D ticket for Lakshmi, turning slowly',
    looks: [
      { id: 'ticket', name: 'Ticket', alt: 'Gold holographic 3D ticket for Lakshmi, turning slowly', link: { href: 'https://lakshmi.sodium.ghisoni.com.ar/ticket', label: 'Hold the ticket' } },
      { id: 'water', name: 'Water', alt: 'Golden letters reading Volvé a vos under dark moving water', link: { href: 'https://lakshmi.sodium.ghisoni.com.ar/agua', label: 'Open the water' } },
      { id: 'stars', name: 'Stars', alt: 'Thousands of golden particles forming the goddess Lakshmi', link: { href: 'https://lakshmi.sodium.ghisoni.com.ar/estrellas', label: 'Travel the stars' } },
      { id: 'minimal', name: 'Minimal', alt: 'Minimal ivory site with the words Volvé a vos', link: { href: 'https://lakshmi.sodium.ghisoni.com.ar/', label: 'Visit the site' } },
    ],
  },
  {
    id: 'consejo',
    title: 'El Gran Consejo',
    kind: 'Multi-agent system',
    line: 'Hooded AI models from rival labs debate your question in a ruined cathedral. They summon subagents, object, and read out a verdict you can appeal. At work, the same agents run a luxury pixel art office.',
    stack: 'Node.js, Three.js, Claude, Gemini and ChatGPT CLIs',
    video: true,
    alt: 'Hooded figure with a crown reading a scroll under a glowing rose window',
    looks: [
      { id: 'consejo', name: 'Cathedral', alt: 'Hooded figure with a crown reading a scroll under a glowing rose window', ms: 8000 },
      { id: 'glass', name: 'Stained glass', alt: 'Four hooded figures as stained glass windows, one of them lit while it speaks' },
      { id: 'office', name: 'Office', alt: 'Isometric pixel art office with a marble floor, a fountain and agents meeting at a table' },
    ],
  },
  {
    id: 'backrooms',
    title: 'Office Anomaly',
    kind: 'Horror game, in development',
    line: 'You feed a hole in an endless yellow office. Machines merge, the fax drops hints, and what you sacrifice comes back. Then a corner of the wall opens, and there is water behind it.',
    stack: 'Unity 6, C#, URP, custom shaders',
    video: true,
    alt: 'Empty office with yellow wallpaper and carpet, and a hole in the middle of the floor',
    looks: [
      { id: 'backrooms', name: 'Office', alt: 'Empty office with yellow wallpaper and carpet, and a hole in the middle of the floor' },
      { id: 'pools', name: 'Pools', alt: 'Flooded tiled hall in green light, with papers floating on the water', ms: 7600 },
    ],
  },
  {
    id: 'peitho',
    title: 'Peitho',
    kind: 'AI sales agent',
    line: 'Answers leads on WhatsApp, Instagram and the web in under a minute, scores their intent, books the visit, and calls a human when it matters.',
    stack: 'Next.js, WhatsApp Cloud API, LLM pipelines',
    alt: 'Peitho lead board with AI scores per contact',
    link: { href: 'https://demo.peitho.ghisoni.com.ar/', label: 'Open the demo' },
  },
  {
    id: 'taller',
    title: 'Sodium Taller',
    kind: 'Manufacturing software',
    line: 'Type a measurement once. The drawing, the parts list, the cutting plan, the quote and the workshop sheet follow, for furniture makers and window builders.',
    stack: 'TypeScript engine, Fastify, PostgreSQL, React PWA',
    alt: 'Bar cutting plan showing pieces packed into 6 metre profiles',
  },
  {
    id: 'house24',
    title: 'House24',
    kind: 'Home healthcare platform',
    line: 'Doctors sign reports from the road, coordinators plan visits and quotas, and management sees the whole operation. Each role gets its own way in.',
    stack: 'React, Three.js, PWA, route planning',
    video: true,
    alt: 'House24 start screen with a rotating 3D house',
    link: { href: 'https://house24-demo-production.up.railway.app/', label: 'Open the demo' },
  },
  {
    id: 'impacto',
    title: 'Impacto Castex',
    kind: 'Digital newspaper, live',
    line: 'The daily paper of a town in La Pampa: public site, live radio, an accessible newsroom, and social cards generated with AI from each story.',
    stack: 'Next.js, Prisma, PostgreSQL, generative images',
    alt: 'Front page of the Impacto Castex newspaper',
    link: { href: 'https://impactocastex.com.ar/', label: 'Read the paper' },
  },
  {
    id: 'pepper',
    title: 'Pepper',
    kind: 'The CRM I run my studio on',
    line: 'Pipeline, projects, payments, encrypted secrets and a client portal. AI agents work on the same data through MCP, and every note they leave is signed.',
    stack: 'Next.js, Prisma, PostgreSQL, MCP',
    alt: 'Pepper dashboard with sales, payments and funnel, using sample data',
  },
  {
    id: 'rosaura',
    title: 'Rosaura',
    kind: 'Winery experience',
    line: 'An editorial, scroll-driven showcase for the Rosaura Malbec by Escorihuela Gascón, one of the oldest wineries in Mendoza.',
    stack: 'Next.js, Framer Motion',
    alt: 'Rosaura Malbec website for Escorihuela Gascón',
    link: { href: 'https://escorihuela.com/rosaura/', label: 'Visit the site' },
  },
];

export interface Entry {
  title: string;
  line: string;
  points: string[];
  stack: string;
  img?: string;
  link?: string;
}

export const MORE: Array<{ group: string; items: Entry[] }> = [
  {
    group: 'AI and automation',
    items: [
      {
        title: 'Hermes',
        line: 'News engine that reads the media, decides what matters and rewrites it',
        points: [
          'Distributed scraping with Puppeteer and Cheerio, on Redis and BullMQ queues.',
          'Semantic deduplication with pgvector embeddings before anything reaches an editor.',
          'Rules that map each source to a prompt and each prompt to a destination.',
        ],
        stack: 'React 19, Node.js, BullMQ, PostgreSQL, pgvector, OpenAI',
        img: 'hermes',
        link: 'https://hermes.ghisoni.com.ar/',
      },
      {
        title: 'Zur Go',
        line: 'Taxi rides ordered over WhatsApp, quoted on the real route',
        points: [
          'The assistant takes pickup and destination, quotes, and charges with Mercado Pago.',
          'Dispatch sees the closest driver suggested, and the passenger sees the car move on the map.',
        ],
        stack: 'WhatsApp, maps, Mercado Pago, real-time updates',
      },
      {
        title: 'Eterna',
        line: 'AI booking chat and site for an aesthetics clinic',
        points: [
          'The chat knows prices by area, offers available times and takes the deposit.',
          'Staff edit prices, promotions and the prompt itself from an internal panel.',
        ],
        stack: 'Next.js, React, TypeScript, Tailwind CSS',
        img: 'eterna',
        link: 'https://eterna.ghisoni.com.ar',
      },
      {
        title: 'Proyecto Mediación',
        line: 'AI mediator for family disputes, built with Magne Studios',
        points: [
          "Neither side can ever read the other's private position. The backend enforces it.",
          'Settlement proposals run in rounds, and deadlocks go to an accredited human mediator.',
          'Digital signature flow designed around Argentine law 25.506.',
        ],
        stack: 'React Native, Node.js, OpenRouter, Supabase, DocuSign',
      },
      {
        title: 'Estia',
        line: 'Conversational platform for real estate agencies',
        points: ['Gathers leads from every channel, qualifies them in conversation and follows up on its own.'],
        stack: 'React, TypeScript, Node.js',
      },
    ],
  },
  {
    group: 'Healthcare',
    items: [
      {
        title: 'Turnos y Recetas',
        line: 'Appointments and prescription requests from a link, no app needed',
        points: [
          'Patients pick specialty, doctor and time, or request a prescription with their insurance details.',
          "Requests land in each doctor's inbox, and the front desk sends a prewritten WhatsApp when they are ready.",
        ],
        stack: 'React, Node.js, TypeScript',
        img: 'turnos',
      },
      {
        title: 'Proyecto Diagnósticos',
        line: 'Medical imaging backend with automated clinical reports',
        points: [
          'DICOMweb over Orthanc, with OHIF viewers scoped to each study.',
          'Async workers turn study metadata into PDF and XLSX reports.',
          'Row-level security keeps every patient record inside its own team.',
        ],
        stack: 'Node.js, TypeScript, PostgreSQL, Supabase, Orthanc, OHIF',
      },
      {
        title: 'MedOffice',
        line: 'Patient records and digital prescriptions for psychiatry practices',
        points: [
          'Integrated with the Argentine electronic prescription standard (RCTA / QBI2).',
          'Assembles multi-page clinical PDFs with signatures, dosage sheets and lab requests.',
          'Prescriptions are created atomically in the database, so none is ever left half done.',
        ],
        stack: 'Next.js 16, Fastify, Supabase, pdf-lib',
      },
      {
        title: 'Instituto Ghisoni',
        line: 'Clinical system for a gynecology practice',
        points: [
          'The database itself rejects overlapping appointments, even with simultaneous edits.',
          'A classic mode mirrors the old system, so nobody had to relearn their job.',
        ],
        stack: 'React, Node.js, PostgreSQL',
        img: 'instituto',
      },
    ],
  },
  {
    group: 'Business systems',
    items: [
      {
        title: 'Sodium Retail',
        line: 'Point of sale for four kinds of shop, which keeps selling offline',
        points: [
          'Kiosk, supermarket, hardware store and ski rental on one engine, each with its own register and stock.',
          'Argentine electronic invoicing is part of the flow.',
        ],
        stack: 'React, TypeScript, PWA',
        img: 'retail',
        link: 'https://sodium-retail-production.up.railway.app/',
      },
      {
        title: 'Flux Marketing',
        line: 'Ad spend analytics over 29.4M USD, with written insight',
        points: [
          'Compares periods channel by channel, and AI drafts what happened and what to try next.',
          'Adding a brand takes one configuration file.',
        ],
        stack: 'React, time-series charts, Google Sheets, LLM',
      },
      {
        title: 'Metron',
        line: 'Personal finance for people who live in pesos and dollars',
        points: [
          'Every movement is stored in both currencies, with exchange rates refreshed every 15 minutes.',
          'Credit card statements follow real closing and due dates.',
        ],
        stack: 'TypeScript, PostgreSQL, PWA',
        link: 'https://metron.ghisoni.com.ar/',
      },
      {
        title: 'Zell Go CRM',
        line: 'Sales, support, stock and staff for a telecom reseller',
        points: [
          'Installable app with push notifications and offline cache.',
          'Scheduled scrapers feed the system and replace manual data entry.',
        ],
        stack: 'React 18, Strapi, PostgreSQL, Puppeteer, Docker',
      },
    ],
  },
  {
    group: 'Performance',
    items: [
      {
        title: 'TDI Async Core',
        line: 'Synchronous API rebuilt to sustain 10,000 requests per second',
        points: ['Moved the work onto Redis queues with BullMQ, then tuned queries, caching and load balancing.'],
        stack: 'Node.js, Redis, BullMQ',
      },
      {
        title: 'TDI EP Tester',
        line: 'Load testing tool that shows where a server breaks',
        points: ['Simulates thousands of concurrent users against any endpoint, from the browser.'],
        stack: 'Node.js, Express, Artillery',
      },
    ],
  },
];

export const CLIENTS = [
  { name: 'Rutini Wines', role: 'Brand portal for distributors, and the system that tracks every award and score', logo: 'rutini.png', ratio: 313 / 56, scale: 1, link: 'https://rutiniwines.com' },
  { name: 'Escorihuela Gascón', role: 'Rosaura, a scroll-driven showcase for their icon Malbec', logo: 'escorihuela.webp', ratio: 360 / 189, scale: 2.2, link: 'https://escorihuela.com/rosaura/' },
  { name: 'Flux One', role: 'Ad analytics across brands, and an AI agent for new leads', logo: 'fluxone-dark-ink.png', ratio: 500 / 90, scale: 1 },
  { name: 'Appterix', role: 'Async data pipelines and conversational layers over CRMs', logo: 'appterix.png', ratio: 759 / 204, scale: 1.1, link: 'https://appterix.info' },
  { name: 'Concrete Charleston', role: 'Website and quoting funnel for a contractor in South Carolina', logo: 'concrete-charleston.svg', ratio: 320 / 64, scale: 1.25, link: 'https://concretecharleston.com' },
  { name: 'Pellegrinet Seguros', role: 'WhatsApp agent that quotes insurance and syncs with AdminSE', logo: 'pellegrinet.svg', ratio: 300 / 64, scale: 1.25 },
];

export interface Job {
  company: string;
  role: string;
  /** Fractional years. */
  from: number;
  to: number;
  period: string;
  place: string;
  points: string[];
  reference?: string;
}

const ym = (y: number, m: number) => y + (m - 1) / 12;

export const JOBS: Job[] = [
  {
    company: 'Sodium Software',
    role: 'Software Engineer',
    from: ym(2023, 6),
    to: ym(2027, 1),
    period: 'June 2023 to present',
    place: 'Adrogué, Argentina',
    points: [
      'Shipped AI agents that qualify leads, quote insurance and book appointments over WhatsApp, Instagram and the web.',
      'Built the brand portal and award tracking for Rutini Wines, and the Rosaura experience for Escorihuela Gascón.',
      'Designed cutting, costing and workshop software for furniture makers and window builders.',
      'Engineered clinical systems: medical imaging, digital prescriptions, scheduling and patient records.',
      'Built an industrial ERP for Refrigeración Lucciarini, with bills of materials and QR traceability per machine and batch.',
      'Launched and operate a digital newspaper, its newsroom and its AI-generated social cards.',
    ],
    reference: 'Bruno Bonafine, client',
  },
  {
    company: 'Taller de Inversiones',
    role: 'Senior Software Engineer',
    from: ym(2025, 3),
    to: ym(2025, 8),
    period: 'March to July 2025',
    place: 'Remote, fixed-term contract',
    points: [
      'Moved the backend of a platform with over 200,000 users to an async queue system handling 10,000 requests per second, and cut infrastructure cost by about 70%.',
      'Made core endpoints around 8 times faster through query and data access work.',
      'Built a marketing analytics tool that saved the team over 100 hours a month.',
    ],
    reference: 'Federico Glanz, CTO',
  },
  {
    company: 'Syntex',
    role: 'IT Analyst',
    from: ym(2025, 1),
    to: ym(2025, 3),
    period: 'January to March 2025',
    place: 'Luis Guillón, Argentina',
    points: [
      'Designed ERP reporting on MSSQL with advanced queries and stored procedures.',
      'Introduced AI tools across departments and built BI dashboards for decision makers.',
    ],
    reference: 'Nehuen Gonzalez, CTO',
  },
  {
    company: 'ZellGo',
    role: 'Co-Founder and Tech Lead',
    from: ym(2024, 7),
    to: ym(2025, 11),
    period: 'July 2024 to October 2025',
    place: 'Ciudadela, Argentina',
    points: [
      'Built all the technology of a fiber reseller: sales tools, team management and admin automation.',
      'Defined the KPIs and coordinated strategy across the team.',
    ],
  },
  {
    company: 'Asset Real Estate',
    role: 'Software Engineer',
    from: ym(2022, 11),
    to: ym(2024, 6),
    period: 'November 2022 to May 2024',
    place: 'La Plata, Argentina',
    points: [
      'Built full-stack applications integrating Google Maps, Monday.com, Holded, PayPal and Mercado Pago.',
      'Automated the discovery of land opportunities with web scraping.',
      'Set up CI/CD with Railway and Git Flow.',
    ],
    reference: 'Ramiro Fernandez, Founder',
  },
];

export const SKILLS: Array<{ name: string; items: string[] }> = [
  { name: 'Backend', items: ['TypeScript', 'Node.js', 'Fastify', 'Express', 'Python', 'Spring', 'async architecture', 'distributed systems'] },
  { name: 'AI', items: ['Agents', 'MCP', 'embeddings', 'WhatsApp API', 'human handoff'] },
  { name: 'Frontend', items: ['React', 'Next.js', 'React Native', 'Three.js', 'motion', 'Tailwind CSS', 'PWA'] },
  { name: 'Data', items: ['PostgreSQL', 'pgvector', 'Prisma', 'Supabase', 'Redis', 'BullMQ', 'Kafka', 'MSSQL', 'MySQL', 'MongoDB'] },
];

export const EMAIL = 'ghisonifran@gmail.com';
export const GITHUB = 'https://github.com/franGhisoni';
export const LINKEDIN = 'https://www.linkedin.com/in/francisco-ghisoni-a13121211/';
export const SODIUM = 'https://sodium.ar';
