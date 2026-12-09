import { useEffect, useRef, useState } from 'react';
import {
  UI_COPY,
  type EditorialProject,
  type Lang
} from '../data/editorialPortfolioData';

interface ProjectDetailViewProps {
  language: Lang;
  project: EditorialProject;
  nextProject: EditorialProject;
  revealReady: boolean;
  onBackToWork: () => void;
  onOpenProject: (projectId: string) => void;
}

export default function ProjectDetailView({
  language,
  project,
  nextProject,
  revealReady,
  onBackToWork,
  onOpenProject
}: ProjectDetailViewProps) {
  const t = UI_COPY[language].detail;
  const [activeFrame, setActiveFrame] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    const isDesktop = window.innerWidth >= 1024 && container !== null;
    const frames = document.querySelectorAll(
      '#detail-gallery-stack figure[data-frame-idx]'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-frame-idx');
            if (idxAttr !== null) {
              setActiveFrame(Number(idxAttr));
            }
          }
        });
      },
      {
        root: isDesktop ? container : null,
        rootMargin: '-25% 0px -45% 0px',
        threshold: 0.1
      }
    );

    frames.forEach((f) => observer.observe(f));
    return () => observer.disconnect();
  }, [project.id]);

  const scrollToFrame = (fIdx: number) => {
    const target = document.getElementById(`frame-${fIdx}`);
    const container = scrollContainerRef.current;
    if (!target) return;

    if (window.innerWidth >= 1024 && container) {
      const containerTop = container.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      const offsetTop = container.scrollTop + (targetTop - containerTop) - 48;
      container.scrollTo({ top: offsetTop, behavior: 'smooth' });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleSectionWheel = (e: React.WheelEvent<HTMLElement>) => {
    const container = scrollContainerRef.current;
    if (window.innerWidth < 1024 || !container) return;
    if (!container.contains(e.target as Node)) {
      container.scrollTop += e.deltaY;
    }
  };

  return (
    <section
      id="view-project"
      onWheel={handleSectionWheel}
      className="min-h-screen lg:h-screen lg:overflow-hidden px-5 sm:px-8 pt-24 lg:pt-0 pb-16 lg:pb-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start lg:h-full relative">
        {/* MOBILE EDITORIAL HEADER & METADATA BLOCK (< lg, Matches Mobile Ref 2) */}
        <div
          className={`lg:hidden space-y-8 pt-2 pb-4 ${
            revealReady ? 'animate-meta-in' : 'opacity-0'
          }`}
        >
          <h1
            className="font-editorial text-[12vw] sm:text-6xl leading-[0.88] tracking-[-0.02em] text-center uppercase break-words"
            style={{ color: project.accentColor }}
          >
            {project.title}
          </h1>

          <div className="space-y-6 text-[12px] leading-[1.55]">
            <div className="grid grid-cols-12 gap-2">
              <span className="col-span-3 text-muted">{t.about}</span>
              <p className="col-span-9 text-ink font-medium">
                {project.about[language]}
              </p>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-3 text-muted space-y-1">
                <span className="block">{t.client}</span>
                <span className="block">{t.role}</span>
              </div>
              <div className="col-span-4 font-medium text-ink space-y-1">
                <span className="block">{project.client}</span>
                <span className="block">{project.role[language]}</span>
              </div>
              <div className="col-span-5 grid grid-cols-12 gap-1 items-start">
                <span className="col-span-5 text-muted">{t.launch}</span>
                <span className="col-span-7 font-medium text-ink">
                  {project.launch}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <span className="col-span-3 text-muted">{t.craft}</span>
              <div className="col-span-9 font-medium text-ink space-y-0.5">
                {project.craft[language].map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-2 items-center">
              <div className="col-start-4 col-span-9 flex flex-wrap items-center justify-between gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-semibold text-ink underline underline-offset-4 hover:text-cobalt transition-colors"
                  >
                    {t.visitSite}
                  </a>
                )}
                <button
                  type="button"
                  onClick={onBackToWork}
                  className="text-[11px] uppercase tracking-wider text-muted hover:text-ink underline underline-offset-4 cursor-pointer"
                >
                  ← {t.backToWork}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* LEFT FIXED SIDEBAR (Desktop Only — Stationary & Vertically Centered) */}
        <aside className="hidden lg:flex lg:col-span-3 lg:h-full lg:pt-36 lg:pb-6 flex-col justify-between pr-6">
          <div className="lg:my-auto space-y-6">
            <button
              type="button"
              onClick={onBackToWork}
              className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted hover:text-cobalt transition-colors cursor-pointer ${
                revealReady ? 'animate-meta-in' : 'opacity-0'
              }`}
              style={{ animationDelay: '80ms' }}
            >
              <span>←</span>
              <span>{t.backToWork}</span>
            </button>

            <div
              className={`grid grid-cols-12 gap-2 text-[12px] leading-[1.55] ${
                revealReady ? 'animate-meta-in' : 'opacity-0'
              }`}
              style={{ animationDelay: '140ms' }}
            >
              <span className="col-span-3 text-muted">{t.about}</span>
              <p className="col-span-9 text-ink font-medium">{project.about[language]}</p>
            </div>

            <div
              className={`grid grid-cols-12 gap-y-2 gap-x-2 text-[11.5px] leading-snug ${
                revealReady ? 'animate-meta-in' : 'opacity-0'
              }`}
              style={{ animationDelay: '200ms' }}
            >
              <span className="col-span-3 text-muted">{t.client}</span>
              <span className="col-span-4 font-medium text-ink">
                {project.client}
              </span>
              <span className="col-span-2 text-muted">{t.launch}</span>
              <span className="col-span-3 font-medium text-ink">
                {project.launch}
              </span>

              <span className="col-span-3 text-muted">{t.role}</span>
              <span className="col-span-9 font-medium text-ink">
                {project.role[language]}
              </span>

              <span className="col-span-3 text-muted">{t.category}</span>
              <span className="col-span-9 font-medium text-ink">
                {project.category[language]}
              </span>
            </div>

            <div
              className={`grid grid-cols-12 gap-2 text-[11.5px] leading-snug ${
                revealReady ? 'animate-meta-in' : 'opacity-0'
              }`}
              style={{ animationDelay: '260ms' }}
            >
              <span className="col-span-3 text-muted">{t.craft}</span>
              <div className="col-span-9 font-medium text-ink space-y-0.5">
                {project.craft[language].map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>

            <div
              className={`pt-1 flex flex-col items-start gap-2.5 ${
                revealReady ? 'animate-meta-in' : 'opacity-0'
              }`}
              style={{ animationDelay: '320ms' }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-semibold text-cobalt underline underline-offset-4 hover:text-ink transition-colors"
                >
                  {t.visitSite}
                </a>
              )}
              <button
                type="button"
                onClick={() => onOpenProject(nextProject.id)}
                className="text-[14px] font-semibold text-ink underline underline-offset-4 decoration-ink hover:text-cobalt hover:decoration-cobalt transition-colors cursor-pointer text-left"
              >
                {t.nextPrefix}: {nextProject.title} →
              </button>
            </div>
          </div>

          <div
            className={`hidden lg:block pt-2 text-[11px] text-muted ${
              revealReady ? 'animate-meta-in' : 'opacity-0'
            }`}
            style={{ animationDelay: '360ms' }}
          >
            {t.scrollExplore}
          </div>
        </aside>

        {/* CENTER COLUMN: Aligned with MIUX STUDIO Composition, Hero Image Rises From Bottom */}
        <div
          id="detail-scroll-container"
          ref={scrollContainerRef}
          className="lg:col-span-8 lg:h-full lg:overflow-y-auto no-scrollbar lg:px-2"
        >
          <div
            id="detail-gallery-stack"
            className="max-w-[700px] xl:max-w-[780px] mx-auto lg:pt-44 xl:pt-48 pb-16 lg:pb-20 space-y-5 lg:space-y-14"
          >
            {project.frames.map((frame, fIdx) => {
              if (fIdx === 0) {
                return (
                  <figure
                    key={`${project.id}-${fIdx}`}
                    id={`frame-${fIdx}`}
                    data-frame-idx={fIdx}
                    className="showcase-frame relative pb-0 lg:pb-6"
                  >
                    <div
                      className={`w-full ${
                        revealReady ? 'animate-detail-hero' : 'opacity-0'
                      }`}
                    >
                      {frame.type === 'video' ? (
                        <video
                          key={frame.src}
                          src={frame.src}
                          poster={frame.poster}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          controls
                          className="block w-full max-h-[74vh] h-auto mx-auto shadow-sm"
                        />
                      ) : (
                        <img
                          src={frame.src}
                          alt={frame.label[language]}
                          className="block w-full lg:w-auto max-w-full lg:max-h-[74vh] h-auto mx-auto shadow-sm"
                        />
                      )}
                    </div>
                    {/* Monumental Editorial Title Overlapping Bottom-Right (Desktop Only — Mobile already shows title above) */}
                    <h1
                      className={`hidden lg:block font-editorial text-[6.2vw] leading-[0.82] tracking-[-0.02em] text-right relative z-10 pointer-events-none select-none lg:-mr-12 xl:-mr-20 ${
                        frame.type === 'video'
                          ? 'mt-4'
                          : '-mt-12'
                      } ${revealReady ? 'animate-meta-in' : 'opacity-0'}`}
                      style={{
                        color: project.accentColor,
                        animationDelay: '180ms'
                      }}
                    >
                      {project.title}
                    </h1>
                  </figure>
                );
              }

              return (
                <figure
                  key={`${project.id}-${fIdx}`}
                  id={`frame-${fIdx}`}
                  data-frame-idx={fIdx}
                  className={`showcase-frame ${
                    revealReady ? 'animate-meta-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${260 + fIdx * 60}ms` }}
                >
                  <div className="w-full overflow-hidden">
                    {frame.type === 'video' ? (
                      <video
                        key={frame.src}
                        src={frame.src}
                        poster={frame.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        controls
                        className="block w-full max-h-[74vh] h-auto mx-auto shadow-sm"
                      />
                    ) : (
                      <img
                        src={frame.src}
                        alt={frame.label[language]}
                        className="block w-full lg:w-auto max-w-full lg:max-h-[74vh] h-auto mx-auto shadow-sm"
                      />
                    )}
                  </div>
                </figure>
              );
            })}

            {/* Bottom Next Project Transition Plate */}
            <div className="pt-12 pb-6 border-t border-ink/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-muted block mb-2">
                  {t.nextProjectLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenProject(nextProject.id)}
                  className="font-editorial text-4xl sm:text-7xl leading-none text-ink hover:text-cobalt transition-colors text-left cursor-pointer"
                >
                  {nextProject.title} →
                </button>
              </div>
              <button
                type="button"
                onClick={onBackToWork}
                className="text-[12px] font-medium text-muted hover:text-ink underline underline-offset-4 cursor-pointer self-start sm:self-end"
              >
                {t.allWorks}
              </button>
            </div>
          </div>
        </div>

        {/* FAR RIGHT FIXED RAIL: Vertically Centered Thumbnail Minimap */}
        <aside
          className={`hidden lg:flex lg:col-span-1 lg:h-full flex-col items-end justify-center ${
            revealReady ? 'animate-detail-minimap' : 'opacity-0'
          }`}
          style={{ animationDelay: '240ms' }}
        >
          <div className="flex flex-col gap-2 w-14">
            {project.frames.map((frame, fIdx) => (
              <button
                key={`${project.id}-thumb-${fIdx}`}
                type="button"
                onClick={() => scrollToFrame(fIdx)}
                className={`minimap-thumb w-full aspect-[16/10] bg-surface overflow-hidden opacity-45 hover:opacity-100 cursor-pointer relative ${
                  activeFrame === fIdx ? 'is-active' : ''
                }`}
                aria-label={`Jump to visual ${fIdx + 1}`}
              >
                <img
                  src={frame.type === 'video' ? frame.poster || project.cover : frame.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
                {frame.type === 'video' && (
                  <span className="absolute inset-0 bg-ink/35 flex items-center justify-center text-[8px] font-bold text-white">
                    ▶
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
