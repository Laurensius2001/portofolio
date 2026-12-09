import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  EDITORIAL_PROJECTS,
  UI_COPY,
  type Lang,
  type WorkCategoryId
} from './data/editorialPortfolioData';
import Preloader from './components/Preloader';
import LanguageModal from './components/LanguageModal';
import TransitionCurtain, {
  type CurtainState
} from './components/TransitionCurtain';
import EditorialHeader, { type ViewName } from './components/EditorialHeader';
import SpatialWorkView from './components/SpatialWorkView';
import ProjectDetailView from './components/ProjectDetailView';
import AboutView from './components/AboutView';
import ProcessView from './components/ProcessView';
import ContactView from './components/ContactView';

function parseHashState(): { view: ViewName; projectId: string } {
  if (typeof window === 'undefined') {
    return { view: 'work', projectId: EDITORIAL_PROJECTS[0].id };
  }
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about') return { view: 'about', projectId: EDITORIAL_PROJECTS[0].id };
  if (hash === 'process') return { view: 'process', projectId: EDITORIAL_PROJECTS[0].id };
  if (hash === 'contact') return { view: 'contact', projectId: EDITORIAL_PROJECTS[0].id };
  if (hash.startsWith('work/')) {
    const slug = hash.slice(5);
    const found = EDITORIAL_PROJECTS.find((p) => p.id === slug);
    if (found) return { view: 'project', projectId: found.id };
  }
  return { view: 'work', projectId: EDITORIAL_PROJECTS[0].id };
}

export default function App() {
  const initial = parseHashState();
  const [language, setLanguage] = useState<Lang>('id');
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [currentView, setCurrentView] = useState<ViewName>(initial.view);
  const [activeCategory, setActiveCategory] = useState<WorkCategoryId>('all');
  const [virtualIdx, setVirtualIdx] = useState<number>(0);
  const [scrollDir, setScrollDir] = useState<1 | -1>(1);
  const [detailProjectId, setDetailProjectId] = useState<string>(
    initial.projectId
  );
  const [curtain, setCurtain] = useState<CurtainState | null>(null);
  const [detailRevealReady, setDetailRevealReady] = useState<boolean>(true);
  const [detailInstanceKey, setDetailInstanceKey] = useState<number>(0);
  const [isAutoShowcase, setIsAutoShowcase] = useState(false);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? EDITORIAL_PROJECTS
        : EDITORIAL_PROJECTS.filter((p) => p.categoryId === activeCategory),
    [activeCategory]
  );

  const totalFiltered = filteredProjects.length;
  const activeFilteredIdx =
    totalFiltered > 0
      ? ((virtualIdx % totalFiltered) + totalFiltered) % totalFiltered
      : 0;
  const activeProject =
    filteredProjects[activeFilteredIdx] || EDITORIAL_PROJECTS[0];

  const wheelLockRef = useRef(false);
  const demoAbortRef = useRef<AbortController | null>(null);
  const curtainTimersRef = useRef<number[]>([]);

  const clearCurtainTimers = useCallback(() => {
    curtainTimersRef.current.forEach((id) => window.clearTimeout(id));
    curtainTimersRef.current = [];
  }, []);

  const stopAutoShowcase = useCallback(() => {
    demoAbortRef.current?.abort();
    demoAbortRef.current = null;
    setIsAutoShowcase(false);
  }, []);

  const handlePreloaderFinish = useCallback(() => {
    setShowLanguageModal(true);
  }, []);

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setCurrentView(next.view);
      if (next.view === 'project') {
        setDetailProjectId(next.projectId);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const runCurtainTransition = useCallback(
    (title: string, subtitle: string, onSwap: () => void) => {
      clearCurtainTimers();
      setDetailRevealReady(false);
      setCurtain({
        phase: 'entering',
        title,
        subtitle
      });

      // 1. Curtain reaches top (780ms) -> show centered title & swap view behind curtain
      const tHold = window.setTimeout(() => {
        setCurtain({
          phase: 'holding',
          title,
          subtitle
        });
        onSwap();
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        const detailScroller = document.getElementById('detail-scroll-container');
        if (detailScroller) {
          detailScroller.scrollTop = 0;
        }
      }, 780);

      // 2. Drop black curtain downward smoothly (620ms) & trigger staggered view entrance
      const tExit = window.setTimeout(() => {
        setCurtain({
          phase: 'exiting',
          title,
          subtitle
        });
        setDetailRevealReady(true);
      }, 1500);

      // 3. Remove curtain overlay once drop finishes
      const tDone = window.setTimeout(() => {
        setCurtain(null);
      }, 2140);

      curtainTimersRef.current = [tHold, tExit, tDone];
    },
    [clearCurtainTimers]
  );

  const navigateView = useCallback(
    (view: ViewName) => {
      if (view === currentView) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const c = UI_COPY[language].curtain;
      const metaMap: Record<
        Exclude<ViewName, 'project'>,
        { title: string; subtitle: string }
      > = {
        work: { title: c.workTitle, subtitle: c.workSub },
        about: { title: c.aboutTitle, subtitle: c.aboutSub },
        process: { title: c.processTitle, subtitle: c.processSub },
        contact: { title: c.contactTitle, subtitle: c.contactSub }
      };
      const targetMeta =
        view === 'project' ? metaMap.work : metaMap[view];

      runCurtainTransition(targetMeta.title, targetMeta.subtitle, () => {
        setCurrentView(view);
        if (view === 'work') {
          window.location.hash = '#/';
        } else if (view !== 'project') {
          window.location.hash = `#/${view}`;
        }
      });
    },
    [currentView, language, runCurtainTransition]
  );

  const handleSelectCategory = useCallback((cat: WorkCategoryId) => {
    setActiveCategory(cat);
    setScrollDir(1);
    setVirtualIdx(0);
  }, []);

  const stepProject = useCallback(
    (delta: number) => {
      if (delta === 0 || totalFiltered <= 1) return;
      setScrollDir(delta > 0 ? 1 : -1);
      setVirtualIdx((prev) => prev + delta);
    },
    [totalFiltered]
  );

  const openProjectDetail = useCallback(
    (projectId: string) => {
      const found =
        EDITORIAL_PROJECTS.find((p) => p.id === projectId) ||
        EDITORIAL_PROJECTS[0];

      runCurtainTransition(found.title, found.category[language], () => {
        setDetailProjectId(found.id);
        setDetailInstanceKey((k) => k + 1);
        setCurrentView('project');
        window.location.hash = `#/work/${found.id}`;
      });
    },
    [language, runCurtainTransition]
  );

  // Desktop mouse wheel navigation in Spatial WORK view
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (demoAbortRef.current) {
        stopAutoShowcase();
      }
      if (currentView !== 'work') return;
      if (wheelLockRef.current || Math.abs(e.deltaY) < 18) return;

      wheelLockRef.current = true;
      stepProject(e.deltaY > 0 ? 1 : -1);
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 450);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [currentView, stepProject, stopAutoShowcase]);

  // Keyboard navigation (Arrow keys / Enter / Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && demoAbortRef.current) {
        stopAutoShowcase();
        return;
      }
      if (currentView !== 'work') return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepProject(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepProject(-1);
      } else if (e.key === 'Enter') {
        openProjectDetail(activeProject.id);
      }
    };
    const onTouch = () => {
      if (demoAbortRef.current) stopAutoShowcase();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouch, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouch);
    };
  }, [
    currentView,
    activeProject.id,
    stepProject,
    openProjectDetail,
    stopAutoShowcase
  ]);

  // Choreographed Auto-Showcase Tour for Screen Recording
  const startAutoShowcase = useCallback(async () => {
    stopAutoShowcase();
    const controller = new AbortController();
    demoAbortRef.current = controller;
    const { signal } = controller;
    setIsAutoShowcase(true);

    const wait = (ms: number) =>
      new Promise<boolean>((resolve) => {
        if (signal.aborted) {
          resolve(false);
          return;
        }
        const timer = window.setTimeout(() => resolve(!signal.aborted), ms);
        signal.addEventListener(
          'abort',
          () => {
            window.clearTimeout(timer);
            resolve(false);
          },
          { once: true }
        );
      });

    const smoothScrollDetail = (durationMs: number) =>
      new Promise<boolean>((resolve) => {
        if (signal.aborted) {
          resolve(false);
          return;
        }
        const container = document.getElementById('detail-scroll-container');
        const useContainer =
          window.innerWidth >= 1024 &&
          container !== null &&
          container.scrollHeight > container.clientHeight;

        const maxScroll = useContainer
          ? container.scrollHeight - container.clientHeight
          : Math.max(
              0,
              document.documentElement.scrollHeight - window.innerHeight
            );
        const startY = useContainer ? container.scrollTop : window.scrollY;
        const delta = maxScroll - startY;
        if (Math.abs(delta) < 2) {
          resolve(true);
          return;
        }
        let rafId = 0;
        const startTime = performance.now();
        const ease = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

        const onAbort = () => {
          cancelAnimationFrame(rafId);
          resolve(false);
        };
        signal.addEventListener('abort', onAbort, { once: true });

        const tick = (now: number) => {
          if (signal.aborted) return;
          const p = Math.min(1, (now - startTime) / durationMs);
          const nextY = startY + delta * ease(p);
          if (useContainer && container) {
            container.scrollTop = nextY;
          } else {
            window.scrollTo({
              top: nextY,
              behavior: 'instant' as ScrollBehavior
            });
          }
          if (p < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            signal.removeEventListener('abort', onAbort);
            resolve(true);
          }
        };
        rafId = requestAnimationFrame(tick);
      });

    try {
      // 1. Start on WORK (Corporate & Landing category demo -> step cards)
      setActiveCategory('corporate-landing');
      setScrollDir(1);
      setVirtualIdx(0);
      navigateView('work');
      if (!(await wait(1600))) return;

      setVirtualIdx((prev) => prev + 1);
      if (!(await wait(1400))) return;

      // 2. Open Case Study detail view (Matapulpen - wait for smooth curtain & staggered reveal)
      openProjectDetail('matapulpen');
      if (!(await wait(2900))) return;

      if (!(await smoothScrollDetail(4500))) return;
      if (!(await wait(1000))) return;

      // 3. Return to WORK (All Works), then visit ABOUT -> PROCESS -> CONTACT
      setActiveCategory('all');
      setVirtualIdx(0);
      navigateView('work');
      if (!(await wait(2800))) return;

      navigateView('about');
      if (!(await wait(3200))) return;

      navigateView('process');
      if (!(await wait(3200))) return;

      navigateView('contact');
      await wait(2800);
    } finally {
      if (demoAbortRef.current === controller) {
        stopAutoShowcase();
      }
    }
  }, [navigateView, openProjectDetail, stopAutoShowcase]);

  const toggleAutoShowcase = useCallback(() => {
    if (isAutoShowcase) {
      stopAutoShowcase();
    } else {
      void startAutoShowcase();
    }
  }, [isAutoShowcase, startAutoShowcase, stopAutoShowcase]);

  useEffect(() => {
    return () => {
      demoAbortRef.current?.abort();
      clearCurtainTimers();
    };
  }, [clearCurtainTimers]);

  // Resolve active detail project + next project within current category pool
  const detailProject =
    EDITORIAL_PROJECTS.find((p) => p.id === detailProjectId) ||
    EDITORIAL_PROJECTS[0];
  const detailPool =
    activeCategory === 'all'
      ? EDITORIAL_PROJECTS
      : filteredProjects.length > 1
      ? filteredProjects
      : EDITORIAL_PROJECTS;
  const detailPos = detailPool.findIndex((p) => p.id === detailProject.id);
  const nextDetailProject =
    detailPool[(detailPos + 1 + detailPool.length) % detailPool.length] ||
    EDITORIAL_PROJECTS[0];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Preloader onFinish={handlePreloaderFinish} />
      <LanguageModal
        isOpen={showLanguageModal}
        onSelectLanguage={(lang) => {
          setLanguage(lang);
          setShowLanguageModal(false);
        }}
      />
      <TransitionCurtain curtain={curtain} />

      <EditorialHeader
        language={language}
        onChangeLanguage={setLanguage}
        currentView={currentView}
        onNavigateView={navigateView}
        isAutoShowcase={isAutoShowcase}
        onToggleAutoShowcase={toggleAutoShowcase}
      />

      <main>
        {currentView === 'work' && (
          <SpatialWorkView
            language={language}
            projects={filteredProjects}
            activeCategory={activeCategory}
            virtualIdx={virtualIdx}
            scrollDir={scrollDir}
            onSelectCategory={handleSelectCategory}
            onStepProject={stepProject}
            onOpenDetail={openProjectDetail}
          />
        )}

        {currentView === 'project' && (
          <ProjectDetailView
            key={`${detailProject.id}-${detailInstanceKey}`}
            language={language}
            project={detailProject}
            nextProject={nextDetailProject}
            revealReady={detailRevealReady}
            onBackToWork={() => navigateView('work')}
            onOpenProject={openProjectDetail}
          />
        )}

        {currentView === 'about' && (
          <AboutView language={language} revealReady={detailRevealReady} />
        )}
        {currentView === 'process' && (
          <ProcessView language={language} revealReady={detailRevealReady} />
        )}
        {currentView === 'contact' && (
          <ContactView language={language} revealReady={detailRevealReady} />
        )}
      </main>
    </div>
  );
}
