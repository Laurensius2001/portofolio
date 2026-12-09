import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Check,
  Maximize2,
  Play,
  Square,
  X
} from 'lucide-react';
import {
  DEVELOPER_INFO,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectDetail
} from '../data/portfolioData';

interface CategoryPageProps {
  category: ProjectCategory;
  onBackHome: () => void;
  onSelectCategory: (slug: string) => void;
  onOpenIndex: () => void;
  onOpenContact: () => void;
  isAutoDemo?: boolean;
  onToggleAutoDemo?: () => void;
}

function ProjectGalleryCard({
  project,
  onOpenContact
}: {
  project: ProjectDetail;
  onOpenContact: () => void;
}) {
  const [activeImg, setActiveImg] = useState(0);
  const [scrollMode, setScrollMode] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const mediaItems = [
    ...(project.video
      ? [{ type: 'video' as const, src: project.video, poster: project.images[0] }]
      : []),
    ...project.images.map((img) => ({ type: 'image' as const, src: img, poster: img }))
  ];
  const currentMedia = mediaItems[activeImg] || mediaItems[0];
  const isVideo = currentMedia?.type === 'video';
  const isTallScreenshot =
    !isVideo &&
    (currentMedia.src.includes('chata-landing') ||
      currentMedia.src.includes('canalize-1'));

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <>
      <article
        data-demo-project={project.id}
        className="bg-[#F1EFE8] text-[#101010] border-2 border-[#101010] poster-shadow"
      >
        {/* Top Project Dossier Strip */}
        <div className="bg-[#101010] text-[#F1EFE8] px-6 sm:px-9 py-4 flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[#101010]">
          <div className="flex items-center gap-4 font-code text-xs font-bold uppercase tracking-wider">
            <span className="text-[#FF4B0B]">PROJECT {project.code}</span>
            <span className="text-white/30">//</span>
            <span>{project.subtitle}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-code text-xs text-[#777777] uppercase">
              YEAR: {project.year}
            </span>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-[#FF4B0B] text-[#101010] hover:bg-[#F1EFE8] font-poster font-bold text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
              >
                <span>VISIT LIVE SITE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          {/* Project Title & Summary */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b-[1.5px] border-[#101010]">
            <div className="space-y-3 max-w-4xl">
              <h2 className="font-poster font-bold text-3xl sm:text-5xl tracking-[-0.03em] uppercase leading-[0.95]">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#101010]/85 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          {/* Interactive Media Viewer */}
          <div className="space-y-3">
            {/* Mobile Top Control Bar (Keeps Prev/Next & Status Above Media so Nothing Obstructs View) */}
            <div className="flex md:hidden items-center justify-between gap-2 bg-[#101010] text-[#F1EFE8] px-3 py-2 border-[1.5px] border-[#101010]">
              <span className="font-code text-[10px] font-bold uppercase tracking-wider text-[#FF4B0B]">
                {isVideo
                  ? 'VIDEO DEMO // AUTO-LOOP'
                  : `FIG. ${String(activeImg + 1).padStart(2, '0')} / ${String(mediaItems.length).padStart(2, '0')}`}
              </span>

              <div className="flex items-center gap-1.5">
                {!isVideo && isTallScreenshot && (
                  <button
                    type="button"
                    onClick={() => setScrollMode((prev) => !prev)}
                    className="px-2 py-1 border border-[#FF4B0B] text-[#FF4B0B] font-code font-bold text-[9px] uppercase cursor-pointer"
                  >
                    {scrollMode ? 'FIT' : 'SCROLL'}
                  </button>
                )}
                {!isVideo && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Zoom screenshot"
                    className="w-8 h-8 border border-white/25 text-[#F1EFE8] hover:bg-[#FF4B0B] hover:text-[#101010] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                )}
                {mediaItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImg((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1));
                        setScrollMode(false);
                      }}
                      aria-label="Previous media"
                      className="w-8 h-8 border border-white/25 text-[#F1EFE8] hover:bg-[#FF4B0B] hover:text-[#101010] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImg((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1));
                        setScrollMode(false);
                      }}
                      aria-label="Next media"
                      className="w-8 h-8 border border-white/25 text-[#F1EFE8] hover:bg-[#FF4B0B] hover:text-[#101010] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div
              className={`relative w-full bg-[#101010] border-[1.5px] border-[#101010] ${
                scrollMode ? 'h-[480px] overflow-y-auto' : 'aspect-[16/9] overflow-hidden flex items-center justify-center'
              }`}
            >
              {/* Desktop Top-Right Controls: Scroll Mode (for tall pages) & Zoom */}
              {!isVideo && (
                <div className="hidden md:flex absolute top-3 right-3 z-10 items-center gap-2">
                  {isTallScreenshot && (
                    <button
                      type="button"
                      onClick={() => setScrollMode((prev) => !prev)}
                      className="px-3 py-1.5 bg-[#101010]/90 border border-[#FF4B0B] text-[#FF4B0B] hover:bg-[#FF4B0B] hover:text-[#101010] font-code font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {scrollMode ? 'FIT VIEW' : 'FULL SCROLL VIEW'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Zoom screenshot"
                    className="p-2 bg-[#101010]/90 border border-white/25 text-[#F1EFE8] hover:border-[#FF4B0B] hover:bg-[#FF4B0B] hover:text-[#101010] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {isVideo ? (
                <video
                  key={currentMedia.src}
                  src={currentMedia.src}
                  poster={currentMedia.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  controls
                  className="w-full h-full object-contain bg-[#101010]"
                />
              ) : (
                <img
                  src={currentMedia.src}
                  alt={`${project.title} screenshot ${activeImg + 1}`}
                  onClick={() => !scrollMode && setLightboxOpen(true)}
                  className={
                    scrollMode
                      ? 'w-full max-w-3xl mx-auto h-auto block'
                      : 'w-full h-full object-contain cursor-zoom-in'
                  }
                />
              )}

              {/* Desktop Prev / Next Gallery Arrows */}
              {mediaItems.length > 1 && !scrollMode && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImg((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1))
                    }
                    aria-label="Previous media"
                    className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border border-white/25 text-[#F1EFE8] hover:bg-[#FF4B0B] hover:text-[#101010] hover:border-[#101010] items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImg((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1))
                    }
                    aria-label="Next media"
                    className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border border-white/25 text-[#F1EFE8] hover:bg-[#FF4B0B] hover:text-[#101010] hover:border-[#101010] items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Desktop Slide Counter */}
              <div
                className={`hidden md:block absolute left-3 px-2.5 py-1 bg-[#101010]/90 border border-white/20 font-code text-[10px] font-bold text-[#F1EFE8] uppercase pointer-events-none ${
                  isVideo ? 'top-3' : 'bottom-3'
                }`}
              >
                {isVideo
                  ? 'VIDEO DEMO // AUTO-LOOP'
                  : `FIG. ${String(activeImg + 1).padStart(2, '0')} / ${String(mediaItems.length).padStart(2, '0')}`}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {mediaItems.length > 1 && (
              <div className="flex flex-wrap gap-2.5">
                {mediaItems.map((media, idx) => (
                  <button
                    key={`${media.type}-${media.src}`}
                    type="button"
                    data-demo-thumb={`${project.id}-${idx}`}
                    onClick={() => {
                      setActiveImg(idx);
                      setScrollMode(false);
                    }}
                    className={`relative w-24 h-14 border-[1.5px] overflow-hidden transition-all cursor-pointer ${
                      activeImg === idx
                        ? 'border-[#FF4B0B] ring-2 ring-[#FF4B0B] opacity-100'
                        : 'border-[#101010]/30 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={media.poster}
                      alt={`${project.title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {media.type === 'video' && (
                      <span className="absolute inset-0 bg-[#101010]/45 flex items-center justify-center gap-1 font-code font-bold text-[9px] text-[#FF4B0B]">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>VIDEO</span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-[1.5px] border-b-[1.5px] border-[#101010] py-6">
            <div>
              <span className="font-code font-bold text-xs uppercase text-[#FF4B0B] block mb-2">
                01 // CHALLENGE
              </span>
              <p className="text-sm text-[#101010]/85 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <span className="font-code font-bold text-xs uppercase text-[#FF4B0B] block mb-2">
                02 // SOLUTION
              </span>
              <p className="text-sm text-[#101010]/85 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Highlights */}
          <div>
            <span className="font-code font-bold text-xs uppercase text-[#101010] block mb-3">
              03 // KEY ENGINEERING HIGHLIGHTS
            </span>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#101010]/90 bg-black/[0.04] border border-[#101010]/15 p-3"
                >
                  <Check className="w-4 h-4 text-[#FF4B0B] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack & Action Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-[#101010] text-[#F1EFE8] font-code text-xs uppercase"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border-[1.5px] border-[#101010] text-[#101010] hover:bg-[#101010] hover:text-[#F1EFE8] font-poster font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                >
                  <span>LIVE WEBSITE</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={onOpenContact}
                className="px-6 py-3 bg-[#FF4B0B] text-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] font-poster font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>DISCUSS SIMILAR PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Lightbox Zoom View */}
      {lightboxOpen && !isVideo && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#101010]/95 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom view"
            className="fixed top-5 right-5 z-50 p-2.5 bg-[#FF4B0B] text-[#101010] border border-[#101010] hover:bg-[#F1EFE8] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl max-h-[90vh] w-full flex flex-col items-center gap-4"
          >
            <img
              src={currentMedia.src}
              alt={project.title}
              className="max-h-[82vh] w-auto max-w-full object-contain border-2 border-[#FF4B0B]"
            />
            <span className="font-code text-xs text-[#F1EFE8] uppercase tracking-wider">
              {project.title} — FIG. {activeImg + 1}/{mediaItems.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}

export default function CategoryPage({
  category,
  onBackHome,
  onSelectCategory,
  onOpenIndex,
  onOpenContact,
  isAutoDemo = false,
  onToggleAutoDemo
}: CategoryPageProps) {
  return (
    <div className="min-h-screen brutalist-grain-bg text-[#F1EFE8] pb-20">
      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#101010]/95 backdrop-blur-xs border-b border-white/15 px-4 sm:px-8 lg:px-14 py-4">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            data-demo-back
            onClick={onBackHome}
            className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-white/25 hover:border-[#FF4B0B] hover:bg-[#FF4B0B] text-[#F1EFE8] hover:text-[#101010] font-code font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO INDEX</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="hidden sm:block font-poster font-bold text-sm tracking-tight text-[#F1EFE8] hover:text-[#FF4B0B] transition-colors cursor-pointer"
          >
            {DEVELOPER_INFO.name}
          </button>

          <div className="flex items-center gap-2">
            {onToggleAutoDemo && (
              <button
                type="button"
                onClick={onToggleAutoDemo}
                className={`inline-flex items-center gap-2 px-3 py-1.5 border font-code font-bold text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  isAutoDemo
                    ? 'border-[#FF4B0B] bg-[#FF4B0B] text-[#101010]'
                    : 'border-white/25 text-[#F1EFE8] hover:border-[#FF4B0B] hover:bg-[#FF4B0B] hover:text-[#101010]'
                }`}
              >
                {isAutoDemo ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>STOP</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span className="hidden sm:inline">AUTO SCROLL</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenIndex}
              aria-label="Open Navigation Index"
              className="group inline-flex items-center gap-3 px-3 py-1.5 border border-white/25 hover:border-[#FF4B0B] hover:bg-[#FF4B0B] text-[#F1EFE8] hover:text-[#101010] transition-colors cursor-pointer"
            >
              <span className="font-code font-bold text-[11px] tracking-[0.2em] uppercase">
                INDEX
              </span>
              <span className="flex flex-col justify-center items-end gap-[4px] w-5">
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-3.5 bg-current group-hover:w-full transition-all" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Orange Poster Category Hero Banner */}
      <section className="px-4 sm:px-8 lg:px-14 pt-8 sm:pt-12 pb-10">
        <div className="max-w-[1440px] mx-auto bg-[#FF4B0B] text-[#101010] poster-shadow p-6 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[#101010] pb-4 font-code text-xs font-bold uppercase">
            <span>
              [ARCHIVE {category.number} // {category.category}]
            </span>
            <span>
              {String(category.projects.length).padStart(2, '0')} PROJECT
              {category.projects.length > 1 ? 'S' : ''} RECORDED
            </span>
          </div>

          <div className="py-8 sm:py-10 border-b-[1.5px] border-[#101010] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="font-code text-xs font-bold uppercase tracking-widest block mb-2">
                CATEGORY {category.number} /
              </span>
              <h1 className="font-poster font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.04em] uppercase leading-[0.9]">
                {category.title}
              </h1>
            </div>

            <p className="text-sm sm:text-base font-medium text-[#101010]/90 max-w-xl leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Quick Category Switcher Pills */}
          <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((cat) => {
                const isActive = cat.slug === category.slug;
                return (
                  <a
                    key={cat.id}
                    href={`#/category/${cat.slug}`}
                    onClick={(e) => {
                      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                        e.preventDefault();
                        onSelectCategory(cat.slug);
                      }
                    }}
                    className={`px-3.5 py-2 border-[1.5px] border-[#101010] font-code font-bold text-xs uppercase transition-colors ${
                      isActive
                        ? 'bg-[#101010] text-[#FF4B0B]'
                        : 'bg-transparent text-[#101010] hover:bg-[#101010] hover:text-[#F1EFE8]'
                    }`}
                  >
                    {cat.number} / {cat.title}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects List inside Category */}
      <section className="px-4 sm:px-8 lg:px-14 space-y-10">
        <div className="max-w-[1440px] mx-auto space-y-12">
          {category.projects.map((proj) => (
            <ProjectGalleryCard
              key={proj.id}
              project={proj}
              onOpenContact={onOpenContact}
            />
          ))}
        </div>
      </section>

      {/* Bottom CTA Footer */}
      <section className="px-4 sm:px-8 lg:px-14 pt-14">
        <div className="max-w-[1440px] mx-auto bg-[#FF4B0B] text-[#101010] p-7 sm:p-10 poster-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-code text-xs font-bold uppercase block mb-1">
              [READY TO BUILD?]
            </span>
            <h3 className="font-poster font-bold text-2xl sm:text-4xl uppercase tracking-tight">
              NEED A {category.title} FOR YOUR BUSINESS?
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="px-5 py-3.5 border-[1.5px] border-[#101010] text-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] font-poster font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              ← ALL CATEGORIES
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-6 py-3.5 bg-[#101010] text-[#F1EFE8] hover:bg-[#FFFFFF] hover:text-[#101010] font-poster font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
