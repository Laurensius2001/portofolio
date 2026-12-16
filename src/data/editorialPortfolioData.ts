export type Lang = 'id' | 'en';

export type WorkCategoryId =
  | 'all'
  | 'custom-cms'
  | 'corporate-landing'
  | 'shopify-commerce'
  | 'editorial-portfolio';

export interface WorkCategoryDef {
  id: WorkCategoryId;
  label: Record<Lang, string>;
  sublabel: Record<Lang, string>;
}

export const WORK_CATEGORIES: WorkCategoryDef[] = [
  {
    id: 'all',
    label: { id: 'SEMUA KARYA', en: 'ALL WORKS' },
    sublabel: { id: 'Arsip Lengkap', en: 'Complete Archive' }
  },
  {
    id: 'custom-cms',
    label: { id: 'CUSTOM CMS & DASHBOARD', en: 'CUSTOM CMS & DASHBOARD' },
    sublabel: { id: 'CMS, Sistem & Monitoring', en: 'Bespoke CMS & Monitoring' }
  },
  {
    id: 'corporate-landing',
    label: { id: 'CORPORATE & LANDING PAGE', en: 'CORPORATE & LANDING PAGE' },
    sublabel: { id: 'Citra & Profil Brand', en: 'Brand Presence' }
  },
  {
    id: 'shopify-commerce',
    label: { id: 'SHOPIFY CUSTOM E-COMMERCE', en: 'SHOPIFY CUSTOM E-COMMERCE' },
    sublabel: { id: 'Toko Online Shopify', en: 'Shopify Commerce' }
  },
  {
    id: 'editorial-portfolio',
    label: { id: 'EDITORIAL PORTFOLIO WEBSITE', en: 'EDITORIAL PORTFOLIO WEBSITE' },
    sublabel: { id: 'Portofolio & Showcase', en: 'Talent & Showcase' }
  }
];

export interface ProjectFrame {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  label: Record<Lang, string>;
}

export interface EditorialProject {
  id: string;
  index: string;
  categoryId: Exclude<WorkCategoryId, 'all'>;
  category: Record<Lang, string>;
  title: string;
  shortDesc: Record<Lang, string>;
  about: Record<Lang, string>;
  client: string;
  role: Record<Lang, string>;
  launch: string;
  craft: Record<Lang, string[]>;
  accentColor: string;
  swatches: string[];
  cover: string;
  video?: string;
  liveUrl?: string | null;
  frames: ProjectFrame[];
}

export const PROFILE_INFO = {
  brand: 'LORENS',
  fullName: 'Lorens Adonara',
  emblem: 'LA®',
  tagline: {
    id: 'Full-Stack Web Developer & Digital Creative',
    en: 'Full-Stack Web Developer & Digital Creative'
  },
  locationShort: 'id',
  locationFull: 'Indonesia',
  email: 'lorensadonara@gmail.com',
  whatsapp: '+62 813-3738-3282',
  whatsappUrl: 'https://wa.me/6281337383282',
  github: 'https://github.com/Laurensius2001',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  portraitImage: '/profile.png',
  heroPortraitImage: '/hero-portrait.jpg',
  aboutBio: {
    id: 'Saya Lorens Adonara, Full-Stack Web Developer & Digital Creative berbasis di Indonesia yang membantu brand, startup, dan bisnis membangun website landing page berkarakter, sistem informasi operasional, custom CMS, serta toko online e-commerce berkinerja tinggi.',
    en: "I'm Lorens Adonara, a Full-Stack Web Developer & Digital Creative based in Indonesia helping brands, startups, and businesses build high-impact landing pages, operational information systems, custom CMS platforms, and scalable e-commerce storefronts."
  }
};

export const UI_COPY = {
  id: {
    header: {
      menu: 'Menu',
      statusLabel: 'Status',
      statusValue: 'Tersedia —',
      autoTour: '▶ Tur Otomatis',
      stopDemo: '■ Hentikan',
      workingGlobally: 'Working globally',
      forInquiries: 'Untuk pertanyaan',
      copied: 'Disalin ke clipboard',
      languageLabel: 'Bahasa'
    },
    work: {
      categoryFilter: 'Filter Kategori',
      client: 'Klien',
      role: 'Peran',
      launch: 'Rilis',
      scope: 'Lingkup',
      viewCaseStudy: 'Lihat Studi Kasus',
      selectedWork: 'Karya pilihan',
      scrollHint: 'Scroll atau gunakan ↑↓',
      showcaseBtn: "'26 pameran pilihan ▸",
      allWorksLabel: 'Semua Karya Pilihan'
    },
    detail: {
      backToWork: 'Kembali ke Karya',
      about: 'Tentang',
      client: 'Klien',
      launch: 'Rilis',
      role: 'Peran',
      category: 'Kategori',
      craft: 'Keahlian',
      visitSite: 'Kunjungi Situs ↗',
      nextPrefix: 'Berikutnya',
      nextProjectLabel: 'Proyek Selanjutnya',
      allWorks: 'Semua Karya Pilihan',
      scrollExplore: 'Gulir untuk menjelajah'
    },
    about: {
      eyebrow: 'Tentang — Pengembang Utama',
      headlinePre: 'Merancang ide menjadi',
      headlineAccent: 'pengalaman digital',
      headlinePost: 'yang melampaui tren.',
      pillars: [
        {
          heading: 'Keahlian Utama',
          items: [
            'Custom CMS & Aplikasi Web',
            'Website Korporat & Landing Page',
            'E-Commerce & Shopify Liquid',
            'Arsitektur REST API & Database',
            'Antarmuka Web Editorial & Interaktif'
          ]
        },
        {
          heading: 'Teknologi & Craft',
          items: [
            'React, Next.js & TypeScript',
            'Laravel, PHP & Blade',
            'Node.js, Express & Swagger UI',
            'PostgreSQL & MySQL',
            'Tailwind CSS & Motion UI'
          ]
        },
        {
          heading: 'Metrik Studio',
          items: [
            '5+ Tahun Pengalaman Rekayasa',
            '10+ Sistem Produksi Terpasang',
            'Klien Korporasi & Pemerintahan',
            'Kolaborasi Remote Global'
          ]
        }
      ]
    },
    process: {
      eyebrow: 'Metodologi',
      headlinePre: 'Bagaimana setiap sistem web',
      headlineAccent: 'dirancang.',
      intro:
        'Lima tahapan terstruktur yang menjaga keseimbangan antara arsitektur kode yang tangguh dan kejelasan pengalaman visual.',
      steps: [
        {
          num: '01',
          title: 'Riset & Penemuan',
          desc: 'Pemetaan alur bisnis, kebutuhan pengguna, serta struktur data sebelum menyentuh kode maupun kanvas antarmuka.'
        },
        {
          num: '02',
          title: 'Arsitektur & Arah Visual',
          desc: 'Perancangan skema database, arsitektur API, moodboard tipografi, dan sistem grid visual yang selaras dengan identitas brand.'
        },
        {
          num: '03',
          title: 'Antarmuka & Prototipe',
          desc: 'Pembangunan antarmuka responsif berbasis komponen modern dengan animasi halus dan hierarki konten yang jernih.'
        },
        {
          num: '04',
          title: 'Rekayasa & Pengujian',
          desc: 'Implementasi full-stack (Laravel / React / Node.js), optimasi performa loading, dan pengujian lintas perangkat desktop hingga mobile.'
        },
        {
          num: '05',
          title: 'Peluncuran & Serah Terima',
          desc: 'Deploy produksi, dokumentasi API/CMS lengkap, serta dukungan pemeliharaan agar sistem terus stabil dan siap berkembang.'
        }
      ]
    },
    contact: {
      eyebrow: 'Kolaborasi Baru',
      headlinePre: 'Mari ciptakan sesuatu yang',
      headlineAccent: 'tak terlupakan.',
      desc: 'Terbuka untuk proyek Custom CMS, Landing Page, E-Commerce, Sistem Informasi, dan kolaborasi kreatif bersama studio atau klien internasional.',
      directEmail: 'Email Langsung',
      instantChat: 'Pesan Instan',
      socialArchive: 'Sosial & Arsip',
      rights: 'HAK CIPTA DILINDUNGI UNDANG-UNDANG'
    },
    curtain: {
      workTitle: 'KARYA PILIHAN',
      workSub: 'Arsip Portofolio',
      aboutTitle: 'TENTANG',
      aboutSub: 'Pengembang Utama',
      processTitle: 'PROSES',
      processSub: 'Desain & Rekayasa',
      contactTitle: 'KONTAK',
      contactSub: 'Kolaborasi Baru'
    }
  },
  en: {
    header: {
      menu: 'Menu',
      statusLabel: 'Status',
      statusValue: 'Available —',
      autoTour: '▶ Auto Tour',
      stopDemo: '■ Stop Demo',
      workingGlobally: 'Working globally',
      forInquiries: 'For inquiries',
      copied: 'Copied to clipboard',
      languageLabel: 'Language'
    },
    work: {
      categoryFilter: 'Category Filter',
      client: 'Client',
      role: 'Role',
      launch: 'Launch',
      scope: 'Scope',
      viewCaseStudy: 'View Case Study',
      selectedWork: 'Selected work',
      scrollHint: 'Scroll or use ↑↓',
      showcaseBtn: "'26 selected showcase ▸",
      allWorksLabel: 'All Selected Works'
    },
    detail: {
      backToWork: 'Back to Work',
      about: 'About',
      client: 'Client',
      launch: 'Launch',
      role: 'Role',
      category: 'Category',
      craft: 'Craft',
      visitSite: 'Visit Live Site ↗',
      nextPrefix: 'Next',
      nextProjectLabel: 'Next Project',
      allWorks: 'All Selected Works',
      scrollExplore: 'Scroll to explore'
    },
    about: {
      eyebrow: 'About — Principal Developer',
      headlinePre: 'Engineering ideas into',
      headlineAccent: 'digital experiences',
      headlinePost: 'that outlast trends.',
      pillars: [
        {
          heading: 'Core Expertise',
          items: [
            'Custom CMS & Web Applications',
            'Corporate & Landing Page Websites',
            'E-Commerce & Shopify Liquid',
            'RESTful API & Database Architecture',
            'Editorial & Interactive Web UI'
          ]
        },
        {
          heading: 'Stack & Craft',
          items: [
            'React, Next.js & TypeScript',
            'Laravel, PHP & Blade',
            'Node.js, Express & Swagger UI',
            'PostgreSQL & MySQL',
            'Tailwind CSS & Motion UI'
          ]
        },
        {
          heading: 'Studio Metrics',
          items: [
            '5+ Years Engineering Practice',
            '10+ Production Systems Shipped',
            'Enterprise & Municipal Clients',
            'Global Remote Collaborations'
          ]
        }
      ]
    },
    process: {
      eyebrow: 'Methodology',
      headlinePre: 'How every web system is',
      headlineAccent: 'crafted.',
      intro:
        'A five-stage structured workflow balancing resilient code architecture with crisp, intentional visual clarity.',
      steps: [
        {
          num: '01',
          title: 'Research & Discovery',
          desc: 'Mapping business logic, user flows, and relational data structures before writing code or touching the interface canvas.'
        },
        {
          num: '02',
          title: 'Architecture & Direction',
          desc: 'Designing database schemas, API contracts, typographic moodboards, and responsive grid systems aligned with brand identity.'
        },
        {
          num: '03',
          title: 'Interface & Prototyping',
          desc: 'Building modern component-driven interfaces with fluid motion transitions and clear content hierarchy.'
        },
        {
          num: '04',
          title: 'Engineering & QA',
          desc: 'Full-stack implementation (Laravel / React / Node.js), performance tuning, and cross-device testing across desktop and mobile.'
        },
        {
          num: '05',
          title: 'Launch & Handover',
          desc: 'Production deployment, comprehensive API/CMS documentation, and ongoing technical support to keep systems sharp.'
        }
      ]
    },
    contact: {
      eyebrow: 'New Commissions',
      headlinePre: "Let's create something",
      headlineAccent: 'unforgettable.',
      desc: 'Open for Custom CMS, Landing Page, E-Commerce, Information Systems, and creative collaborations with studios or international clients.',
      directEmail: 'Direct Email',
      instantChat: 'Instant Chat',
      socialArchive: 'Social & Archive',
      rights: 'ALL RIGHTS RESERVED'
    },
    curtain: {
      workTitle: 'SELECTED WORKS',
      workSub: 'Portfolio Archive',
      aboutTitle: 'ABOUT',
      aboutSub: 'Principal Developer',
      processTitle: 'PROCESS',
      processSub: 'Design & Engineering',
      contactTitle: 'CONTACT',
      contactSub: 'New Commissions'
    }
  }
} as const;

export const EDITORIAL_PROJECTS: EditorialProject[] = [
  {
    id: 'vantage-clo',
    index: '01',
    categoryId: 'shopify-commerce',
    category: { id: 'Shopify Custom E-Commerce', en: 'Shopify Custom E-Commerce' },
    title: 'VANTAGE® CLO',
    shortDesc: {
      id: 'Storefront e-commerce streetwear & outerwear kontemporer dengan hero shoppable hotspot interaktif, katalog multi-kategori, dan halaman detail produk.',
      en: 'Contemporary streetwear & outerwear e-commerce storefront featuring interactive shoppable hero hotspots, multi-category catalog, and product detail view.'
    },
    about: {
      id: 'Platform e-commerce luxury streetwear untuk VANTAGE® CLO (Black Friday & AW26 Drop). Mengusung hero editorial interaktif dengan hotspot produk langsung (quick-size S–XL), etalase 12 siluet outerwear & aksesori dengan filter kategori (Outerwear, Hoodies & Tops, Bottoms, Footwear, Accessories), serta halaman detail produk dengan galeri thumbnail dan wishlist.',
      en: 'Luxury streetwear e-commerce storefront crafted for VANTAGE® CLO (Black Friday & AW26 Drop). Features an interactive shoppable hero with live product hotspots (quick-size S–XL), a 12-piece outerwear & accessories catalog with category filtering (Outerwear, Hoodies & Tops, Bottoms, Footwear, Accessories), and product detail pages with thumbnail galleries and wishlist.'
    },
    client: 'VANTAGE® CLO',
    role: { id: 'Custom Shopify & E-Commerce Developer', en: 'Custom Shopify & E-Commerce Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Storefront Streetwear & Outerwear Kustom',
        'Hero Shoppable Hotspot Interaktif',
        'Katalog Multi-Kategori & Filter Produk',
        'Halaman Detail Produk & Pemilih Ukuran'
      ],
      en: [
        'Custom Streetwear & Outerwear Storefront',
        'Interactive Shoppable Hero Hotspots',
        'Multi-Category Catalog & Product Filters',
        'Product Detail & Interactive Size Selector'
      ]
    },
    accentColor: '#141413',
    swatches: ['#141413', '#F5F5F4', '#2563EB'],
    cover: '/neeew/1.png',
    liveUrl: null,
    frames: [
      {
        type: 'video',
        src: '/neeew/video_2026-12-14_05-26-41.mp4',
        label: {
          id: '01 — Video Preview Storefront VANTAGE® CLO',
          en: '01 — VANTAGE® CLO Storefront Video Preview'
        }
      },
      {
        type: 'image',
        src: '/neeew/1.png',
        label: {
          id: '02 — Hero Storefront VANTAGE® CLO & Shoppable Hotspot Interaktif',
          en: '02 — VANTAGE® CLO Storefront Hero & Interactive Shoppable Hotspots'
        }
      },
      {
        type: 'image',
        src: '/neeew/2.png',
        label: {
          id: '03 — Katalog Lengkap 12 Siluet & Filter Multi-Kategori',
          en: '03 — Complete 12-Piece Catalog & Multi-Category Filters'
        }
      },
      {
        type: 'image',
        src: '/neeew/3.png',
        label: {
          id: '04 — Detail Produk Boxy Full-Grain Leather Zip Jacket & Cart',
          en: '04 — Boxy Full-Grain Leather Zip Jacket Detail & Add to Cart'
        }
      }
    ]
  },
  {
    id: 'kode-studio',
    index: '02',
    categoryId: 'shopify-commerce',
    category: { id: 'Shopify Custom E-Commerce', en: 'Shopify Custom E-Commerce' },
    title: 'KØDE® STUDIO',
    shortDesc: {
      id: 'Storefront e-commerce fashion arsitektural Stockholm–Seoul dengan katalog filter multi-kategori, halaman detail produk, dan lookbook editorial interaktif.',
      en: 'Architectural Stockholm–Seoul fashion e-commerce storefront featuring multi-category catalog filtering, product detail view, and interactive editorial lookbook.'
    },
    about: {
      id: 'Platform e-commerce luxury & minimalist tailoring untuk KØDE® Studio (Archive Edition 026 / Winter 2026 — Stockholm / Seoul Chapter). Mengusung tipografi editorial bersih, marquee announcement bar, etalase koleksi 8 siluet arsitektural, halaman Complete Catalog dengan filter kategori (Outerwear, Tops, Bottoms, Knitwear, Accessories), pencarian kata kunci, pemilih ukuran interaktif, serta Lookbook bergaya majalah.',
      en: 'Luxury & minimalist tailoring e-commerce storefront built for KØDE® Studio (Archive Edition 026 / Winter 2026 — Stockholm / Seoul Chapter). Features clean editorial typography, marquee announcement bar, 8-silhouette archive showcase, Complete Catalog with category filters (Outerwear, Tops, Bottoms, Knitwear, Accessories), keyword search, interactive size selector, and magazine-style Lookbook.'
    },
    client: 'KØDE® Studio',
    role: { id: 'Custom Shopify & E-Commerce Developer', en: 'Custom Shopify & E-Commerce Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Storefront Fashion Arsitektural Kustom',
        'Katalog Lengkap & Filter Multi-Kategori',
        'Halaman Detail Produk & Pemilih Ukuran',
        'Lookbook Editorial Bergaya Majalah'
      ],
      en: [
        'Custom Architectural Fashion Storefront',
        'Complete Catalog & Multi-Category Filters',
        'Product Detail & Interactive Size Selector',
        'Magazine-Style Editorial Lookbook'
      ]
    },
    accentColor: '#1E293B',
    swatches: ['#1E293B', '#F5F5F0', '#141413'],
    cover: '/codestudio/1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/codestudio/1.png',
        label: {
          id: '01 — Hero Storefront KØDE® Studio & Koleksi Winter 2026',
          en: '01 — KØDE® Studio Storefront Hero & Winter 2026 Collection'
        }
      },
      {
        type: 'image',
        src: '/codestudio/2.png',
        label: {
          id: '02 — Beranda Lengkap & Etalase 8 Siluet Arsitektural',
          en: '02 — Full Storefront Home & 8-Silhouette Archive Lineup'
        }
      },
      {
        type: 'image',
        src: '/codestudio/3.png',
        label: {
          id: '03 — Complete Catalog, Filter Kategori & Pencarian Kata Kunci',
          en: '03 — Complete Catalog, Category Filters & Keyword Search'
        }
      },
      {
        type: 'image',
        src: '/codestudio/4.png',
        label: {
          id: '04 — Detail Produk Architectural Black Nappa Leather Jacket & Cart',
          en: '04 — Architectural Black Nappa Leather Jacket Detail & Cart'
        }
      },
      {
        type: 'image',
        src: '/codestudio/5.png',
        label: {
          id: '05 — Lookbook Editorial Interaktif (Oatmeal & Ivory)',
          en: '05 — Interactive Editorial Lookbook (Oatmeal & Ivory)'
        }
      }
    ]
  },
  {
    id: 'pt-zefa',
    index: '03',
    categoryId: 'corporate-landing',
    category: { id: 'Corporate & Landing Page', en: 'Corporate & Landing Page' },
    title: 'PT ZEFA KOMODITI',
    shortDesc: {
      id: 'Website korporat & etalase ekspor komoditas berkelanjutan untuk PT Zefa Komoditi Nusantara dengan portofolio 5 komoditas unggulan dan alur permintaan penawaran.',
      en: 'Corporate website & sustainable commodities export showcase for PT Zefa Komoditi Nusantara featuring a 5-commodity portfolio and quote request flow.'
    },
    about: {
      id: 'Website profil perusahaan dan etalase ekspor B2B untuk PT Zefa Komoditi Nusantara. Menampilkan narasi produksi, penjualan, dan ekspor komoditas Indonesia (PKM, Greenbeans, Agarwood, Coconut Shell Charcoal, Briket), portofolio komoditas interaktif dengan pemesanan WhatsApp, halaman keberlanjutan, dukungan dwibahasa EN/ID, serta mode gelap & terang.',
      en: 'B2B corporate profile and export showcase for PT Zefa Komoditi Nusantara. Highlights Indonesian commodity production, sales, and global export (PKM, Greenbeans, Agarwood, Coconut Shell Charcoal, Briquettes), interactive commodity portfolio with WhatsApp ordering, sustainability stewardship, EN/ID bilingual support, and dark/light theme.'
    },
    client: 'PT Zefa Komoditi Nusantara',
    role: { id: 'Corporate Web & UI Developer', en: 'Corporate Web & UI Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Website Korporat Ekspor B2B Kustom',
        'Portofolio 5 Komoditas & Order WhatsApp',
        'Halaman Keberlanjutan & Profil Perusahaan',
        'Dukungan Dwibahasa EN/ID & Dark/Light Mode'
      ],
      en: [
        'Custom B2B Export Corporate Website',
        '5-Commodity Portfolio & WhatsApp Ordering',
        'Sustainability & Company Profile Sections',
        'EN/ID Bilingual Support & Dark/Light Mode'
      ]
    },
    accentColor: '#D4AF37',
    swatches: ['#0B0A08', '#D4AF37', '#F5F5F0'],
    cover: '/ZEFA/1 (1).png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/ZEFA/1 (1).png',
        label: {
          id: '01 — Hero PT Zefa Komoditi Nusantara & Keunggulan Ekspor Global',
          en: '01 — PT Zefa Komoditi Nusantara Hero & Global Export Highlights'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (2).png',
        label: {
          id: '02 — Portofolio 5 Komoditas Ekspor Indonesia & Order WhatsApp',
          en: '02 — 5 Indonesian Commodities Portfolio & WhatsApp Order'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (3).png',
        label: {
          id: '03 — Tentang Perusahaan: Production, Sales & Export',
          en: '03 — About Us: Production, Sales & Export Operations'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (4).png',
        label: {
          id: '04 — Bagian Sustainability: Stewardship That Begins at the Soil',
          en: '04 — Sustainability Section: Stewardship That Begins at the Soil'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (5).png',
        label: {
          id: '05 — Prinsip Keberlanjutan & Sumber Bahan Baku Bertanggung Jawab',
          en: '05 — Sustainability Principles & Responsible Sourcing'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (6).png',
        label: {
          id: '06 — Proses Ekspor & Kepatuhan Pengiriman Internasional',
          en: '06 — Export Process & International Shipping Compliance'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (7).png',
        label: {
          id: '07 — Formulir Permintaan Penawaran (Get Quote) & Kontak',
          en: '07 — Get Quote Request Form & Contact Details'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (8).png',
        label: {
          id: '08 — Tampilan Footer & Navigasi Cepat',
          en: '08 — Footer & Quick Navigation'
        }
      },
      {
        type: 'image',
        src: '/ZEFA/1 (9).png',
        label: {
          id: '09 — Tampilan Responsif & Mode Terang',
          en: '09 — Responsive View & Light Mode'
        }
      }
    ]
  },
  {
    id: 'roast-ritual',
    index: '03',
    categoryId: 'corporate-landing',
    category: { id: 'Corporate & Landing Page', en: 'Corporate & Landing Page' },
    title: 'ROAST RITUAL',
    shortDesc: {
      id: 'Landing page editorial specialty coffee roastery & slow bar dengan filter menu interaktif, jurnal kopi, dan peta lokasi.',
      en: 'Editorial landing page for a specialty coffee roastery and slow bar with filterable menu, coffee journal, and interactive location map.'
    },
    about: {
      id: 'Website profil dan etalase digital untuk Roast Ritual Specialty Coffee & Slow Bar. Mengusung arah visual editorial hangat dengan tipografi serif kontras, filter koleksi menu minuman (Signature, Espresso Bar, Cold & Tea), alur pesan dari bar, narasi roastery, galeri suasana ruang, jurnal kopi, serta integrasi peta lokasi OpenStreetMap.',
      en: 'Brand website and digital showcase crafted for Roast Ritual Specialty Coffee & Slow Bar. Combines warm editorial typography, interactive drink collection filtering (Signatures, Espresso Bar, Cold & Tea), bar ordering flow, dark espresso sensory showcase, warm interior gallery, coffee journal articles, and interactive OpenStreetMap directions.'
    },
    client: 'Roast Ritual Roastery',
    role: { id: 'Web & Editorial UI Developer', en: 'Web & Editorial UI Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Landing Page Roastery Editorial',
        'Katalog & Filter Menu Interaktif',
        'Galeri Atmosfer & Jurnal Kopi',
        'Peta Lokasi & Auto-Scroll Tour'
      ],
      en: [
        'Editorial Coffee Roastery Landing Page',
        'Filterable Signature Drink Menu',
        'Atmosphere Gallery & Coffee Journal',
        'Interactive Map & Auto-Scroll Experience'
      ]
    },
    accentColor: '#7C3F1D',
    swatches: ['#231710', '#7C3F1D', '#F7F4EE'],
    cover: '/CAFFE/1 (1).png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/CAFFE/1 (1).png',
        label: {
          id: '01 — Hero Roast Ritual & Visual Espresso',
          en: '01 — Roast Ritual Hero & Espresso Craft Visual'
        }
      },
      {
        type: 'image',
        src: '/CAFFE/1 (2).png',
        label: {
          id: '02 — Menu Signature & Filter Koleksi Minuman',
          en: '02 — Signature Drinks & Interactive Menu Filter'
        }
      },
      {
        type: 'image',
        src: '/CAFFE/1 (4).png',
        label: {
          id: '03 — Kisah Roastery & Kolase Foto',
          en: '03 — Roastery Story & Editorial Photo Collage'
        }
      },
      {
        type: 'image',
        src: '/CAFFE/1 (5).png',
        label: {
          id: '04 — Pengalaman Seduh & Micro Roastery',
          en: '04 — Sensory Brew & Micro Roastery Showcase'
        }
      },
      {
        type: 'image',
        src: '/CAFFE/1 (6).png',
        label: {
          id: '05 — Galeri Atmosfer & Pencahayaan Hangat',
          en: '05 — Visual Atmosphere & Warm Light Gallery'
        }
      },
      {
        type: 'image',
        src: '/CAFFE/1 (7).png',
        label: {
          id: '06 — Jurnal Seduh & Refleksi Pengunjung',
          en: '06 — Coffee Origin Journal & Guest Notes'
        }
      },
      {
        type: 'image',
        src: '/CAFFE/1 (8).png',
        label: {
          id: '07 — Peta Kunjungan Roastery & Footer',
          en: '07 — Roastery Map Location & Editorial Footer'
        }
      }
    ]
  },

  // =========================================================
  // 03. SHOPIFY CUSTOM E-COMMERCE (SHOPIFY COMMERCE)
  // =========================================================
  {
    id: 'canalize-asia',
    index: '03',
    categoryId: 'shopify-commerce',
    category: { id: 'Shopify Custom E-Commerce', en: 'Shopify Custom E-Commerce' },
    title: 'CANALIZE.ASIA',
    shortDesc: {
      id: 'Toko online streetwear berbasis Shopify Liquid kustom dengan pengalaman belanja mobile dan pembayaran lokal.',
      en: 'Custom Shopify Liquid streetwear storefront engineered with mobile-first merchandising and domestic Indonesian payments.'
    },
    about: {
      id: 'Toko online streetwear kustom yang dibangun di atas Shopify. Merancang template Liquid kustom, navigasi lookbook & katalog responsif, laci keranjang belanja mobile yang cepat, dan integrasi metode pembayaran domestik Indonesia.',
      en: 'A bespoke streetwear online storefront built on Shopify. Engineered custom Liquid templates, responsive lookbook & catalog filtering, streamlined mobile cart drawer, and integrated Indonesian payment methods.'
    },
    client: 'Canalize Apparel',
    role: { id: 'Shopify Liquid Developer', en: 'Shopify Liquid Developer' },
    launch: 'Mar 2025',
    craft: {
      id: [
        'Template Kustom Shopify Liquid',
        'UX Katalog & Keranjang Mobile-First',
        'Integrasi Payment Gateway Indonesia',
        'Merchandising Streetwear Editorial'
      ],
      en: [
        'Custom Shopify Liquid Templates',
        'Mobile-First Catalog & Cart UX',
        'Indonesian Payment Gateway Setup',
        'Editorial Streetwear Merchandising'
      ]
    },
    accentColor: '#141413',
    swatches: ['#141413', '#A3A3A3', '#FAFAFA'],
    cover: '/projects/canalize-1.png',
    liveUrl: 'https://canalize.asia',
    frames: [
      {
        type: 'image',
        src: '/projects/canalize-1.png',
        label: {
          id: '01 — Hero Storefront & Lookbook Streetwear',
          en: '01 — Streetwear Storefront Hero & Lookbook'
        }
      },
      {
        type: 'image',
        src: '/projects/canalize-2.png',
        label: {
          id: '02 — Grid Koleksi Busana Responsif',
          en: '02 — Responsive Apparel Collection Grid'
        }
      },
      {
        type: 'image',
        src: '/projects/canalize-3.png',
        label: {
          id: '03 — Detail Produk & Pilihan Ukuran',
          en: '03 — Product Detail & Size Selection'
        }
      },
      {
        type: 'image',
        src: '/projects/canalize-4.png',
        label: {
          id: '04 — Alur Checkout Mobile Cepat',
          en: '04 — Streamlined Mobile Checkout Flow'
        }
      }
    ]
  },
  {
    id: 'outrage-studio',
    index: '04',
    categoryId: 'shopify-commerce',
    category: { id: 'Shopify Custom E-Commerce', en: 'Shopify Custom E-Commerce' },
    title: 'OUTRAGE',
    shortDesc: {
      id: 'Storefront luxury streetwear kustom bergaya editorial dengan filter katalog multi-atribut, halaman produk, lookbook, dan alur checkout ala Shopify.',
      en: 'Editorial luxury streetwear storefront featuring multi-attribute catalog filtering, product pages, SS26 lookbook, and Shopify-style checkout flow.'
    },
    about: {
      id: 'E-commerce streetwear mewah kustom untuk OUTRAGE Studio (SS26 Collection). Memadukan hero monokrom kontras tinggi, katalog produk dengan filter kategori, rentang harga, ukuran, dan warna, halaman detail varian interaktif, alur checkout multi-metode pembayaran (Kartu, Virtual Account, QRIS & kode promo), serta arsip editorial lookbook.',
      en: 'A bespoke luxury streetwear e-commerce storefront crafted for OUTRAGE Studio (SS26 Collection). Features a monochrome editorial hero, multi-attribute product catalog filtering (category, price, size, color), rich variant product pages, Shopify-style checkout flow with promo codes, Card/VA/QRIS simulation, lookbook archive, and studio pages.'
    },
    client: 'OUTRAGE Studio',
    role: { id: 'Custom E-Commerce & UI Developer', en: 'Custom E-Commerce & UI Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Storefront Editorial Luxury Streetwear',
        'Filter Katalog Multi-Atribut & Varian Produk',
        'Alur Checkout Kartu, VA & QRIS Ala Shopify',
        'Arsip Lookbook SS26 & Layanan Klien'
      ],
      en: [
        'Editorial Luxury Streetwear Storefront',
        'Multi-Attribute Catalog Filter & Variants',
        'Shopify-Style Card, VA & QRIS Checkout',
        'SS26 Lookbook Archive & Client Service'
      ]
    },
    accentColor: '#141413',
    swatches: ['#141413', '#F4F2ED', '#7A7975'],
    cover: '/e-comers/1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/e-comers/1.png',
        label: {
          id: '01 — Hero Storefront DEFINE OUTRAGE (SS26 Collection)',
          en: '01 — DEFINE OUTRAGE Storefront Hero (SS26 Collection)'
        }
      },
      {
        type: 'image',
        src: '/e-comers/2.png',
        label: {
          id: '02 — Katalog Semua Produk & Filter Multi-Atribut',
          en: '02 — All Products Catalog & Multi-Attribute Filters'
        }
      },
      {
        type: 'image',
        src: '/e-comers/3.png',
        label: {
          id: '03 — Halaman Detail Produk, Ukuran & Komposisi',
          en: '03 — Product Detail, Sizing & Composition'
        }
      },
      {
        type: 'image',
        src: '/e-comers/4.png',
        label: {
          id: '04 — Simulasi Checkout Ala Shopify & Metode Pembayaran',
          en: '04 — Shopify-Style Checkout & Payment Simulation'
        }
      },
      {
        type: 'image',
        src: '/e-comers/5.png',
        label: {
          id: '05 — Halaman Layanan Klien & Formulir Kontak',
          en: '05 — Client Service & Studio Contact Inquiry'
        }
      },
      {
        type: 'image',
        src: '/e-comers/6.png',
        label: {
          id: '06 — Arsip Editorial Lookbook Monokrom SS26',
          en: '06 — Monochrome SS26 Editorial Lookbook Archive'
        }
      },
      {
        type: 'image',
        src: '/e-comers/7.png',
        label: {
          id: '07 — Kisah Brand & Standar Produksi Terbatas',
          en: '07 — Brand Philosophy & Limited-Run Craft'
        }
      }
    ]
  },

  // =========================================================
  // 04. EDITORIAL PORTFOLIO WEBSITE (TALENT & SHOWCASE)
  // =========================================================
  {
    id: 'sirene-portfolio',
    index: '05',
    categoryId: 'editorial-portfolio',
    category: { id: 'Editorial Portfolio Website', en: 'Editorial Portfolio Website' },
    title: 'SIRÈNE ARCHIVE',
    shortDesc: {
      id: 'Portofolio model high-fashion dan comp card digital dengan fitur auto-scroll lookbook & grid editorial monokrom.',
      en: 'High-fashion model portfolio and digital comp card featuring auto-scroll lookbooks and monochrome editorial grids.'
    },
    about: {
      id: 'Portofolio talenta mewah untuk Elena Rostova (SIRÈNE). Dirancang layaknya monograf fesyen independen—memadukan fotografi potret monokrom kontras tinggi, garis grid struktural halus, mode pemutaran lookbook otomatis, dan alur booking langsung.',
      en: 'A luxury talent portfolio engineered for Elena Rostova (SIRÈNE). Designed like an independent fashion monograph—pairing high-contrast monochrome portrait framing, delicate structural grid hairlines, interactive auto-scroll lookbook playback, and direct talent booking.'
    },
    client: 'Elena Rostova / SIRÈNE',
    role: { id: 'Editorial Web & Motion UI', en: 'Editorial Web & Motion UI' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Arah Visual Editorial Monokrom',
        'Pemutaran Lookbook Auto-Scroll',
        'Arsitektur Comp Card Digital',
        'Alur Booking Talenta Langsung'
      ],
      en: [
        'Monochrome Editorial Art Direction',
        'Auto-Scroll Lookbook Playback',
        'Digital Comp Card Architecture',
        'Direct Talent Booking Flow'
      ]
    },
    accentColor: '#141413',
    swatches: ['#141413', '#7A7975', '#EAE8E3'],
    cover: '/PORTOFOLIO/sirene-elena-rostova.png',
    video: '/PORTOFOLIO/sirene-elena-rostova.mp4',
    liveUrl: null,
    frames: [
      {
        type: 'video',
        src: '/PORTOFOLIO/sirene-elena-rostova.mp4',
        poster: '/PORTOFOLIO/sirene-elena-rostova.png',
        label: {
          id: '01 — Demo Lookbook Auto-Scroll & Comp Card',
          en: '01 — Auto-Scroll Editorial Lookbook & Comp Card Demo'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/sirene-elena-rostova.png',
        label: {
          id: '02 — Potret Hero & Spesifikasi Talenta',
          en: '02 — Hero Portrait & Talent Specifications'
        }
      }
    ]
  },
  {
    id: 'lorens-brutalist',
    index: '06',
    categoryId: 'editorial-portfolio',
    category: { id: 'Editorial Portfolio Website', en: 'Editorial Portfolio Website' },
    title: 'LORENS BRUTALIST',
    shortDesc: {
      id: 'Portofolio developer Swiss Brutalist double-poster dengan kanvas grain taktil, indeks video hover, dan arsip kategori.',
      en: 'Swiss Brutalist double-poster developer portfolio with tactile grain canvas, interactive hover video index, and category archives.'
    },
    about: {
      id: 'Edisi portofolio Swiss Brutalist berkontras tinggi dengan poster ganda #FF4B0B yang saling bertumpuk, tipografi Space Grotesk & JetBrains Mono, preview video mengikuti kursor, halaman arsip kategori terpisah, serta tur rekaman otomatis.',
      en: 'A high-contrast Swiss Brutalist portfolio edition crafted with overlapping #FF4B0B poster sheets, Space Grotesk & JetBrains Mono typography, cursor-following video previews, dedicated project category pages, and automated demo tour playback.'
    },
    client: 'Lorens Studio Edition',
    role: { id: 'Desain & Rekayasa Full-Stack', en: 'Design & Full-Stack Engineering' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'UI Poster Ganda Swiss Brutalist',
        'Indeks Video Mengikuti Kursor',
        'Halaman Arsip Kategori Terpisah',
        'Tur Auto-Scroll Terkoreografi'
      ],
      en: [
        'Swiss Brutalist Double-Poster UI',
        'Cursor-Following Video Index',
        'Dedicated Category Archive Pages',
        'Choreographed Auto-Scroll Tour'
      ]
    },
    accentColor: '#FF4B0B',
    swatches: ['#FF4B0B', '#101010', '#F1EFE8'],
    cover: '/PORTOFOLIO/lorens-brutalist-2.png',
    video: '/PORTOFOLIO/lorens-brutalist-demo.mp4',
    liveUrl: null,
    frames: [
      {
        type: 'video',
        src: '/PORTOFOLIO/lorens-brutalist-demo.mp4',
        poster: '/PORTOFOLIO/lorens-brutalist-2.png',
        label: {
          id: '01 — Demo Interaktif Portofolio Swiss Brutalist',
          en: '01 — Interactive Swiss Brutalist Portfolio Walkthrough'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/lorens-brutalist-2.png',
        label: {
          id: '02 — Hero Poster Ganda Bertumpuk & Potret Miring',
          en: '02 — Overlapping Double-Poster Hero & Tilted Portrait'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/lorens-brutalist-3.png',
        label: {
          id: '03 — Indeks Proyek dengan Preview Video Auto-Loop',
          en: '03 — Project Index with Floating Auto-Loop Video Preview'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/lorens-brutalist-4.png',
        label: {
          id: '04 — Halaman Arsip Kategori & Pemutar Media',
          en: '04 — Dedicated Category Archive & Media Player'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/lorens-brutalist-5.png',
        label: {
          id: '05 — Dossier Pengembang & Matriks Teknologi',
          en: '05 — Developer Dossier & Technical Stack Matrix'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/lorens-brutalist-6.png',
        label: {
          id: '06 — Indeks Layanan Bernomor (01 — 05)',
          en: '06 — Numbered Services Index (01 — 05)'
        }
      },
      {
        type: 'image',
        src: '/PORTOFOLIO/lorens-brutalist-1.png',
        label: {
          id: '07 — Footer Kolaborasi Oranye Monolitik',
          en: '07 — Monolithic Orange Collaboration Footer'
        }
      }
    ]
  },
  // =========================================================
  // 01. CUSTOM CMS APPLICATION (BESPOKE CMS & SYSTEMS)
  // =========================================================
  {
    id: 'srimart-grosir',
    index: '07',
    categoryId: 'custom-cms',
    category: { id: 'Aplikasi Custom CMS', en: 'Custom CMS Application' },
    title: 'SRIMART GROSIR',
    shortDesc: {
      id: 'E-commerce grosir sembako full-stack dengan rekomendasi bundel Algoritma Apriori dan checkout multi-bank.',
      en: 'Full-stack wholesale grocery e-commerce CMS with Apriori data mining bundle recommendations and multi-bank checkout.'
    },
    about: {
      id: 'Sistem e-commerce grosir sembako end-to-end yang dibangun mandiri menggunakan Laravel 11 dan MySQL. Mengintegrasikan Algoritma Apriori untuk menganalisis pola transaksi dan merekomendasikan kombinasi produk terbaik, dilengkapi stok SKU real-time dan pembayaran QRIS.',
      en: 'An end-to-end wholesale grocery e-commerce system built independently with Laravel 11 and MySQL. Integrates the Apriori association-rule algorithm to analyze basket patterns and recommend frequent product bundles alongside real-time SKU stock and QRIS checkout.'
    },
    client: 'Srimart Grosir',
    role: { id: 'Full-Stack Web Developer', en: 'Full-Stack Web Developer' },
    launch: 'Oct 2026',
    craft: {
      id: [
        'Arsitektur Laravel 11 & MySQL',
        'Mesin Rekomendasi Apriori',
        'CMS Inventori SKU Multi-Kategori',
        'Checkout Multi-Bank & QRIS'
      ],
      en: [
        'Laravel 11 & MySQL Architecture',
        'Apriori Bundle Recommendation Engine',
        'Multi-Category SKU Inventory CMS',
        'Multi-Bank & QRIS Checkout'
      ]
    },
    accentColor: '#15803D',
    swatches: ['#15803D', '#1E293B', '#F1F5F9'],
    cover: '/projects/srimart-1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/projects/srimart-1.png',
        label: {
          id: '01 — Etalase Grosir & Katalog Kategori',
          en: '01 — Wholesale Storefront & Category Catalog'
        }
      },
      {
        type: 'image',
        src: '/projects/srimart-2.png',
        label: {
          id: '02 — Rekomendasi Produk Algoritma Apriori',
          en: '02 — Apriori Frequent Itemset Recommendations'
        }
      },
      {
        type: 'image',
        src: '/projects/srimart-3.png',
        label: {
          id: '03 — Keranjang Belanja & Ringkasan Pesanan',
          en: '03 — Cart State & Order Summary'
        }
      },
      {
        type: 'image',
        src: '/projects/srimart-4.png',
        label: {
          id: '04 — Pembayaran Transfer Bank & QRIS',
          en: '04 — Multi-Method Payment & QRIS Flow'
        }
      },
      {
        type: 'image',
        src: '/projects/srimart-5.png',
        label: {
          id: '05 — Dashboard Admin Manajemen Inventori',
          en: '05 — Administrative Inventory Dashboard'
        }
      }
    ]
  },
  {
    id: 'chata-studio',
    index: '08',
    categoryId: 'custom-cms',
    category: { id: 'Aplikasi Custom CMS', en: 'Custom CMS Application' },
    title: 'CHATA STUDIO',
    shortDesc: {
      id: 'CMS reservasi salon nail art full-stack dengan engine slot anti-bentrok dan otomasi WhatsApp.',
      en: 'Full-stack nail art reservation CMS featuring a duration-based anti-double-booking slot engine and WhatsApp automation.'
    },
    about: {
      id: 'Dibangun dengan Laravel 12 dan Tailwind CSS untuk Chata Nail Art & Studio. Dilengkapi Real-Time Slot Engine anti-double-booking berbasis durasi perawatan, booking pelanggan tanpa wajib login, otomasi pesan WhatsApp 1-klik, serta dashboard analitik omset studio.',
      en: 'Built with Laravel 12 and Tailwind CSS for Chata Nail Art & Studio. Features a real-time slot allocation engine preventing overlapping bookings by treatment duration, guest booking without login, automated 1-click WhatsApp templates, and studio revenue analytics.'
    },
    client: 'Chata Nail Art & Studio',
    role: { id: 'Full-Stack System Builder', en: 'Full-Stack System Builder' },
    launch: 'Sep 2026',
    craft: {
      id: [
        'Slot Engine Real-Time Anti-Bentrok',
        'Otomasi Pesan WhatsApp 1-Klik',
        'Reservasi Tamu Tanpa Login',
        'CMS Kalender & Omset Studio'
      ],
      en: [
        'Real-Time Anti-Overlap Slot Engine',
        '1-Click WhatsApp Message Automation',
        'Frictionless Guest Reservation UI',
        'Studio Calendar & Revenue CMS'
      ]
    },
    accentColor: '#9D174D',
    swatches: ['#9D174D', '#FBCFE8', '#1F2937'],
    cover: '/NailArt/nailart-1.png',
    video: '/NailArt/nailart-demo.mp4',
    liveUrl: null,
    frames: [
      {
        type: 'video',
        src: '/NailArt/nailart-demo.mp4',
        poster: '/NailArt/nailart-1.png',
        label: {
          id: '01 — Demo Interaktif Studio & Sistem Booking',
          en: '01 — Interactive Studio & Booking System Walkthrough'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-1.png',
        label: {
          id: '02 — Hero Studio & Sistem Anti-Bentrok',
          en: '02 — Studio Landing & Anti-Overlap Booking Hero'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-2.png',
        label: {
          id: '03 — Dashboard Admin & Laporan Omset Chata Studio',
          en: '03 — Chata Studio Admin Dashboard & Revenue Analytics'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-3.png',
        label: {
          id: '04 — Katalog Layanan Gel Polish & Halal Gel',
          en: '04 — Gel Polish & Halal Gel Treatment Catalog'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-4.png',
        label: {
          id: '05 — Kisah Brand & Sertifikasi Sterilisasi',
          en: '05 — Brand Story & Hygiene Certification'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-5.png',
        label: {
          id: '06 — Galeri Hasil Karya Nail Art dengan Filter',
          en: '06 — Filterable Nail Art Lookbook Gallery'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-6.png',
        label: {
          id: '07 — Daftar Harga Perawatan & Durasi Layanan',
          en: '07 — Official Treatment Pricelist & Duration Matrix'
        }
      },
      {
        type: 'image',
        src: '/NailArt/nailart-7.png',
        label: {
          id: '08 — Formulir Reservasi Jadwal Online Real-Time',
          en: '08 — Real-Time Online Schedule Reservation Form'
        }
      }
    ]
  },
  {
    id: 'bts-sodong-net',
    index: '09',
    categoryId: 'custom-cms',
    category: { id: 'Aplikasi Custom CMS', en: 'Custom CMS Application' },
    title: 'BTS SODONG NET',
    shortDesc: {
      id: 'Sistem pelayanan keluhan pelanggan ISP, monitoring bandwidth, dan cetak struk kasir thermal POS.',
      en: 'Full-stack ISP complaint ticketing, subscriber monitoring, and thermal POS receipt system for BUMDes Tirta Sejahtera.'
    },
    about: {
      id: 'Sistem informasi operasional full-stack untuk divisi internet BUMDes Tirta Sejahtera. Dilengkapi alur tiket keluhan 3 tahap (Menunggu -> Diproses -> Selesai), manajemen paket bandwidth, dokumentasi REST API di Swagger UI, dan pencetakan langsung ke printer thermal POS.',
      en: 'An operational information system engineered for BUMDes Tirta Sejahtera’s internet division. Features a 3-stage complaint ticket pipeline (Pending -> In Progress -> Resolved), bandwidth package management, Swagger-documented REST API, and direct thermal POS receipt printing.'
    },
    client: 'BUMDes Tirta Sejahtera',
    role: { id: 'Arsitek Full-Stack & API', en: 'Full-Stack & API Architect' },
    launch: 'Aug 2025',
    craft: {
      id: [
        'Arsitektur REST React.js & Node.js',
        'Pipeline Tiket PostgreSQL',
        'Dokumentasi API Swagger UI',
        'Cetak Struk Printer Thermal POS'
      ],
      en: [
        'React.js & Node.js REST Architecture',
        'PostgreSQL Ticket Pipeline',
        'Swagger UI API Documentation',
        'Thermal POS Receipt Printing'
      ]
    },
    accentColor: '#1D4ED8',
    swatches: ['#1D4ED8', '#0F172A', '#E2E8F0'],
    cover: '/projects/sodong-3.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/projects/sodong-3.png',
        label: {
          id: '01 — Dashboard Operasional & Ringkasan Tiket',
          en: '01 — Operations Dashboard & Ticket Overview'
        }
      },
      {
        type: 'image',
        src: '/projects/sodong-2.png',
        label: {
          id: '02 — Alur Penanganan Keluhan Pelanggan',
          en: '02 — Customer Complaint Resolution Pipeline'
        }
      },
      {
        type: 'image',
        src: '/projects/sodong-1.png',
        label: {
          id: '03 — Tagihan Pelanggan & Output Thermal POS',
          en: '03 — Subscriber Billing & Thermal POS Output'
        }
      }
    ]
  },
  {
    id: 'desa-jatiroke',
    index: '10',
    categoryId: 'custom-cms',
    category: { id: 'Aplikasi Custom CMS', en: 'Custom CMS Application' },
    title: 'DESA JATIROKE',
    shortDesc: {
      id: 'Portal digital resmi pemerintah desa dan CMS kependudukan untuk Desa Jatiroke, Sumedang.',
      en: 'Official municipal digital gateway and demographic CMS portal for Jatiroke Village, Sumedang.'
    },
    about: {
      id: 'Portal layanan publik dan informasi resmi Pemerintah Desa Jatiroke. Memudahkan perangkat desa dalam pengelolaan basis data kependudukan, dashboard statistik interaktif, publikasi berita resmi, serta promosi potensi wisata lokal.',
      en: 'The official government and public services portal for Jatiroke Village. Empowers village administrators with verified citizen demographic records, interactive statistical dashboards, news publishing, and local tourism promotion.'
    },
    client: 'Pemerintah Desa Jatiroke',
    role: { id: 'Full-Stack Web Developer', en: 'Full-Stack Web Developer' },
    launch: 'Jun 2025',
    craft: {
      id: [
        'Portal Layanan Publik Next.js',
        'CMS Data Penduduk Node.js & PostgreSQL',
        'Statistik Demografi Interaktif',
        'Panel Verifikasi Administrasi Desa'
      ],
      en: [
        'Next.js Public Services Portal',
        'Node.js & PostgreSQL Census CMS',
        'Interactive Demographic Statistics',
        'Administrative Verification Panel'
      ]
    },
    accentColor: '#0F766E',
    swatches: ['#0F766E', '#1E293B', '#F0FDFA'],
    cover: '/projects/jatiroke-1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/projects/jatiroke-1.png',
        label: {
          id: '01 — Halaman Utama Portal Resmi Desa',
          en: '01 — Official Village Portal Landing View'
        }
      },
      {
        type: 'image',
        src: '/projects/jatiroke-2.png',
        label: {
          id: '02 — Informasi Publik & Promosi Wisata Desa',
          en: '02 — Public Information & Tourism Showcase'
        }
      },
      {
        type: 'image',
        src: '/projects/jatiroke-3.png',
        label: {
          id: '03 — Dashboard Statistik Kependudukan',
          en: '03 — Citizen Demographic Statistics'
        }
      },
      {
        type: 'image',
        src: '/projects/jatiroke-4.png',
        label: {
          id: '04 — Panel CMS Administrasi Desa',
          en: '04 — Village Administrative CMS Dashboard'
        }
      }
    ]
  },

  // =========================================================
  // 02. CORPORATE & LANDING PAGE (BRAND PRESENCE)
  // =========================================================
  {
    id: 'aurelia-drive',
    index: '11',
    categoryId: 'corporate-landing',
    category: { id: 'Corporate & Landing Page', en: 'Corporate & Landing Page' },
    title: 'AURELIA DRIVE',
    shortDesc: {
      id: 'Platform mobilitas eksekutif dan sewa mobil mewah di Jakarta, Bandung, dan Bali dengan filter armada langsung.',
      en: 'Executive mobility platform and luxury car rental showcase across Jakarta, Bandung, and Bali with live fleet filtering.'
    },
    about: {
      id: 'Aurelia Private Mobility mempresentasikan prestise layanan VVIP dengan pencarian armada yang instan. Dirancang dengan tema editorial emerald & champagne, carousel kendaraan flagship, pengalih tema, serta bilah pencarian lokasi dan tanggal jemput.',
      en: 'Aurelia Private Mobility needed a digital presence that conveys VVIP concierge prestige while keeping fleet discovery effortless. Crafted with a deep emerald & champagne editorial system, interactive VVIP vehicle carousel, theme switcher, and instant pickup & date search bar.'
    },
    client: 'Aurelia Private Mobility',
    role: { id: 'Frontend & UI Engineering', en: 'Frontend & UI Engineering' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'UI Landing Page Eksekutif',
        'Carousel Armada VVIP Interaktif',
        'Sistem Tema Multi-Palet Emerald',
        'Bilah Pencarian Lokasi & Tanggal'
      ],
      en: [
        'Executive Landing Page UI',
        'Interactive VVIP Fleet Carousel',
        'Multi-Theme Emerald System',
        'Pickup & Date Search Bar'
      ]
    },
    accentColor: '#163D2F',
    swatches: ['#163D2F', '#D9B66B', '#F4F1EA'],
    cover: '/projects/aurelia-drive.png',
    video: '/projects/aurelia-drive.mp4',
    liveUrl: null,
    frames: [
      {
        type: 'video',
        src: '/projects/aurelia-drive.mp4',
        poster: '/projects/aurelia-drive.png',
        label: {
          id: '01 — Demo Interaktif Hero & Eksplorasi Armada',
          en: '01 — Interactive Hero Showcase & Live Fleet Scroll'
        }
      },
      {
        type: 'image',
        src: '/projects/aurelia-drive.png',
        label: {
          id: '02 — Komposisi Hero Emerald & Form Pencarian',
          en: '02 — Emerald Editorial Hero & Search Bar Composition'
        }
      }
    ]
  },
  {
    id: 'matapulpen',
    index: '12',
    categoryId: 'corporate-landing',
    category: { id: 'Corporate & Landing Page', en: 'Corporate & Landing Page' },
    title: 'MATAPULPEN',
    shortDesc: {
      id: 'Showcase resmi agensi kreatif digital dengan visual kontras tinggi, 3D motion, dan studi kasus interaktif.',
      en: 'Official digital agency showcase combining high-contrast Swiss visuals, 3D motion, and interactive case studies.'
    },
    about: {
      id: 'Platform web resmi untuk agensi kreatif Matapulpen. Memadukan arsitektur web berkinerja tinggi, identitas brand tajam, serta galeri studi kasus interaktif untuk klien seperti Pointgo, Hwasamee, dan MSI GE7 di layanan Branding, 3D Visuals, Social Ads, dan Website.',
      en: 'Official web platform engineered for Matapulpen creative agency. Combines modern high-performance web architecture, striking brand visuals, and filterable case studies for brands including Pointgo, Hwasamee, and MSI GE7 across Branding, 3D Visuals, Social Ads, and Websites.'
    },
    client: 'Matapulpen Studio',
    role: { id: 'Web Development & Motion UI', en: 'Web Development & Motion UI' },
    launch: 'Nov 2026',
    craft: {
      id: [
        'Arsitektur Web Agensi Kreatif',
        'Etalase Studi Kasus Interaktif',
        'Sistem Grid Layanan 4 Kolom',
        'UI Gelap & Cobalt Responsif'
      ],
      en: [
        'Creative Agency Web Architecture',
        'Interactive Case Study Showcase',
        '4-Pillar Service Grid System',
        'Responsive Dark & Cobalt UI'
      ]
    },
    accentColor: '#001AFF',
    swatches: ['#0A0A0A', '#001AFF', '#B6F500'],
    cover: '/MATAPULPEN/1.png',
    liveUrl: 'https://matapulpen.com/',
    frames: [
      {
        type: 'image',
        src: '/MATAPULPEN/1.png',
        label: {
          id: '01 — Pernyataan Hero & Positioning Brand',
          en: '01 — Hero Statement & Brand Positioning'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/2.png',
        label: {
          id: '02 — Kisah Brand Cobalt & Visual Interaktif',
          en: '02 — Cobalt Brand Story & Interactive Visual'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/3.png',
        label: {
          id: '03 — Matriks Layanan Empat Pilar',
          en: '03 — Four-Column Discipline Matrix'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/4.png',
        label: {
          id: '04 — Preview Hover Studi Kasus Pilihan',
          en: '04 — Selected Case Study Hover Preview'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/5.png',
        label: {
          id: '05 — Narasi Editorial Studio',
          en: '05 — Editorial Studio Narrative'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/6.png',
        label: {
          id: '06 — Showcase Visual & Bagian Motion',
          en: '06 — Visual Showcase & Motion Section'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/7.png',
        label: {
          id: '07 — Eksplorasi Portofolio Klien',
          en: '07 — Client Portfolio Exploration'
        }
      },
      {
        type: 'image',
        src: '/MATAPULPEN/8.png',
        label: {
          id: '08 — Footer Kontak & Konversi',
          en: '08 — Contact & Conversion Footer'
        }
      }
    ]
  },
  {
    id: 'ztech-7sol',
    index: '13',
    categoryId: 'corporate-landing',
    category: { id: 'Corporate & Landing Page', en: 'Corporate & Landing Page' },
    title: 'ZTECH 7 SOL',
    shortDesc: {
      id: 'Platform profil perusahaan dan etalase inovasi bahan bakar ramah lingkungan 7 SOL PT Zefri Teknologi Jaya.',
      en: 'Corporate web platform and digital showcase for PT Zefri Teknologi Jaya highlighting eco-friendly 7 SOL fuel innovation.'
    },
    about: {
      id: 'Website profil korporat berkecepatan tinggi dan etalase produk digital untuk PT Zefri Teknologi Jaya. Menampilkan inovasi energi ramah lingkungan 7 SOL (Gasoline, Diesel, Marine, Industri) beserta alur konsultasi 1-klik langsung ke WhatsApp tim penjualan.',
      en: 'A high-speed corporate profile and digital product showcase built for PT Zefri Teknologi Jaya. Highlights Indonesia’s 7 SOL eco-friendly fuel formula across Gasoline, Diesel, Marine, and Industrial variants with direct 1-click WhatsApp sales consultation.'
    },
    client: 'PT Zefri Teknologi Jaya',
    role: { id: 'React & UI Developer', en: 'React & UI Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Platform Web Identitas Korporat',
        'Etalase Katalog Produk 7 SOL',
        'Build Cepat React & Vite',
        'Alur Konsultasi WhatsApp Instan'
      ],
      en: [
        'Corporate Identity Web Platform',
        '7 SOL Product Catalog Showcase',
        'React & Vite High-Speed Build',
        'Direct WhatsApp Quotation Flow'
      ]
    },
    accentColor: '#EA580C',
    swatches: ['#EA580C', '#111827', '#F8FAFC'],
    cover: '/ZTCH/ztech-7sol.png',
    video: '/ZTCH/ztech-7sol.mp4',
    liveUrl: null,
    frames: [
      {
        type: 'video',
        src: '/ZTCH/ztech-7sol.mp4',
        poster: '/ZTCH/ztech-7sol.png',
        label: {
          id: '01 — Demo Interaktif Etalase Korporat',
          en: '01 — Interactive Corporate Showcase Walkthrough'
        }
      },
      {
        type: 'image',
        src: '/ZTCH/ztech-7sol.png',
        label: {
          id: '02 — Komposisi Hero Energi Nasional 7 SOL',
          en: '02 — 7 SOL National Energy Hero Composition'
        }
      }
    ]
  },
  {
    id: 'desa-sukamulya',
    index: '14',
    categoryId: 'corporate-landing',
    category: { id: 'Corporate & Landing Page', en: 'Corporate & Landing Page' },
    title: 'DESA SUKAMULYA',
    shortDesc: {
      id: 'Portal resmi informasi desa wisata & agrikultur dengan layanan administrasi warga, berita, dan peta wilayah interaktif.',
      en: 'Official village tourism and agriculture portal featuring digital citizen services, news agenda, and interactive territorial mapping.'
    },
    about: {
      id: 'Portal digital resmi Pemerintah Desa Sukamulya, Kabupaten Subang. Menghadirkan profil sejarah desa, etalase potensi ekowisata & pertanian, struktur pemerintahan, portal berita & agenda warga, simulasi layanan administrasi publik, galeri visual, serta peta wilayah interaktif.',
      en: 'Official public web portal for Desa Sukamulya, Subang Regency. Combines village history storytelling, eco-tourism and agriculture showcases, governance hierarchy, filtered news & agenda, digital citizen service simulations, a visual gallery, and interactive OpenStreetMap territorial mapping.'
    },
    client: 'Pemerintah Desa Sukamulya',
    role: { id: 'Web & UI Developer', en: 'Web & UI Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Portal Pemerintahan & Wisata Desa',
        'Simulasi Layanan Administrasi Publik',
        'Berita, Agenda & Galeri Filter',
        'Integrasi Peta Wilayah Interaktif'
      ],
      en: [
        'Village Governance & Tourism Portal',
        'Digital Public Service Flows',
        'Filtered News, Agenda & Gallery',
        'Interactive OpenStreetMap Integration'
      ]
    },
    accentColor: '#143326',
    swatches: ['#143326', '#C99B3B', '#F5F2EB'],
    cover: '/desa/desa (1).png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/desa/desa (1).png',
        label: {
          id: '01 — Hero Portal Desa & Sekilas Wilayah',
          en: '01 — Village Portal Hero & Territory Overview'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (2).png',
        label: {
          id: '02 — Profil & Sejarah Desa',
          en: '02 — Village Profile & Heritage History'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (3).png',
        label: {
          id: '03 — Potensi Wisata & Produk Lokal',
          en: '03 — Local Tourism & Agriculture Showcase'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (4).png',
        label: {
          id: '04 — Perangkat & Struktur Pemerintahan',
          en: '04 — Village Officials & Governance Structure'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (5).png',
        label: {
          id: '05 — Berita, Pengumuman & Agenda Desa',
          en: '05 — News, Announcements & Community Agenda'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (6).png',
        label: {
          id: '06 — Layanan Publik & Aspirasi Warga',
          en: '06 — Digital Citizen Services & Aspirations'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (7).png',
        label: {
          id: '07 — Galeri Dokumentasi Visual',
          en: '07 — Visual Life & Landscape Gallery'
        }
      },
      {
        type: 'image',
        src: '/desa/desa (8).png',
        label: {
          id: '08 — Peta Lokasi & Footer Informasi',
          en: '08 — Interactive Territorial Map & Footer'
        }
      }
    ]
  },
  {
    id: 'nexora-dashboard',
    index: '15',
    categoryId: 'custom-cms',
    category: { id: 'Dashboard Monitoring & CMS', en: 'Monitoring Dashboard & CMS' },
    title: 'NEXORA DASHBOARD MONITOR',
    shortDesc: {
      id: 'Platform Dashboard Monitoring & Revenue Intelligence 15 modul untuk pantau MRR real-time, kesehatan akun, dan deteksi risiko churn.',
      en: '15-module Monitoring Dashboard & Revenue Intelligence platform tracking real-time MRR, account health, and AI churn signals.'
    },
    about: {
      id: 'Aplikasi Dashboard Monitoring SaaS & Revenue Intelligence untuk tim RevOps modern. Menghadirkan dashboard pemantauan real-time 15 modul: monitoring Total Revenue & MRR langsung, funnel akuisisi pengguna, radar kesehatan akun heksagonal, tabel monitoring Accounts at Risk, sinkronisasi Stripe/Snowflake/HubSpot, matriks harga ARR, hingga command palette ⌘K.',
      en: 'An enterprise SaaS Monitoring Dashboard & Revenue Intelligence workspace for high-velocity RevOps teams. Features a 15-module live monitoring console: real-time Total Revenue & MRR telemetry, user acquisition funnels, 5-pillar hexagonal account health radar, Accounts at Risk monitoring tables, bi-directional Stripe/Snowflake/HubSpot sync, ARR pricing plans, and ⌘K command palette.'
    },
    client: 'Nexora Telemetry',
    role: { id: 'Dashboard Monitor & SaaS UI Engineer', en: 'Monitoring Dashboard & SaaS UI Engineer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Dashboard Monitoring Revenue Real-Time',
        'Sistem Pemantauan Risiko & Churn AI',
        'Visualisasi MRR, Funnel & Radar Heksagonal',
        'Workspace Dark-Mode & Command Palette ⌘K'
      ],
      en: [
        'Real-Time Revenue Monitoring Dashboard',
        'AI Churn & Account Risk Monitoring',
        'MRR, Funnel & Hexagonal Health Charts',
        'Dark-Mode Workspace & ⌘K Command UI'
      ]
    },
    accentColor: '#6366F1',
    swatches: ['#0B0D17', '#6366F1', '#2DD4BF'],
    cover: '/dahsbord/1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/dahsbord/1.png',
        label: {
          id: '01 — Dashboard Overview, KPI Revenue, Funnel & Accounts at Risk',
          en: '01 — Live Overview Dashboard, Revenue KPIs, Funnel & Risk Table'
        }
      },
      {
        type: 'image',
        src: '/dahsbord/2.png',
        label: {
          id: '02 — Hero Revenue Intelligence & Simulator Stack Interaktif',
          en: '02 — Command Your Revenue Intelligence Hero & Stack Simulator'
        }
      },
      {
        type: 'image',
        src: '/dahsbord/3.png',
        label: {
          id: '03 — Metrik ARR Global & Pemilih 15 Modul Enterprise',
          en: '03 — Global ARR Metrics & 15-Module Enterprise Selector'
        }
      },
      {
        type: 'image',
        src: '/dahsbord/4.png',
        label: {
          id: '04 — Pratinjau Modul Revenue Pulse & Grafik Pertumbuhan MRR',
          en: '04 — Revenue & KPI Pulse Interactive Module & MRR Chart'
        }
      },
      {
        type: 'image',
        src: '/dahsbord/5.png',
        label: {
          id: '05 — Integrasi Data Dua Arah, Telemetry SDK & AI Risk Briefs',
          en: '05 — Bi-Directional Data Plane, Telemetry SDK & AI Slack Alerts'
        }
      },
      {
        type: 'image',
        src: '/dahsbord/6.png',
        label: {
          id: '06 — Struktur Paket Harga ARR (Pro, Business & Enterprise)',
          en: '06 — Predictable ARR Pricing Plans (Pro, Business & Enterprise)'
        }
      },
      {
        type: 'image',
        src: '/dahsbord/7.png',
        label: {
          id: '07 — Testimoni Tim RevOps & Akordeon FAQ Arsitektur',
          en: '07 — Customer Outcomes & Architecture Onboarding FAQ'
        }
      }
    ]
  },
  {
    id: 'containmorehate',
    index: '16',
    categoryId: 'shopify-commerce',
    category: { id: 'Shopify Custom E-Commerce', en: 'Shopify Custom E-Commerce' },
    title: 'CONTAINMOREHATE',
    shortDesc: {
      id: 'Storefront streetwear monokrom bergaya raw editorial dengan grid katalog grafis, detail ukuran cepat, lookbook drag/scroll, dan checkout bertahap.',
      en: 'Raw editorial monochrome streetwear storefront with graphic catalog grid, quick-add cards, drag-scroll lookbook, and multi-step Shopify checkout.'
    },
    about: {
      id: 'Toko online streetwear independen untuk CONTAINMOREHATE (New Collection 2026). Mengusung arah visual brutalist bersih berlatar terang dengan hero split-portrait, etalase T-shirt & hoodie dengan tombol + Add to Cart cepat, halaman detail varian S–XL, alur checkout 3-langkah (Information, Payment, Confirmation), serta lookbook drag/scroll berlatar tipografi raksasa.',
      en: 'An independent streetwear online storefront crafted for CONTAINMOREHATE (New Collection 2026). Pairs a stark light editorial aesthetic with a split-portrait hero, quick-add product grid across T-Shirts & Hoodies, S–XL variant product pages, a 3-step Shopify-style checkout flow, and a kinetic drag/scroll lookbook.'
    },
    client: 'CONTAINMOREHATE',
    role: { id: 'Shopify & Streetwear Storefront Developer', en: 'Shopify & Streetwear Storefront Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Storefront Streetwear Editorial Kustom',
        'Katalog Grafis & Aksi Add-to-Cart Cepat',
        'Alur Checkout 3-Tahap Ala Shopify',
        'Lookbook Drag & Scroll Tipografi Besar'
      ],
      en: [
        'Custom Editorial Streetwear Storefront',
        'Graphic Catalog Grid & Quick Add-to-Cart',
        '3-Step Shopify-Style Checkout Flow',
        'Kinetic Drag/Scroll Editorial Lookbook'
      ]
    },
    accentColor: '#141413',
    swatches: ['#141413', '#F5F5F4', '#9CA3AF'],
    cover: '/containmorehate/1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/containmorehate/1.png',
        label: {
          id: '01 — Hero Split-Portrait CONTAIN MORE HATE (Collection 2026)',
          en: '01 — CONTAIN MORE HATE Split-Portrait Hero (Collection 2026)'
        }
      },
      {
        type: 'image',
        src: '/containmorehate/2.png',
        label: {
          id: '02 — Katalog Koleksi & Tombol + Add to Cart',
          en: '02 — Streetwear Collection Grid & Quick + Add to Cart'
        }
      },
      {
        type: 'image',
        src: '/containmorehate/3.png',
        label: {
          id: '03 — Halaman Detail Produk & Pemilih Ukuran S–XL',
          en: '03 — Product Detail View & S–XL Size Selector'
        }
      },
      {
        type: 'image',
        src: '/containmorehate/5.png',
        label: {
          id: '04 — Alur Checkout 3-Tahap & Ringkasan Pesanan',
          en: '04 — 3-Step Checkout Flow & Order Summary'
        }
      },
      {
        type: 'image',
        src: '/containmorehate/6.png',
        label: {
          id: '05 — Lookbook Interaktif Drag/Scroll Tipografi Raksasa',
          en: '05 — Kinetic Drag/Scroll Monumental Type Lookbook'
        }
      }
    ]
  },
  {
    id: 'devora-archive',
    index: '17',
    categoryId: 'shopify-commerce',
    category: { id: 'Shopify Custom E-Commerce', en: 'Shopify Custom E-Commerce' },
    title: 'DÉVORA.ARCHIVE',
    shortDesc: {
      id: 'Storefront brutalist monokrom kustom bergaya Shopify dengan katalog filter arsip, laci tas belanja, checkout multi-metode, dan Cult.Journal.',
      en: 'Custom monochrome brutalist Shopify-style storefront featuring archive filters, slide-over shopping bag, multi-method checkout, and Cult.Journal.'
    },
    about: {
      id: 'Platform e-commerce luxury technical outerwear & tailored monochrome untuk DÉVORA Studio (Drop 08). Mengusung grid brutalist Swiss kontras tinggi dengan etalase koleksi 8-item, halaman departemen butik, filter katalog multi-atribut, laci shopping bag live subtotal, simulasi checkout (Kartu, Virtual Account, QRIS & kode promo DEVORA10), lookbook Monolith Series.08, serta publikasi Cult.Journal.',
      en: 'Luxury technical outerwear & monochrome tailoring storefront built for DÉVORA Studio (Drop 08). Features a high-contrast Swiss brutalist grid, 8-piece archive drop showcase, flagship departments, multi-attribute catalog filtering, live slide-over shopping bag drawer, Shopify-style checkout (Card, VA, QRIS & promo DEVORA10), Monolith Series.08 lookbook, and Cult.Journal.'
    },
    client: 'DÉVORA Studio',
    role: { id: 'Custom Shopify & E-Commerce Developer', en: 'Custom Shopify & E-Commerce Developer' },
    launch: 'Dec 2026',
    craft: {
      id: [
        'Storefront Monokrom Brutalist Kustom',
        'Laci Shopping Bag & Checkout Ala Shopify',
        'Katalog Departemen & Filter Multi-Atribut',
        'Lookbook Series.08 & Publikasi Cult.Journal'
      ],
      en: [
        'Custom Brutalist Monochrome Storefront',
        'Shopify-Style Bag Drawer & Checkout Flow',
        'Flagship Departments & Multi-Filter Catalog',
        'Monolith Series.08 Lookbook & Cult.Journal'
      ]
    },
    accentColor: '#141413',
    swatches: ['#141413', '#F5F5F4', '#737373'],
    cover: '/e-commers2/1.png',
    liveUrl: null,
    frames: [
      {
        type: 'image',
        src: '/e-commers2/1.png',
        label: {
          id: '01 — Hero Storefront DÉVORA.ARCHIVE & Koleksi Drop 08',
          en: '01 — DÉVORA.ARCHIVE Storefront Hero & Drop 08 Lineup'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/2.png',
        label: {
          id: '02 — Beranda Lengkap, Kampanye Armor & Selected Reading',
          en: '02 — Full Storefront Home, Armor Campaign & Selected Reading'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/3.png',
        label: {
          id: '03 — Detail Produk Apex Shroud Jacket & Siluet Pelengkap',
          en: '03 — Apex Shroud Jacket Detail & Complementary Silhouettes'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/4.png',
        label: {
          id: '04 — Laci Shopping Bag Slide-Over & Subtotal Real-Time',
          en: '04 — Slide-Over Shopping Bag Drawer & Live Subtotal'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/5.png',
        label: {
          id: '05 — Simulasi Checkout Lengkap (Kartu, VA, QRIS & Promo)',
          en: '05 — Shopify-Style Checkout Simulation (Card, VA, QRIS & Promo)'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/6.png',
        label: {
          id: '06 — Halaman Flagship Store & Indeks 4 Departemen',
          en: '06 — Flagship Store & 4-Department Index'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/7.png',
        label: {
          id: '07 — Katalog Lengkap Products & Filter Multi-Kriteria',
          en: '07 — Complete Products Catalogue & Multi-Criteria Filters'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/8.png',
        label: {
          id: '08 — Lookbook Koleksi Monolith Series.08',
          en: '08 — Monolith Series.08 Collection Lookbook'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/9.png',
        label: {
          id: '09 — Publikasi Editorial Cult.Journal',
          en: '09 — Cult.Journal Editorial Dispatches'
        }
      },
      {
        type: 'image',
        src: '/e-commers2/10.png',
        label: {
          id: '10 — Manifesto Studio & Informasi Butik Jakarta',
          en: '10 — Vision Manifesto & Jakarta Flagship Studio'
        }
      }
    ]
  }
];
