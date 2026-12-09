export interface ProjectDetail {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  year: string;
  tech: string[];
  description: string;
  challenge: string;
  solution: string;
  highlights: string[];
  link?: string | null;
  video?: string;
  images: string[];
}

export interface ProjectCategory {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  tech: string[];
  description: string;
  image: string;
  previewVideo?: string;
  projects: ProjectDetail[];
}

export const DEVELOPER_INFO = {
  name: 'Lorens Adonara',
  role: 'WEB DEVELOPER',
  location: 'INDONESIA',
  availability: 'AVAILABLE FOR FREELANCE',
  email: 'lorensadonara@gmail.com',
  whatsapp: '+62 813-3738-3282',
  whatsappUrl: 'https://wa.me/6281337383282',
  github: 'https://github.com/Laurensius2001',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  heroPortraitImage: '/hero-portrait.jpg',
  portraitImage: '/profile.png',
  bio: "I'm a Web Developer focused on building functional, scalable, and meaningful digital experiences. I combine technical development with thoughtful Swiss-inspired visual discipline to create web solutions that help businesses and individuals grow."
};

export const POSTER_INDEX_ROWS = [
  { label: 'INDEPENDENT WEB DEVELOPER', code: '(24/26)' },
  { label: 'FULL-STACK / LARAVEL & REACT', code: '(22/26)' },
  { label: 'UI ENGINEERING / SWISS GRID', code: '(21/26)' },
  { label: 'API & DATABASE ARCHITECTURE', code: '(20/26)' },
  { label: 'CUSTOM WEB APPLICATIONS', code: '(19/26)' }
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    id: '01',
    slug: 'custom-cms-application',
    number: '01',
    title: 'CUSTOM CMS APPLICATION',
    category: 'BESPOKE CMS & SYSTEMS',
    year: '2026',
    tech: ['Laravel', 'React', 'Node.js', 'PostgreSQL', 'MySQL'],
    description:
      'Custom-engineered CMS platforms, e-commerce backends, customer information systems, and bespoke web applications tailored to complex operational workflows.',
    image: '/projects/srimart-1.png',
    projects: [
      {
        id: 'srimart-grosir',
        code: '01.A',
        title: 'SRIMART GROSIR — WHOLESALE E-COMMERCE & APRIORI',
        subtitle: 'Custom Commerce CMS & Inventory System',
        year: '2026',
        tech: ['Laravel 11', 'PHP', 'MySQL', 'Bootstrap 5', 'Blade', 'Apriori Algorithm'],
        description:
          'An end-to-end full-stack wholesale grocery e-commerce platform built independently with Laravel 11 and MySQL, featuring intelligent product bundling recommendations powered by the Apriori Data Mining Algorithm.',
        challenge:
          'Wholesale grocery buyers needed rapid bulk ordering across hundreds of SKUs while store owners wanted data-driven product bundle suggestions to increase average order value.',
        solution:
          'Engineered a modular Laravel 11 architecture backed by an indexed MySQL schema, integrating an Apriori association-rule engine, real-time SKU stock tracking, and multi-method checkout (BCA, Mandiri, BRI & QRIS).',
        highlights: [
          'Apriori data mining algorithm for intelligent frequent itemset recommendations',
          'Interactive wholesale catalog with category filtering, SKU search & real-time stock monitoring',
          'Complete checkout workflow supporting multi-bank transfers and QRIS verification'
        ],
        link: null,
        images: [
          '/projects/srimart-1.png',
          '/projects/srimart-2.png',
          '/projects/srimart-3.png',
          '/projects/srimart-4.png',
          '/projects/srimart-5.png'
        ]
      },
      {
        id: 'chata-nail-art',
        code: '01.B',
        title: 'CHATA NAIL ART & STUDIO — BOOKING ENGINE & SALON SYSTEM',
        subtitle: 'Bespoke Reservation & Studio CMS',
        year: '2026',
        tech: ['Laravel 12', 'Tailwind CSS', 'Blade', 'Vite', 'Slot Engine', 'WhatsApp Automation'],
        description:
          'A full-stack appointment booking and beauty studio management web application featuring an intelligent Real-Time Slot Engine with duration-based anti-double-booking protection.',
        challenge:
          'Off-the-shelf booking tools could not handle variable nail treatment durations, frictionless guest bookings without login, or instant Bahasa Indonesia WhatsApp follow-up templates.',
        solution:
          'Built a custom Laravel 12 & Tailwind CSS application with a duration-aware time-slot allocator, 1-click WhatsApp message automation, and a studio dashboard for schedule & revenue analytics.',
        highlights: [
          'Real-Time Slot Engine with anti-double-booking protection based on service duration',
          'Automated 1-click WhatsApp customer communication (Confirmation, Reschedule & Thank You)',
          'Comprehensive Studio Admin Dashboard with daily calendar monitoring, revenue tracking & catalog management'
        ],
        link: null,
        video: '/NailArt/nailart-demo.mp4',
        images: [
          '/NailArt/nailart-1.png',
          '/NailArt/nailart-2.png',
          '/NailArt/nailart-3.png',
          '/NailArt/nailart-4.png',
          '/NailArt/nailart-5.png',
          '/NailArt/nailart-6.png',
          '/NailArt/nailart-7.png'
        ]
      },
      {
        id: 'bts-sodong-net',
        code: '01.C',
        title: 'BTS SODONG NET — ISP COMPLAINT & BILLING SYSTEM',
        subtitle: 'ISP Operations & Ticketing Software',
        year: '2025',
        tech: ['React.js', 'Node.js', 'PostgreSQL', 'Swagger UI', 'REST API', 'Thermal POS'],
        description:
          'A comprehensive full-stack operations management and customer complaint ticketing system engineered for the BUMDes Tirta Sejahtera internet division.',
        challenge:
          'Field technicians and support staff lacked real-time visibility into pending customer complaints, active bandwidth subscriptions, and on-site billing receipts.',
        solution:
          'Built a reactive React dashboard connected to a Swagger-documented Node.js REST API and PostgreSQL database, featuring 3-stage ticket progression and direct thermal POS receipt printing.',
        highlights: [
          'Automated 3-stage complaint ticketing workflow (Pending -> In Progress -> Resolved)',
          'Full RESTful backend documented in Swagger UI',
          'Integrated direct thermal POS receipt printing for field officers'
        ],
        link: null,
        images: [
          '/projects/sodong-3.png',
          '/projects/sodong-2.png',
          '/projects/sodong-1.png'
        ]
      },
      {
        id: 'desa-jatiroke',
        code: '01.D',
        title: 'PORTAL RESMI PEMERINTAH DESA JATIROKE',
        subtitle: 'Municipal & Public Information System',
        year: '2025',
        tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Swagger UI', 'Bootstrap 5'],
        description:
          'The official digital government and public information system for Jatiroke Village, Sumedang, centralizing citizen demographics, village statistics, and public services.',
        challenge:
          'Local village administration relied on disconnected spreadsheets for demographic tracking and lacked a unified digital channel for public announcements and tourism.',
        solution:
          'Architected a Next.js public gateway paired with a Node.js/PostgreSQL administrative dashboard for verified census data management, statistical charts, and news publishing.',
        highlights: [
          'Citizen demographic data management and village census statistics',
          'Official government news and announcement publishing board',
          'Centralized Administrative Dashboard for data verification & public governance'
        ],
        link: null,
        images: [
          '/projects/jatiroke-1.png',
          '/projects/jatiroke-2.png',
          '/projects/jatiroke-3.png',
          '/projects/jatiroke-4.png'
        ]
      }
    ]
  },
  {
    id: '02',
    slug: 'corporate-landing-page',
    number: '02',
    title: 'CORPORATE & LANDING PAGE',
    category: 'BRAND PRESENCE',
    year: '2026',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'UI/UX'],
    description:
      'High-contrast corporate websites, creative agency showcases, and conversion-focused landing pages crafted with sharp visual hierarchy and responsive layouts.',
    image: '/projects/aurelia-drive.png',
    previewVideo: '/projects/aurelia-drive.mp4',
    projects: [
      {
        id: 'aurelia-drive',
        code: '02.A',
        title: 'AURELIA DRIVE — LUXURY & EXECUTIVE CAR RENTAL',
        subtitle: 'Executive Mobility Corporate Landing Page',
        year: '2026',
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'Theme Switcher', 'Interactive Booking UI'],
        description:
          'A luxury corporate website and executive fleet booking platform engineered for Aurelia Private Mobility across Jakarta, Bandung, and Bali. Features an emerald & champagne editorial theme, interactive VVIP fleet carousel, multi-theme switcher, and integrated pickup & date search engine.',
        challenge:
          'Conveying VVIP executive prestige and concierge trust while allowing corporate and private clients to browse vehicle specs, daily rates, and filter availability immediately above the fold.',
        solution:
          'Crafted a refined emerald-and-gold editorial interface with an interactive flagship vehicle slider, instant theme palette toggle, key trust metrics, and a floating multi-parameter fleet search bar.',
        highlights: [
          'Interactive flagship VVIP vehicle carousel (Range Rover Autobiography LWB & executive fleet)',
          'Live pickup location, date range, and transmission filter bar for rapid fleet discovery',
          'Bespoke Emerald editorial design system with theme switcher and 24/7 concierge booking CTA'
        ],
        link: null,
        video: '/projects/aurelia-drive.mp4',
        images: ['/projects/aurelia-drive.png']
      },
      {
        id: 'matapulpen',
        code: '02.B',
        title: 'MATAPULPEN — CREATIVE DIGITAL AGENCY & WEB PRODUCTION',
        subtitle: 'Agency Showcase & Landing Page',
        year: '2026',
        tech: ['Web Development', 'UI/UX Design', 'Branding & Identity', '3D & Motion', 'Responsive Web'],
        description:
          'Official digital platform and interactive agency showcase engineered for Matapulpen. Combines modern high-performance web architecture, striking brand visuals, and an interactive case study showcase for notable brands including Pointgo, Hwasamee, and MSI GE7.',
        challenge:
          'Presenting a multi-disciplinary creative agency (branding, 3D visuals, social ads, and websites) with bold dark aesthetics without sacrificing speed or clarity across devices.',
        solution:
          'Engineered a crisp, interactive landing experience with precise typography, fluid visual transitions, multi-service storytelling, and filterable case study previews.',
        highlights: [
          'Modern creative agency web architecture with sleek dark aesthetics and fluid interactions',
          'Interactive case study showcase highlighting brand identity, 3D product visuals, and digital flagships',
          'Holistic multi-service presentation optimized seamlessly across desktop and mobile viewports'
        ],
        link: 'https://matapulpen.com/',
        images: [
          '/MATAPULPEN/1.png',
          '/MATAPULPEN/2.png',
          '/MATAPULPEN/3.png',
          '/MATAPULPEN/4.png',
          '/MATAPULPEN/5.png',
          '/MATAPULPEN/6.png',
          '/MATAPULPEN/7.png',
          '/MATAPULPEN/8.png'
        ]
      },
      {
        id: 'ztech-7sol',
        code: '02.C',
        title: 'ZTECH — PT ZEFRI TEKNOLOGI JAYA (7 SOL GREEN ENERGY)',
        subtitle: 'Corporate Profile & Product Landing Page',
        year: '2025',
        tech: ['React.js', 'Vite', 'Modern CSS', 'Responsive UI/UX', 'SEO Optimization'],
        description:
          'A modern corporate web platform and digital product showcase engineered for PT Zefri Teknologi Jaya, highlighting the national 7 SOL eco-friendly fuel innovation.',
        challenge:
          'Communicating technical eco-fuel specifications (Gasoline, Diesel, Marine, Industrial) clearly to B2B partners while enabling instant sales inquiries.',
        solution:
          'Crafted a high-speed React & Vite corporate landing page with interactive vision/mission storytelling, product catalog brochures, and 1-click WhatsApp quotation flows.',
        highlights: [
          'Bespoke modern UI architecture aligned with national green energy brand identity',
          'Interactive 7 SOL eco-fuel product catalog & marketing brochure showcase',
          'Integrated fast quotation engine connected directly to WhatsApp sales channels'
        ],
        link: null,
        video: '/ZTCH/ztech-7sol.mp4',
        images: ['/ZTCH/ztech-7sol.png']
      }
    ]
  },
  {
    id: '03',
    slug: 'shopify-custom-ecommerce',
    number: '03',
    title: 'SHOPIFY CUSTOM E-COMMERCE',
    category: 'SHOPIFY COMMERCE',
    year: '2025',
    tech: ['Shopify', 'Liquid', 'Custom Theme', 'Responsive UX'],
    description:
      'Bespoke Shopify storefronts engineered with custom Liquid templates, brand-driven merchandising layouts, and seamless mobile checkout experiences.',
    image: '/projects/canalize-1.png',
    projects: [
      {
        id: 'canalize-asia',
        code: '03.A',
        title: 'CANALIZE.ASIA — ONLINE APPAREL STORE',
        subtitle: 'Custom Shopify Streetwear Storefront',
        year: '2025',
        tech: ['Shopify', 'Liquid', 'Custom Theme', 'E-Commerce', 'Responsive UX'],
        description:
          'A premium streetwear online storefront built on Shopify with custom Liquid theme architecture, responsive catalog navigation, and localized Indonesian payment integration.',
        challenge:
          'Delivering a distinct editorial streetwear brand experience while keeping mobile browsing, sizing selection, and domestic checkout fast and friction-free.',
        solution:
          'Customized Shopify Liquid templates with a mobile-first catalog layout, streamlined cart drawer, and integrated domestic payment gateway flows.',
        highlights: [
          'Customized Shopify Liquid storefront theme architecture',
          'Mobile-first checkout and shopping flow optimization',
          'Integrated domestic Indonesian payment methods'
        ],
        link: 'https://canalize.asia',
        images: [
          '/projects/canalize-1.png',
          '/projects/canalize-2.png',
          '/projects/canalize-3.png',
          '/projects/canalize-4.png'
        ]
      }
    ]
  },
  {
    id: '04',
    slug: 'editorial-portfolio',
    number: '04',
    title: 'EDITORIAL PORTFOLIO WEBSITE',
    category: 'TALENT & SHOWCASE',
    year: '2026',
    tech: ['React', 'TypeScript', 'Motion UI', 'Editorial UX'],
    description:
      'Bespoke personal and talent portfolio websites crafted with high-fashion editorial typography, smooth auto-scroll lookbooks, and interactive comp-card showcases.',
    image: '/PORTOFOLIO/sirene-elena-rostova.png',
    previewVideo: '/PORTOFOLIO/sirene-elena-rostova.mp4',
    projects: [
      {
        id: 'sirene-elena-rostova',
        code: '04.A',
        title: 'SIRÈNE — ELENA ROSTOVA HIGH-FASHION MODEL PORTFOLIO',
        subtitle: 'Editorial Talent Showcase & Comp Card',
        year: '2026',
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'Motion UI', 'Auto-Scroll Lookbook'],
        description:
          'A luxury high-fashion model portfolio and digital comp-card platform engineered for Elena Rostova (SIRÈNE). Combines monochrome editorial photography, precision architectural grid hairlines, interactive auto-scroll lookbook presentation, and direct talent booking workflows.',
        challenge:
          'Presenting high-resolution fashion photography, vital model measurements (comp card), biography, and booking inquiries inside a cohesive magazine-grade layout without visual clutter.',
        solution:
          'Designed an atmospheric monochrome editorial UI featuring fine structural grid lines, smooth auto-scroll gallery playback, structured comp-card metadata, and a streamlined talent booking flow.',
        highlights: [
          'Interactive Auto-Scroll lookbook mode for effortless editorial portfolio viewing',
          'Structured digital Comp Card & Biography layout with crisp Swiss grid hairlines',
          'Direct Talent Booking interface paired with responsive full-bleed lookbook galleries'
        ],
        link: null,
        video: '/PORTOFOLIO/sirene-elena-rostova.mp4',
        images: ['/PORTOFOLIO/sirene-elena-rostova.png']
      }
    ]
  }
];

export const TECH_STACK = [
  { name: 'React', group: 'FRONTEND' },
  { name: 'Laravel', group: 'BACKEND' },
  { name: 'PHP', group: 'BACKEND' },
  { name: 'JavaScript', group: 'LANGUAGE' },
  { name: 'Node.js', group: 'RUNTIME' },
  { name: 'MySQL', group: 'DATABASE' },
  { name: 'PostgreSQL', group: 'DATABASE' },
  { name: 'HTML', group: 'MARKUP' },
  { name: 'CSS', group: 'STYLING' },
  { name: 'Tailwind CSS', group: 'FRAMEWORK' }
];

export const SERVICES_INDEX = [
  {
    number: '01',
    title: 'WEBSITE DEVELOPMENT',
    summary:
      'End-to-end engineering of high-contrast, fast-loading websites built with semantic markup and modern frontend architecture.'
  },
  {
    number: '02',
    title: 'E-COMMERCE DEVELOPMENT',
    summary:
      'Custom online storefronts engineered for clear product discovery, reliable cart state, and structured order management.'
  },
  {
    number: '03',
    title: 'COMPANY PROFILE',
    summary:
      'Editorial-grade corporate platforms and landing pages designed to communicate authority, clarity, and brand identity across every viewport.'
  },
  {
    number: '04',
    title: 'CUSTOM WEB APPLICATION',
    summary:
      'Tailored browser-based operational tools, information systems, and internal workflows matched to your exact business logic.'
  },
  {
    number: '05',
    title: 'WEBSITE MAINTENANCE',
    summary:
      'Continuous technical care, performance optimization, security updates, and feature iterations to keep your platform sharp.'
  }
];
