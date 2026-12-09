import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  EDITORIAL_PROJECTS,
  UI_COPY,
  WORK_CATEGORIES,
  type EditorialProject,
  type Lang,
  type WorkCategoryId
} from '../data/editorialPortfolioData';

interface SpatialWorkViewProps {
  language: Lang;
  projects: EditorialProject[];
  activeCategory: WorkCategoryId;
  virtualIdx: number;
  scrollDir: 1 | -1;
  onSelectCategory: (cat: WorkCategoryId) => void;
  onStepProject: (delta: number) => void;
  onOpenDetail: (projectId: string) => void;
}

function getWrappedIndex(idx: number, total: number): number {
  if (total <= 0) return 0;
  return ((idx % total) + total) % total;
}

function getDesktopCardOffsets(total: number): number[] {
  if (total <= 1) return [0];
  if (total === 2) return [0, 1];
  if (total === 3) return [-1, 0, 1];
  return [-2, -1, 0, 1, 2];
}

function getDrumOffsets(total: number): number[] {
  if (total <= 1) return [0];
  if (total === 2) return [0, 1];
  if (total === 3) return [-1, 0, 1];
  return [-3, -2, -1, 0, 1, 2, 3];
}

function getMobileCardOffsets(total: number): number[] {
  if (total <= 1) return [0];
  if (total === 2) return [0, 1];
  if (total === 3) return [-1, 0, 1];
  return [-2, -1, 0, 1, 2];
}

function ProjectCardMedia({
  project,
  isActive,
  isNear = true,
  className = ''
}: {
  project: EditorialProject;
  isActive: boolean;
  isNear?: boolean;
  className?: string;
}) {
  if (project.video && isActive) {
    return (
      <video
        key={project.video}
        src={project.video}
        poster={project.cover}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className={`pointer-events-none block w-auto max-w-full max-h-[250px] xl:max-h-[300px] 2xl:max-h-[340px] h-auto mx-auto shadow-[0_28px_70px_-20px_rgba(20,20,19,0.32)] ${className}`}
      />
    );
  }
  return (
    <img
      src={project.cover}
      alt={project.title}
      loading={isNear ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={isActive ? 'high' : 'low'}
      className={`pointer-events-none block w-auto max-w-full max-h-[250px] xl:max-h-[300px] 2xl:max-h-[340px] h-auto mx-auto shadow-[0_28px_70px_-20px_rgba(20,20,19,0.32)] ${className}`}
    />
  );
}

function getDesktopCardStyle(offset: number): CSSProperties {
  if (offset === 0) {
    return {
      transform:
        'translate3d(-1.5vw, -0.5vh, 0px) rotateZ(-1.4deg) rotateX(0deg) scale(1)',
      zIndex: 32,
      opacity: 1,
      pointerEvents: 'auto'
    };
  }

  if (offset < 0) {
    const depth = Math.abs(offset);
    const xVw = 9.5 + (depth - 1) * 3.6;
    const yVh = -43 - (depth - 1) * 2.4;
    const rotZ = 6 + (depth - 1) * 5;
    const rotX = -8 - (depth - 1) * 2;
    const scale = Math.max(0.66, 0.86 - (depth - 1) * 0.06);
    const opacity = depth >= 4 ? 0 : Math.max(0.84, 1 - (depth - 1) * 0.06);

    return {
      transform: `translate3d(${xVw}vw, ${yVh}vh, ${-depth * 70}px) rotateZ(${rotZ}deg) rotateX(${rotX}deg) scale(${scale})`,
      zIndex: 25 - depth * 2,
      opacity,
      pointerEvents: depth >= 4 ? 'none' : 'auto'
    };
  }

  const depth = offset;
  const xVw = -13.5 - (depth - 1) * 2.2;
  const yVh = 44 + (depth - 1) * 2.6;
  const rotZ = 5.5 + (depth - 1) * 4.8;
  const rotX = 8 + (depth - 1) * 2;
  const scale = Math.max(0.66, 0.86 - (depth - 1) * 0.06);
  const opacity = depth >= 4 ? 0 : Math.max(0.84, 1 - (depth - 1) * 0.06);

  return {
    transform: `translate3d(${xVw}vw, ${yVh}vh, ${-depth * 70}px) rotateZ(${rotZ}deg) rotateX(${rotX}deg) scale(${scale})`,
    zIndex: 25 - depth * 2,
    opacity,
    pointerEvents: depth >= 4 ? 'none' : 'auto'
  };
}

function getMobileCardStyle(offset: number): CSSProperties {
  if (offset === 0) {
    return {
      transform: 'translate3d(0px, 0px, 0px) rotateZ(-1.2deg) scale(1)',
      zIndex: 30,
      opacity: 1,
      pointerEvents: 'auto'
    };
  }
  if (offset < 0) {
    const depth = Math.abs(offset);
    return {
      transform: `translate3d(${34 + (depth - 1) * 6}vw, ${-35 - (depth - 1) * 4}vh, ${-depth * 70}px) rotateZ(${6 + (depth - 1) * 4}deg) scale(${0.68 - (depth - 1) * 0.06})`,
      zIndex: 22 - depth * 2,
      opacity: depth >= 3 ? 0 : 0.94 - (depth - 1) * 0.25,
      pointerEvents: depth >= 3 ? 'none' : 'auto'
    };
  }
  const depth = offset;
  return {
    transform: `translate3d(${-46 - (depth - 1) * 6}vw, ${56 + (depth - 1) * 4}vh, ${-depth * 70}px) rotateZ(${-10 - (depth - 1) * 4}deg) scale(${0.64 - (depth - 1) * 0.06})`,
    zIndex: 22 - depth * 2,
    opacity: depth >= 3 ? 0 : 0.92 - (depth - 1) * 0.25,
    pointerEvents: depth >= 3 ? 'none' : 'auto'
  };
}

export default function SpatialWorkView({
  language,
  projects,
  activeCategory,
  virtualIdx,
  scrollDir,
  onSelectCategory,
  onStepProject,
  onOpenDetail
}: SpatialWorkViewProps) {
  const t = UI_COPY[language].work;
  const total = projects.length;
  const activeIdx = getWrappedIndex(virtualIdx, total);
  const active = projects[activeIdx] || EDITORIAL_PROJECTS[0];
  const displayNumber = String(activeIdx + 1).padStart(2, '0');

  const getCategoryCount = (catId: WorkCategoryId) =>
    catId === 'all'
      ? EDITORIAL_PROJECTS.length
      : EDITORIAL_PROJECTS.filter((p) => p.categoryId === catId).length;

  // Smooth 60fps 3D Mouse Sway Parallax for Desktop Cards
  const stageParallaxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (stageParallaxRef.current) {
        stageParallaxRef.current.style.transform = `translate3d(${(curX * 18).toFixed(2)}px, ${(curY * 14).toFixed(2)}px, 0px) rotateY(${(curX * 7).toFixed(2)}deg) rotateX(${(-curY * 5.5).toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [dragDelta, setDragDelta] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0
  });

  // Unified Pointer (Touch + Mouse Drag) swipe support for mobile card stage
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 8) {
      didDragRef.current = true;
      setDragDelta({
        x: Math.max(-64, Math.min(64, dx * 0.45)),
        y: Math.max(-64, Math.min(64, dy * 0.45))
      });
    }
  };

  const finishDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setDragDelta({ x: 0, y: 0 });
    if (!e || total <= 1) return;
    const diffX = start.x - e.clientX;
    const diffY = start.y - e.clientY;
    const primaryDiff = Math.abs(diffY) > Math.abs(diffX) ? diffY : diffX;
    if (Math.abs(primaryDiff) > 28) {
      onStepProject(primaryDiff > 0 ? 1 : -1);
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    } else {
      didDragRef.current = false;
    }
  };

  const desktopSlots = getDesktopCardOffsets(total).map(
    (offset) => virtualIdx + offset
  );
  const drumSlots = getDrumOffsets(total).map((offset) => virtualIdx + offset);
  const mobileSlots = getMobileCardOffsets(total).map(
    (offset) => virtualIdx + offset
  );

  const digitAnimClass =
    scrollDir >= 0 ? 'animate-digit-up' : 'animate-digit-down';
  const cardSwayClass =
    scrollDir >= 0 ? 'animate-card-sway-next' : 'animate-card-sway-prev';

  return (
    <section
      id="view-work"
      className="relative w-full h-[100dvh] lg:h-screen overflow-hidden flex flex-col justify-between px-4 sm:px-8 pt-16 lg:pt-20 pb-4 lg:pb-5"
    >
      {/* =========================================================
          DESKTOP FULL-STAGE 3D FANNED CARD DECK (With 3D Mouse Sway)
      ========================================================== */}
      <div className="hidden lg:flex fixed inset-0 pointer-events-none items-center justify-center spatial-stage z-20">
        <div
          ref={stageParallaxRef}
          className="relative w-full h-full flex items-center justify-center spatial-stage pointer-events-none"
          style={{ willChange: 'transform' }}
        >
        {isDesktop &&
          desktopSlots.map((slotIdx) => {
            const offset = slotIdx - virtualIdx;
            const projIdx = getWrappedIndex(slotIdx, total);
            const proj = projects[projIdx];
            const isActive = offset === 0;
            const isNear = Math.abs(offset) <= 1;

            return (
              <div
                key={`${activeCategory}-${slotIdx}`}
                onClick={() => {
                  if (isActive) {
                    onOpenDetail(proj.id);
                  } else {
                    onStepProject(offset);
                  }
                }}
                title={isActive ? `Open ${proj.title}` : `Switch to ${proj.title}`}
                className="spatial-card absolute w-[380px] xl:w-[480px] 2xl:w-[560px] flex items-center justify-center cursor-pointer group"
                style={getDesktopCardStyle(offset)}
              >
                <div
                  key={isActive ? `desk-sway-${activeCategory}-${virtualIdx}` : undefined}
                  className={`relative overflow-hidden ${isActive ? cardSwayClass : ''}`}
                >
                  <ProjectCardMedia
                    project={proj}
                    isActive={isActive}
                    isNear={isNear}
                    className={
                      isActive
                        ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                        : ''
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =========================================================
          DESKTOP FOREGROUND GRID (Category Filter + Left Metadata + Right Drum)
      ========================================================== */}
      <div className="hidden lg:grid flex-1 grid-cols-12 gap-6 items-center relative min-h-0 pointer-events-none">
        {/* LEFT COLUMN: Category Selector + Animated Metadata + Rolling Counter */}
        <div className="col-span-4 flex flex-col justify-between h-full pt-24 pb-2 pr-4 pointer-events-auto z-30">
          {/* Minimalist Category Grouping Selector */}
          <div className="space-y-1.5 pt-2">
            <span className="block text-[10px] text-muted uppercase tracking-wider">
              {t.categoryFilter}
            </span>
            <div className="flex flex-col items-start space-y-0.5 text-[11px] font-display tracking-tight">
              {WORK_CATEGORIES.map((cat) => {
                const isCatActive = activeCategory === cat.id;
                const count = String(getCategoryCount(cat.id)).padStart(2, '0');
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer text-left ${
                      isCatActive
                        ? 'text-ink font-bold'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span
                      className={`text-cobalt transition-opacity ${
                        isCatActive ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                      }`}
                    >
                      →
                    </span>
                    <span>{cat.label[language]}</span>
                    <span className="text-[10px] font-sans font-normal text-muted">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Project Metadata */}
          <div
            key={`${activeCategory}-${active.id}`}
            className="grid grid-cols-12 gap-x-4 gap-y-4 text-[11px] xl:text-[12px] my-auto"
          >
            {/* Sub-column 1: Client & Role */}
            <div className="col-span-6 space-y-4">
              <div
                className="animate-meta-in grid grid-cols-12 gap-2"
                style={{ animationDelay: '0ms' }}
              >
                <span className="col-span-4 text-muted">{t.client}</span>
                <span className="col-span-8 font-medium text-ink">
                  {active.client}
                </span>
                <span className="col-span-4 text-muted">{t.role}</span>
                <span className="col-span-8 font-medium text-ink">
                  {active.role[language]}
                </span>
              </div>

              <div
                className="animate-meta-in pt-1"
                style={{ animationDelay: '160ms' }}
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(active.id)}
                  className="inline-flex items-center gap-2 text-[12px] font-semibold text-ink underline underline-offset-4 decoration-cobalt decoration-2 hover:text-cobalt transition-colors cursor-pointer"
                >
                  <span>{t.viewCaseStudy}</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Sub-column 2: Launch & Scope */}
            <div className="col-span-6 space-y-4">
              <div
                className="animate-meta-in grid grid-cols-12 gap-2"
                style={{ animationDelay: '60ms' }}
              >
                <span className="col-span-4 text-muted">{t.launch}</span>
                <span className="col-span-8 font-medium text-ink">
                  {active.launch}
                </span>
              </div>
              <div
                className="animate-meta-in grid grid-cols-12 gap-2"
                style={{ animationDelay: '120ms' }}
              >
                <span className="col-span-4 text-muted">{t.scope}</span>
                <div className="col-span-8 font-medium text-ink leading-snug">
                  {active.craft[language].slice(0, 2).map((item) => (
                    <div key={item}>{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Left Selected Work Rolling Counter */}
          <div className="flex items-start gap-3 pl-12 xl:pl-24 2xl:pl-32 z-30 relative">
            <span className="text-[11px] text-muted pt-2 shrink-0">
              {t.selectedWork}
            </span>
            <div className="flex items-start leading-none">
              <div className="overflow-hidden h-[106px] xl:h-[134px] 2xl:h-[152px] flex items-center">
                <span
                  key={`${activeCategory}-${displayNumber}-${virtualIdx}`}
                  className={`${digitAnimClass} block font-display font-light text-[118px] xl:text-[148px] 2xl:text-[170px] leading-[0.76] tracking-[-0.06em] text-ink`}
                >
                  {displayNumber}
                </span>
              </div>
              <span className="font-sans text-[12px] font-semibold text-ink/80 mt-2 ml-1">
                /{String(total).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* CENTER SPACER */}
        <div className="col-span-4" />

        {/* RIGHT COLUMN: Smooth Translating Vertical Drum + Color Swatches */}
        <div className="col-span-4 relative flex items-center h-full overflow-hidden pointer-events-auto z-30">
          <div className="relative w-full h-[540px] pr-6">
            {drumSlots.map((slotIdx) => {
              const offset = slotIdx - virtualIdx;
              const projIdx = getWrappedIndex(slotIdx, total);
              const item = projects[projIdx];
              const isActive = offset === 0;
              const isFar = Math.abs(offset) >= 3;

              return (
                <button
                  key={`${activeCategory}-${slotIdx}`}
                  type="button"
                  onClick={() =>
                    isActive ? onOpenDetail(item.id) : onStepProject(offset)
                  }
                  style={{
                    transform: `translate3d(0, calc(-50% + ${offset * 142}px), 0) scale(${
                      isActive ? 1 : Math.abs(offset) === 1 ? 0.94 : 0.88
                    })`,
                    opacity: isActive ? 1 : isFar ? 0 : Math.abs(offset) === 1 ? 0.3 : 0.14,
                    transition:
                      'transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease'
                  }}
                  className="absolute top-1/2 left-0 right-6 cursor-pointer text-center px-3 hover:opacity-80"
                >
                  <span className="block text-[10px] tracking-wide text-muted mb-0.5">
                    {item.category[language]}
                  </span>
                  <h3 className="font-display font-bold text-lg xl:text-2xl tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <div className="w-3.5 h-[1px] bg-ink/30 mx-auto my-1.5" />
                  <p className="text-[10.5px] xl:text-[11px] leading-relaxed text-ink/80 max-w-[270px] mx-auto line-clamp-3">
                    {item.shortDesc[language]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Far-Right Color Palette Swatches */}
          <div
            key={`swatch-${active.id}`}
            className="animate-meta-in flex flex-col gap-1 absolute right-0 top-1/2 -translate-y-1/2"
          >
            {active.swatches.map((hex) => (
              <span
                key={hex}
                className="w-2.5 h-2.5 block border border-ink/10"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE & TABLET SPATIAL DECK (< lg) — Matches Mobile Editorial Ref
      ========================================================== */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={() => finishDrag()}
        className="lg:hidden fixed inset-0 overflow-hidden touch-none flex flex-col justify-between px-6 pt-20 pb-7 z-10 select-none cursor-grab active:cursor-grabbing"
      >
        {/* Background Edge-Peeking + Center Floating Cards */}
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center spatial-stage z-10">
          <div
            className="relative w-full flex items-center justify-center spatial-stage transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${dragDelta.x}px, ${dragDelta.y - 68}px, 0) rotateZ(${(
                dragDelta.x * 0.14 - dragDelta.y * 0.06
              ).toFixed(2)}deg) rotateY(${(dragDelta.x * 0.28).toFixed(2)}deg) rotateX(${(
                -dragDelta.y * 0.22
              ).toFixed(2)}deg)`
            }}
          >
            {!isDesktop &&
              mobileSlots.map((slotIdx) => {
                const offset = slotIdx - virtualIdx;
                const projIdx = getWrappedIndex(slotIdx, total);
                const proj = projects[projIdx];
                const isActive = offset === 0;
                const isNear = Math.abs(offset) <= 1;

                return (
                  <div
                    key={`mob-card-${activeCategory}-${slotIdx}`}
                    onClick={() => {
                      if (didDragRef.current) return;
                      if (isActive) {
                        onOpenDetail(proj.id);
                      } else {
                        onStepProject(offset);
                      }
                    }}
                    className="spatial-card absolute w-[66%] sm:w-[340px] max-w-[290px] sm:max-w-[360px] flex items-center justify-center cursor-pointer group pointer-events-auto"
                    style={getMobileCardStyle(offset)}
                  >
                    <div
                      key={isActive ? `mob-sway-${activeCategory}-${virtualIdx}` : undefined}
                      className={`relative overflow-hidden shadow-[0_24px_55px_-18px_rgba(20,20,19,0.28)] ${
                        isActive ? cardSwayClass : ''
                      }`}
                    >
                      <ProjectCardMedia
                        project={proj}
                        isActive={isActive}
                        isNear={isNear}
                        className={`!max-h-[165px] sm:!max-h-[210px] ${
                          isActive
                            ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                            : ''
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Upper-Left Counter (01 /10) + Minimal Category Dropdown Trigger */}
        <div className="relative z-30 pt-2">
          <div className="flex items-start gap-2.5">
            <div className="overflow-hidden h-[60px] sm:h-[72px] flex items-center">
              <span
                key={`mob-digit-${activeCategory}-${displayNumber}-${virtualIdx}`}
                className={`${digitAnimClass} block font-display font-normal text-[64px] sm:text-[74px] leading-[0.82] tracking-[-0.04em] text-ink`}
              >
                {displayNumber}
              </span>
            </div>
            <div className="pt-1 flex flex-col items-start gap-1">
              <span className="text-[11px] font-medium text-ink">
                /{String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen((o) => !o)}
                className="text-[10px] uppercase tracking-wider text-muted hover:text-ink underline underline-offset-4 decoration-ink/25 cursor-pointer text-left"
              >
                {WORK_CATEGORIES.find((c) => c.id === activeCategory)?.label[language]} ▾
              </button>
            </div>
          </div>

          {mobileFilterOpen && (
            <div className="mt-2 bg-canvas/95 backdrop-blur-md border border-ink/15 shadow-xl p-2 flex flex-col items-start space-y-1 max-w-[250px] z-40">
              {WORK_CATEGORIES.map((cat) => {
                const isCatActive = activeCategory === cat.id;
                const count = String(getCategoryCount(cat.id)).padStart(2, '0');
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setMobileFilterOpen(false);
                    }}
                    className={`w-full px-2 py-1 text-left text-[10px] font-display uppercase tracking-tight flex items-center justify-between cursor-pointer ${
                      isCatActive ? 'text-cobalt font-bold' : 'text-ink/80'
                    }`}
                  >
                    <span>{cat.label[language]}</span>
                    <span className="text-muted font-sans">({count})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Lower-Center Active Project Info + Color Swatches */}
        <div className="relative z-30 mt-auto pt-44 sm:pt-52 pb-7 flex flex-col items-center text-center space-y-4 pointer-events-none">
          <div
            key={`mob-meta-${activeCategory}-${active.id}`}
            className="space-y-1.5 pointer-events-auto"
            onClick={() => {
              if (!didDragRef.current) onOpenDetail(active.id);
            }}
          >
            <span
              className="animate-meta-in block text-[11px] text-muted tracking-wide"
              style={{ animationDelay: '0ms' }}
            >
              {active.category[language]}
            </span>
            <h2
              className="animate-meta-in font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] uppercase text-ink"
              style={{ animationDelay: '40ms' }}
            >
              {active.title}
            </h2>
            <div className="w-3.5 h-[1px] bg-ink/35 mx-auto my-2" />
            <p
              className="animate-meta-in text-[11px] sm:text-xs leading-[1.45] text-ink/80 max-w-[255px] mx-auto line-clamp-3"
              style={{ animationDelay: '80ms' }}
            >
              {active.shortDesc[language]}
            </p>
          </div>

          {/* Centered Color Palette Swatches */}
          <div
            key={`mob-swatch-${active.id}`}
            className="animate-meta-in flex items-center justify-center gap-1.5 pt-2"
            style={{ animationDelay: '120ms' }}
          >
            {active.swatches.map((hex) => (
              <span
                key={hex}
                className="w-3 h-3 block border border-ink/10"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          BOTTOM UTILITY BAR (Desktop Only)
      ========================================================== */}
      <div className="hidden lg:flex items-center justify-between text-[11px] text-muted pt-3 border-t border-ink/5 lg:border-none z-30">
        <div className="flex items-center gap-3">
          <span>{t.scrollHint}</span>
          {total > 1 && (
            <div className="hidden lg:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onStepProject(-1)}
                aria-label="Previous project"
                className="w-6 h-6 rounded-full border border-ink/15 flex items-center justify-center hover:border-cobalt hover:text-cobalt transition-colors cursor-pointer"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onStepProject(1)}
                aria-label="Next project"
                className="w-6 h-6 rounded-full border border-ink/15 flex items-center justify-center hover:border-cobalt hover:text-cobalt transition-colors cursor-pointer"
              >
                ↓
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(active.id)}
          className="text-ink font-medium underline underline-offset-4 hover:text-cobalt transition-colors cursor-pointer"
        >
          {t.showcaseBtn}
        </button>
      </div>
    </section>
  );
}
