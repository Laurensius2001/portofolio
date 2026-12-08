import { useState, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy
} from 'lucide-react';
import {
  DEVELOPER_INFO,
  POSTER_INDEX_ROWS,
  PROJECT_CATEGORIES,
  TECH_STACK,
  SERVICES_INDEX,
  type ProjectCategory
} from './data/portfolioData';
import CategoryPage from './components/CategoryPage';
import IndexOverlay from './components/IndexOverlay';
import ContactModal from './components/ContactModal';

function getCategorySlugFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/category\/([a-z0-9-]+)$/i);
  if (!match) return null;
  const slug = match[1].toLowerCase();
  if (
    slug === 'e-commerce-platform' ||
    slug === 'custom-web-application' ||
    slug === 'customer-information-system'
  ) {
    return 'custom-cms-application';
  }
  return slug;
}

export default function App() {
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(
    getCategorySlugFromHash
  );
  const [hoveredProject, setHoveredProject] = useState<ProjectCategory>(
    PROJECT_CATEGORIES[0]
  );
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });
  const [isHoveringIndex, setIsHoveringIndex] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastText, setToastText] = useState('');

  // Sync route with browser Back / Forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const slug = getCategorySlugFromHash();
      setActiveCategorySlug(slug);
      setIsHoveringIndex(false);
      if (slug) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeCategory = activeCategorySlug
    ? PROJECT_CATEGORIES.find((cat) => cat.slug === activeCategorySlug) || null
    : null;

  // Scroll Reveal Observer (re-runs when returning to Home view)
  useEffect(() => {
    if (activeCategory) return;

    const targets = document.querySelectorAll('[data-poster-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory]);

  // Escape key handler
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigateToCategory = useCallback((slug: string) => {
    setMobileMenuOpen(false);
    setIsHoveringIndex(false);
    window.location.hash = `#/category/${slug}`;
    setActiveCategorySlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHome = useCallback((sectionId?: string) => {
    setMobileMenuOpen(false);
    setIsHoveringIndex(false);
    if (window.location.hash.startsWith('#/category/')) {
      window.location.hash = '#/';
    }
    setActiveCategorySlug(null);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const scrollTo = (id: string) => {
    if (activeCategory) {
      navigateHome(id);
      return;
    }
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const notify = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(''), 3600);
  };

  const copyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(DEVELOPER_INFO.email).catch(() => {});
    } else {
      const el = document.createElement('input');
      el.value = DEVELOPER_INFO.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    notify(`Copied: ${DEVELOPER_INFO.email}`);
  };

  return (
    <div className="min-h-screen bg-[#101010] text-[#F1EFE8] selection:bg-[#FF4B0B] selection:text-[#101010] relative overflow-x-hidden">
      {/* Full-Viewport Tactile Noise Layer */}
      <div className="fixed inset-0 pointer-events-none noise-overlay z-30 opacity-65" />

      {activeCategory ? (
        /* Dedicated Category Projects Page */
        <CategoryPage
          category={activeCategory}
          onBackHome={() => navigateHome('work')}
          onSelectCategory={navigateToCategory}
          onOpenIndex={() => setMobileMenuOpen(true)}
          onOpenContact={() => setContactModalOpen(true)}
        />
      ) : (
        /* Main Swiss Brutalist Portfolio Page */
        <>
          {/* =====================================================================
              1. HERO SECTION — OVERLAPPING DOUBLE-POSTER COMPOSITION
          ====================================================================== */}
          <section className="brutalist-grain-bg relative pt-6 pb-20 sm:pt-10 sm:pb-28 lg:pt-12 lg:pb-36 px-4 sm:px-8 lg:px-14 border-b border-white/10">
            <div className="max-w-[1440px] mx-auto relative">
              {/* POSTER SHEET 01 (TOP-LEFT FOCAL BRIGHT ORANGE PANEL #FF4B0B) */}
              <div className="relative z-20 w-full lg:w-[68%] bg-[#FF4B0B] text-[#101010] poster-shadow p-6 sm:p-9 lg:p-11">
                {/* Minimalist Poster Header inside Top Orange Sheet */}
                <header className="flex items-center justify-between pb-12 sm:pb-20 lg:pb-24">
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="font-poster font-bold text-sm sm:text-base tracking-tight text-[#101010] hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    {DEVELOPER_INFO.name}
                  </button>

                  {/* Minimalist Studio Index Trigger */}
                  <button
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Open Navigation Index"
                    className="group inline-flex items-center gap-3 px-3 py-1.5 border border-[#101010] hover:bg-[#101010] text-[#101010] hover:text-[#FF4B0B] transition-colors cursor-pointer"
                  >
                    <span className="font-code font-bold text-[11px] tracking-[0.2em] uppercase">
                      INDEX
                    </span>
                    <span className="flex flex-col justify-center items-end gap-[4px] w-5">
                      <span className="block h-[1.5px] w-full bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                      <span className="block h-[1.5px] w-3.5 bg-current transition-all duration-300 group-hover:w-full" />
                    </span>
                  </button>
                </header>

                {/* Stacked Tight Brutalist Typography with Horizontal Hairlines & Tilted Portrait */}
                <div className="relative">
                  {/* Tilted Editorial Portrait Sticker Overlapping Typography */}
                  <div
                    onClick={() => scrollTo('about')}
                    title="About Lorens Adonara"
                    className="hidden sm:block absolute right-[12%] md:right-[15%] -top-10 md:-top-14 z-20 w-32 h-36 md:w-44 md:h-48 bg-[#101010] p-1.5 shadow-2xl transform rotate-[7deg] hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer"
                  >
                    <img
                      src={DEVELOPER_INFO.heroPortraitImage}
                      alt={DEVELOPER_INFO.name}
                      className="w-full h-full object-cover object-[50%_55%] grayscale contrast-125"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-[#FF4B0B] text-[#101010] font-code font-bold text-[8px] px-1.5 py-0.5 uppercase">
                      DEV // ID
                    </span>
                  </div>

                  {/* Line 1 + Rightward Graphic Arrow */}
                  <div className="border-b-[1.5px] border-[#101010] pb-1.5 sm:pb-2 flex items-center justify-between gap-4">
                    <h1 className="font-poster font-bold text-4xl sm:text-6xl md:text-7xl xl:text-[5.1rem] leading-[0.9] tracking-[-0.04em] uppercase text-[#101010]">
                      WEB DEVELOPER
                    </h1>
                    <button
                      onClick={() => scrollTo('work')}
                      aria-label="Explore Selected Work"
                      className="group shrink-0 p-1 text-[#101010] cursor-pointer"
                    >
                      <ArrowRight className="w-9 h-9 sm:w-14 sm:h-14 stroke-[2.2] graphic-arrow-right" />
                    </button>
                  </div>

                  {/* Line 2 */}
                  <div className="border-b-[1.5px] border-[#101010] py-1.5 sm:py-2">
                    <span className="block font-poster font-bold text-4xl sm:text-6xl md:text-7xl xl:text-[5.1rem] leading-[0.9] tracking-[-0.04em] uppercase text-[#101010]">
                      DIGITAL EXPERIENCE
                    </span>
                  </div>

                  {/* Line 3 */}
                  <div className="border-b-[1.5px] border-[#101010] py-1.5 sm:py-2">
                    <span className="block font-poster font-bold text-4xl sm:text-6xl md:text-7xl xl:text-[5.1rem] leading-[0.9] tracking-[-0.04em] uppercase text-[#101010]">
                      & WEB SOLUTIONS
                    </span>
                  </div>

                  {/* Line 4: Availability & Location Index */}
                  <div className="border-b-[1.5px] border-[#101010] py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-poster font-bold text-xl sm:text-3xl md:text-4xl leading-none tracking-[-0.03em] uppercase text-[#101010]">
                      FREELANCE / STUDIO
                    </span>
                    <span className="font-code font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#101010]">
                      [BASED IN INDONESIA]
                    </span>
                  </div>
                </div>

                {/* Bottom Row inside Top Poster: Concise Bio + Primary Brutalist CTA */}
                <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <p className="font-medium text-xs sm:text-sm text-[#101010]/90 max-w-md leading-relaxed">
                    Building functional, scalable websites and custom web applications with Swiss structural precision and clean code.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      onClick={() => scrollTo('work')}
                      className="px-5 py-3 bg-[#101010] text-[#F1EFE8] hover:bg-[#FFFFFF] hover:text-[#101010] font-poster font-bold text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer inline-flex items-center gap-2"
                    >
                      <span>VIEW INDEX</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setContactModalOpen(true)}
                      className="px-5 py-3 border-[1.5px] border-[#101010] text-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] font-poster font-bold text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer"
                    >
                      HIRE ME
                    </button>
                  </div>
                </div>
              </div>

              {/* POSTER SHEET 02 (OVERLAPPING BOTTOM-RIGHT ORANGE PANEL #FF4B0B) */}
              <div className="relative z-10 w-full lg:w-[64%] lg:ml-auto -mt-4 sm:-mt-8 lg:-mt-28 bg-[#FF4B0B] text-[#101010] poster-shadow p-6 sm:p-9 lg:pt-32 lg:px-10 lg:pb-9 border-t-2 lg:border-t-0 border-[#101010]">
                {/* Numbered / Dated Poster Index Table with Vertical Downward Arrow */}
                <div className="relative border-t-[1.5px] border-[#101010]">
                  {POSTER_INDEX_ROWS.map((row, idx) => (
                    <div
                      key={idx}
                      className="border-b-[1.5px] border-[#101010] py-2 sm:py-2.5 flex items-center justify-between gap-4 font-poster font-bold text-sm sm:text-lg md:text-xl tracking-[-0.02em] uppercase"
                    >
                      <span className="truncate">{row.label}</span>
                      <span className="font-code text-xs sm:text-base shrink-0">
                        {row.code}
                      </span>
                    </div>
                  ))}

                  {/* Prominent Vertical Black Arrow Overlapping Rows */}
                  <button
                    onClick={() => scrollTo('work')}
                    aria-label="Scroll to Projects"
                    className="hidden sm:flex absolute right-[16%] top-1/2 -translate-y-1/2 w-14 h-20 items-center justify-center text-[#101010] hover:translate-y-[-40%] transition-transform cursor-pointer"
                  >
                    <ArrowDown className="w-12 h-14 stroke-[2.3]" />
                  </button>
                </div>

                {/* Bottom Poster Footer: Stacked Social Links Left + Massive ©Year Right */}
                <div className="pt-8 sm:pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
                  <div className="flex flex-col space-y-1 font-poster font-bold text-xs sm:text-sm text-[#101010]">
                    <a
                      href={DEVELOPER_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 w-fit"
                    >
                      GitHub
                    </a>
                    <a
                      href={DEVELOPER_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 w-fit"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={DEVELOPER_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 w-fit"
                    >
                      WhatsApp
                    </a>
                    <button
                      onClick={copyEmail}
                      className="text-left hover:underline underline-offset-4 w-fit cursor-pointer"
                    >
                      Email
                    </button>
                  </div>

                  {/* Oversized ©Year Poster Stamp */}
                  <div className="font-poster font-bold text-6xl sm:text-7xl md:text-8xl xl:text-[6.2rem] leading-[0.82] tracking-[-0.05em] text-[#101010] select-none">
                    ©{new Date().getFullYear()}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              2. PROJECT INDEX — OPENS DEDICATED CATEGORY PAGE ON CLICK
          ====================================================================== */}
          <section
            id="work"
            onMouseMove={(e) => setPointerPos({ x: e.clientX, y: e.clientY })}
            className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-14 border-b border-white/15"
          >
            <div className="max-w-[1440px] mx-auto">
              {/* Editorial Index Header */}
              <div
                data-poster-reveal
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/20"
              >
                <div>
                  <span className="font-code text-xs tracking-[0.25em] uppercase text-[#FF4B0B] block mb-3">
                    [INDEX 01 — SELECTED ARCHIVE]
                  </span>
                  <h2 className="font-poster font-bold text-5xl sm:text-7xl lg:text-8xl tracking-[-0.04em] uppercase leading-[0.9] text-[#F1EFE8]">
                    PROJECT <span className="text-[#FF4B0B]">INDEX.</span>
                  </h2>
                </div>

                <div className="flex items-center gap-4 text-xs font-code text-[#777777] uppercase">
                  <span>HOVER ROW TO PREVIEW</span>
                  <span className="text-[#FF4B0B]">/</span>
                  <span>CLICK TO OPEN CATEGORY PAGE</span>
                </div>
              </div>

              {/* Floating Cursor-Following Tilted Screenshot Preview (Desktop) */}
              {isHoveringIndex && hoveredProject && (
                <div
                  className="hidden lg:block fixed z-40 pointer-events-none transition-opacity duration-200"
                  style={{
                    left: `${Math.min(pointerPos.x + 28, window.innerWidth - 380)}px`,
                    top: `${Math.max(20, Math.min(pointerPos.y - 140, window.innerHeight - 280))}px`
                  }}
                >
                  <div className="w-80 bg-[#FF4B0B] p-2 shadow-2xl transform -rotate-3 border border-[#101010]">
                    <div className="aspect-[16/10] overflow-hidden bg-[#101010] relative">
                      {hoveredProject.previewVideo ? (
                        <video
                          key={hoveredProject.previewVideo}
                          src={hoveredProject.previewVideo}
                          poster={hoveredProject.image}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={hoveredProject.image}
                          alt={hoveredProject.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="pt-2 px-1 flex items-center justify-between text-[#101010] font-code font-bold text-[10px] uppercase">
                      <span>
                        {hoveredProject.previewVideo
                          ? `REC. ${hoveredProject.number} // AUTO-LOOP`
                          : `FIG. ${hoveredProject.number} (${hoveredProject.projects.length} WORKS)`}
                      </span>
                      <span>{hoveredProject.tech.slice(0, 3).join(' • ')}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Brutalist Interactive Index Rows (Each opens its dedicated Category Page) */}
              <div
                onMouseEnter={() => setIsHoveringIndex(true)}
                onMouseLeave={() => setIsHoveringIndex(false)}
                className="divide-y divide-white/20 border-b border-white/20"
              >
                {PROJECT_CATEGORIES.map((project) => (
                  <a
                    key={project.id}
                    href={`#/category/${project.slug}`}
                    data-poster-reveal
                    onMouseEnter={() => setHoveredProject(project)}
                    onClick={(e) => {
                      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                        e.preventDefault();
                        navigateToCategory(project.slug);
                      }
                    }}
                    className="block group py-5 sm:py-8 lg:py-11 px-2 sm:px-5 hover:bg-[#FF4B0B] hover:text-[#101010] transition-colors duration-300 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3 lg:grid lg:grid-cols-12 lg:gap-6">
                      {/* Number + Title (+ Compact Mobile Meta Row) */}
                      <div className="min-w-0 flex-1 lg:col-span-7">
                        <div className="flex items-baseline gap-2.5 sm:gap-5 lg:gap-7">
                          <span className="shrink-0 font-code font-bold text-xs sm:text-base lg:text-xl text-[#FF4B0B] group-hover:text-[#101010] transition-colors">
                            {project.number} /
                          </span>
                          <h3 className="font-poster font-bold text-[15px] sm:text-3xl md:text-4xl lg:text-5xl tracking-[-0.03em] uppercase leading-tight lg:leading-none">
                            {project.title}
                          </h3>
                        </div>

                        {/* Mobile/Tablet Compact Tags Row */}
                        <div className="mt-1.5 flex lg:hidden flex-wrap items-center gap-1.5 pl-7 sm:pl-12">
                          <span className="font-code text-[9px] sm:text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-white/25 group-hover:border-[#101010] text-[#F1EFE8] group-hover:text-[#101010]">
                            {project.category} ({String(project.projects.length).padStart(2, '0')})
                          </span>
                          {project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="font-code text-[9px] sm:text-[10px] uppercase text-[#777777] group-hover:text-[#101010]/85"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Desktop Category & Tech Tags */}
                      <div className="hidden lg:flex lg:col-span-4 flex-wrap items-center gap-2 lg:justify-end">
                        <span className="font-code text-[11px] uppercase tracking-wider px-2.5 py-1 border border-white/25 group-hover:border-[#101010] text-[#F1EFE8] group-hover:text-[#101010]">
                          {project.category} ({String(project.projects.length).padStart(2, '0')})
                        </span>
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="font-code text-[11px] uppercase text-[#777777] group-hover:text-[#101010]/85"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>

                      {/* Interactive Arrow */}
                      <div className="shrink-0 lg:col-span-1 flex justify-end">
                        <span className="w-9 h-9 sm:w-11 sm:h-11 border border-white/25 group-hover:border-[#101010] group-hover:bg-[#101010] text-[#F1EFE8] group-hover:text-[#FF4B0B] flex items-center justify-center transition-all duration-300">
                          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 graphic-arrow-right" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* =====================================================================
              3. ABOUT & EXPERTISE — EXPERIMENTAL POSTER COMPOSITION
          ====================================================================== */}
          <section
            id="about"
            className="brutalist-grain-bg py-24 sm:py-32 px-4 sm:px-8 lg:px-14 border-b border-white/15"
          >
            <div className="max-w-[1440px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
                {/* Left Cream Editorial Poster Sheet (#F1EFE8) */}
                <div
                  data-poster-reveal
                  className="lg:col-span-6 bg-[#F1EFE8] text-[#101010] p-7 sm:p-11 poster-shadow space-y-8"
                >
                  <div className="flex items-center justify-between border-b-[1.5px] border-[#101010] pb-3 font-code text-xs font-bold uppercase">
                    <span>[02 // DEVELOPER DOSSIER]</span>
                    <span className="text-[#FF4B0B]">ID: LORENS</span>
                  </div>

                  <h2 className="font-poster font-bold text-4xl sm:text-6xl leading-[0.92] tracking-[-0.04em] uppercase">
                    ENGINEERING WITH <span className="text-[#FF4B0B]">GRAPHIC</span> CLARITY.
                  </h2>

                  <p className="text-sm sm:text-base text-[#101010]/85 font-medium leading-relaxed">
                    {DEVELOPER_INFO.bio}
                  </p>

                  {/* Editorial Portrait + Spec Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-4 border-t-[1.5px] border-[#101010] items-center">
                    <div className="sm:col-span-5 aspect-square bg-[#101010] overflow-hidden border border-[#101010]">
                      <img
                        src={DEVELOPER_INFO.portraitImage}
                        alt={DEVELOPER_INFO.name}
                        className="w-full h-full object-cover grayscale contrast-125"
                      />
                    </div>
                    <div className="sm:col-span-7 divide-y divide-[#101010]/20 border-t border-b border-[#101010]/20 font-code text-xs">
                      <div className="py-2.5 flex justify-between">
                        <span className="text-[#777777]">DISCIPLINE</span>
                        <span className="font-bold">WEB DEVELOPMENT</span>
                      </div>
                      <div className="py-2.5 flex justify-between">
                        <span className="text-[#777777]">APPROACH</span>
                        <span className="font-bold">DESIGN × CODE</span>
                      </div>
                      <div className="py-2.5 flex justify-between">
                        <span className="text-[#777777]">MODE</span>
                        <span className="font-bold">FREELANCE / REMOTE</span>
                      </div>
                      <div className="py-2.5 flex justify-between">
                        <span className="text-[#777777]">BASE</span>
                        <span className="font-bold">INDONESIA</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Asymmetric Orange & Black Technology Matrix */}
                <div data-poster-reveal className="lg:col-span-6 lg:mt-16 space-y-8">
                  <div className="bg-[#FF4B0B] text-[#101010] p-7 sm:p-11 poster-shadow">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#101010] pb-3 mb-6 font-code text-xs font-bold uppercase">
                      <span>[TECHNICAL ARSENAL]</span>
                      <span>10 CORE TECHNOLOGIES</span>
                    </div>

                    <h3 className="font-poster font-bold text-3xl sm:text-5xl tracking-[-0.03em] uppercase leading-[0.95] mb-8">
                      STACK & CAPABILITIES.
                    </h3>

                    {/* Tight Horizontal Divided Stack Index */}
                    <div className="border-t-[1.5px] border-[#101010]">
                      {TECH_STACK.map((tech, idx) => (
                        <div
                          key={tech.name}
                          className="border-b-[1.5px] border-[#101010] py-2.5 px-2 flex items-center justify-between hover:bg-[#101010] hover:text-[#FF4B0B] transition-colors group"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-code text-xs font-bold opacity-70">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-poster font-bold text-xl sm:text-2xl uppercase tracking-tight">
                              {tech.name}
                            </span>
                          </div>
                          <span className="font-code text-[10px] tracking-[0.2em] uppercase opacity-75 group-hover:opacity-100">
                            {tech.group}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              4. SERVICES — NUMBERED TYPOGRAPHY & HORIZONTAL DIVIDERS (01 — 05)
          ====================================================================== */}
          <section
            id="services"
            className="py-24 sm:py-32 px-4 sm:px-8 lg:px-14 border-b border-white/15 bg-[#101010]"
          >
            <div className="max-w-[1440px] mx-auto">
              <div
                data-poster-reveal
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/20"
              >
                <div>
                  <span className="font-code text-xs tracking-[0.25em] uppercase text-[#FF4B0B] block mb-3">
                    [03 // CAPABILITIES & DELIVERABLES]
                  </span>
                  <h2 className="font-poster font-bold text-5xl sm:text-7xl tracking-[-0.04em] uppercase leading-[0.92]">
                    SERVICES <span className="text-[#FF4B0B]">INDEX.</span>
                  </h2>
                </div>

                <button
                  onClick={() => setContactModalOpen(true)}
                  className="self-start lg:self-auto px-6 py-3.5 bg-[#FF4B0B] text-[#101010] hover:bg-[#F1EFE8] font-poster font-bold text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>REQUEST QUOTE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Numbered Services List (01 — 05) */}
              <div className="divide-y divide-white/20 border-b border-white/20">
                {SERVICES_INDEX.map((service) => (
                  <div
                    key={service.number}
                    data-poster-reveal
                    onClick={() => setContactModalOpen(true)}
                    className="group py-8 sm:py-10 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <div className="lg:col-span-6 flex items-baseline gap-4 sm:gap-6">
                      <span className="font-poster font-bold text-2xl sm:text-3xl text-[#FF4B0B]">
                        {service.number} —
                      </span>
                      <h3 className="font-poster font-bold text-2xl sm:text-4xl tracking-[-0.02em] uppercase text-[#F1EFE8] group-hover:text-[#FF4B0B] transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    <p className="lg:col-span-5 text-xs sm:text-sm text-[#777777] group-hover:text-[#F1EFE8]/85 leading-relaxed transition-colors">
                      {service.summary}
                    </p>

                    <div className="lg:col-span-1 flex lg:justify-end">
                      <ArrowRight className="w-6 h-6 text-[#FF4B0B] graphic-arrow-right" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =====================================================================
              5. CONTACT & POSTER FOOTER — BOLD ORANGE MONOLITHIC BLOCK
          ====================================================================== */}
          <section
            id="contact"
            className="brutalist-grain-bg py-20 sm:py-28 px-4 sm:px-8 lg:px-14"
          >
            <div className="max-w-[1440px] mx-auto">
              <div
                data-poster-reveal
                className="bg-[#FF4B0B] text-[#101010] poster-shadow p-7 sm:p-12 lg:p-16"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[#101010] pb-4 font-code text-xs font-bold uppercase">
                  <span>[04 // INITIATE COLLABORATION]</span>
                  <span>STATUS: OPEN FOR NEW PROJECTS</span>
                </div>

                <div className="py-10 sm:py-14 border-b-[1.5px] border-[#101010] flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                  <h2 className="font-poster font-bold text-5xl sm:text-7xl xl:text-[5.8rem] leading-[0.88] tracking-[-0.04em] uppercase max-w-4xl">
                    LET'S BUILD SOMETHING BOLD TOGETHER.
                  </h2>

                  <button
                    onClick={() => setContactModalOpen(true)}
                    className="shrink-0 px-8 py-5 bg-[#101010] text-[#F1EFE8] hover:bg-[#FFFFFF] hover:text-[#101010] font-poster font-bold text-sm tracking-[0.16em] uppercase transition-colors cursor-pointer inline-flex items-center gap-3"
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Direct Channels & Giant Copyright Stamp */}
                <div className="pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 font-poster font-bold text-sm">
                    <button
                      onClick={copyEmail}
                      className="p-4 border-[1.5px] border-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] transition-colors flex items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <span className="block font-code text-[10px] opacity-70 uppercase">
                          EMAIL (CLICK TO COPY)
                        </span>
                        <span className="truncate block">{DEVELOPER_INFO.email}</span>
                      </div>
                      <Copy className="w-4 h-4 shrink-0" />
                    </button>

                    <a
                      href={DEVELOPER_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 border-[1.5px] border-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] transition-colors flex items-center justify-between"
                    >
                      <div>
                        <span className="block font-code text-[10px] opacity-70 uppercase">
                          WHATSAPP DIRECT
                        </span>
                        <span>{DEVELOPER_INFO.whatsapp}</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>

                  <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-end justify-between gap-4">
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="px-4 py-2 border-[1.5px] border-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] font-code font-bold text-xs uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>BACK TO TOP</span>
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>

                    <span className="font-poster font-bold text-4xl sm:text-5xl tracking-tighter">
                      ©{new Date().getFullYear()} {DEVELOPER_INFO.name.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Full-Screen Brutalist Swiss Index Overlay */}
      <IndexOverlay
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigateSection={scrollTo}
        onCopyEmail={copyEmail}
      />

      {/* Start a Project Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        onSubmitted={notify}
      />

      {/* Toast Notification */}
      {toastText && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#FF4B0B] text-[#101010] border-2 border-[#101010] px-5 py-3.5 font-code font-bold text-xs uppercase shadow-2xl flex items-center gap-2.5">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastText}</span>
        </div>
      )}
    </div>
  );
}
