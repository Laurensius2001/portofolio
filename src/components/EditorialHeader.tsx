import { useEffect, useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';
import {
  PROFILE_INFO,
  UI_COPY,
  type Lang
} from '../data/editorialPortfolioData';

const TRACK_SRC = '/Kehlani%20-%20Folded%20_%20A%20COLORS%20SHOW%20%5BvD1bemWtjUU%5D.mp3';

export type ViewName = 'work' | 'project' | 'about' | 'process' | 'contact';

interface EditorialHeaderProps {
  currentView: ViewName;
  language: Lang;
  onChangeLanguage: (lang: Lang) => void;
  onNavigateView: (view: ViewName) => void;
  isAutoShowcase?: boolean;
  onToggleAutoShowcase?: () => void;
}

function getJakartaTimeString() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return '12:00';
  }
}

export default function EditorialHeader({
  currentView,
  language,
  onChangeLanguage,
  onNavigateView,
  isAutoShowcase = false,
  onToggleAutoShowcase
}: EditorialHeaderProps) {
  const [clock, setClock] = useState<string>(getJakartaTimeString);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const copy = UI_COPY[language].header;

  useEffect(() => {
    const id = window.setInterval(() => setClock(getJakartaTimeString()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE_INFO.email).catch(() => {});
    } else {
      const el = document.createElement('input');
      el.value = PROFILE_INFO.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const navKey = currentView === 'project' ? 'work' : currentView;
  const navItems: { id: ViewName; label: string }[] = [
    { id: 'work', label: 'WORK' },
    { id: 'about', label: 'ABOUT' },
    { id: 'process', label: 'PROCESS' },
    { id: 'contact', label: 'CONTACT' }
  ];

  const handleMobileNav = (view: ViewName) => {
    setMobileMenuOpen(false);
    onNavigateView(view);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 pt-4 sm:pt-5 pb-3 lg:pointer-events-none ${
          mobileMenuOpen
            ? 'bg-transparent'
            : currentView === 'work'
            ? 'bg-transparent'
            : currentView === 'project'
            ? 'bg-canvas/90 backdrop-blur-xs lg:bg-transparent lg:backdrop-blur-none'
            : 'bg-canvas border-b border-ink/5'
        }`}
      >
        {/* =====================================================
            MOBILE TOP BAR (< lg) — 2-Line Menu Left + Centered Brand + ID/EN
        ====================================================== */}
        <div className="flex lg:hidden items-center justify-between relative h-8">
          {/* Left: Sleek 2-Line Hamburger / Cross Icon */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            className="w-11 h-8 flex flex-col items-start justify-center relative cursor-pointer z-10"
          >
            <span
              className={`block w-10 h-[1px] bg-ink transition-transform duration-300 ease-out origin-center ${
                mobileMenuOpen
                  ? 'translate-y-[0.5px] rotate-[18deg]'
                  : 'mb-2'
              }`}
            />
            <span
              className={`block w-10 h-[1px] bg-ink transition-transform duration-300 ease-out origin-center ${
                mobileMenuOpen ? '-translate-y-[0.5px] -rotate-[18deg]' : ''
              }`}
            />
          </button>

          {/* Center: Minimalist Brand Signature */}
          <button
            type="button"
            onClick={() => handleMobileNav('work')}
            className="absolute left-1/2 -translate-x-1/2 font-display font-extrabold text-[19px] tracking-[-0.04em] text-ink hover:text-cobalt transition-colors cursor-pointer"
          >
            {PROFILE_INFO.brand}
            <sup className="text-[10px] font-medium ml-0.5">©</sup>
          </button>

          {/* Right: Compact Music Toggle + Language Switcher */}
          <div className="flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
              title="Kehlani — Folded (A COLORS SHOW)"
              className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors cursor-pointer bg-canvas/75 backdrop-blur-xs ${
                isMusicPlaying
                  ? 'border-cobalt text-cobalt'
                  : 'border-ink/20 text-ink/70 hover:border-ink hover:text-ink'
              }`}
            >
              {isMusicPlaying ? (
                <Pause className="w-2.5 h-2.5" />
              ) : (
                <Music className="w-2.5 h-2.5" />
              )}
            </button>

            <div className="flex items-center gap-1 text-[10px] font-display uppercase tracking-wider bg-canvas/75 backdrop-blur-xs px-1.5 py-0.5">
            <button
              type="button"
              onClick={() => onChangeLanguage('id')}
              className={`cursor-pointer ${
                language === 'id'
                  ? 'text-ink font-bold underline decoration-cobalt decoration-2 underline-offset-2'
                  : 'text-muted'
              }`}
            >
              ID
            </button>
            <span className="text-muted/50">/</span>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`cursor-pointer ${
                language === 'en'
                  ? 'text-ink font-bold underline decoration-cobalt decoration-2 underline-offset-2'
                  : 'text-muted'
              }`}
            >
              EN
            </button>
            </div>
          </div>
        </div>

        {/* =====================================================
            DESKTOP HEADER (>= lg) — Original Editorial Grid
        ====================================================== */}
        <div className="hidden lg:grid grid-cols-12 items-start gap-2 text-[12px] leading-tight">
          {/* Col 1: Vertical Brand Signature */}
          <div className="col-span-1 pointer-events-auto">
            <button
              type="button"
              onClick={() => onNavigateView('work')}
              className="flex items-start gap-1 group cursor-pointer text-left"
              aria-label="Return to Work"
            >
              <span className="vertical-brand font-display font-extrabold text-2xl tracking-[-0.04em] text-ink group-hover:text-cobalt transition-colors">
                {PROFILE_INFO.brand}
                <sup className="text-[10px] font-normal">®</sup>
              </span>
              <span className="vertical-brand text-[9px] text-muted tracking-wider pt-0.5">
                copyright {new Date().getFullYear()} &nbsp;•&nbsp;{' '}
                {PROFILE_INFO.locationShort}
              </span>
            </button>
          </div>

          {/* Col 2: Compact Vertical Menu Stack */}
          <div className="col-span-2 pointer-events-auto">
            <span className="block text-[10px] text-muted mb-2">{copy.menu}</span>
            <nav className="flex flex-col items-start space-y-0.5 font-display text-[14px] tracking-tight uppercase text-ink/75">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateView(item.id)}
                  className={`nav-link cursor-pointer ${
                    navKey === item.id ? 'is-active' : ''
                  }`}
                >
                  <span className="nav-arrow text-cobalt">→</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Col 3: Status / Auto Showcase Trigger + Music Player */}
          <div className="col-span-2 pointer-events-auto">
            <span className="block text-[11px] text-muted">
              {copy.statusLabel}{' '}
              <span className="text-ink font-medium ml-1">
                {copy.statusValue}
              </span>
            </span>
            <div className="mt-1.5 flex items-center gap-3">
              {onToggleAutoShowcase && (
                <button
                  type="button"
                  onClick={onToggleAutoShowcase}
                  className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    isAutoShowcase
                      ? 'text-cobalt font-semibold'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{isAutoShowcase ? copy.stopDemo : copy.autoTour}</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleMusic}
                aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
                title="Kehlani — Folded (A COLORS SHOW)"
                className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                  isMusicPlaying
                    ? 'text-cobalt font-semibold'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {isMusicPlaying ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Music className="w-3 h-3" />
                )}
                <span>{isMusicPlaying ? 'On' : 'Play'}</span>
              </button>
            </div>
          </div>

          {/* Col 4: Working Globally + Live Clock + Language Switcher */}
          <div className="col-span-3 flex items-start gap-8 lg:gap-10 pointer-events-auto">
            <div>
              <span className="block text-[11px] font-medium text-ink">
                {copy.workingGlobally}
              </span>
              <span className="block text-[11px] text-muted">ID, {clock}</span>
            </div>

            <div>
              <span className="block text-[10px] text-muted mb-0.5">
                {copy.languageLabel}
              </span>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => onChangeLanguage('id')}
                  className={`cursor-pointer transition-colors ${
                    language === 'id'
                      ? 'text-ink font-bold underline underline-offset-4 decoration-cobalt decoration-2'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  ID
                </button>
                <span className="text-muted/50">/</span>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`cursor-pointer transition-colors ${
                    language === 'en'
                      ? 'text-ink font-bold underline underline-offset-4 decoration-cobalt decoration-2'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          {/* Col 5: Direct Email Inquiry */}
          <div className="col-span-4 text-right pointer-events-auto">
            <span className="text-[11px] text-muted mr-2">
              {copy.forInquiries}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="text-[12px] font-medium text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-cobalt hover:text-cobalt transition-colors cursor-pointer"
            >
              {PROFILE_INFO.email}
            </button>
            <span
              className={`block text-[10px] text-cobalt font-medium transition-opacity mt-0.5 ${
                copied ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {copy.copied}
            </span>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE FULL-SCREEN EDITORIAL MENU OVERLAY (< lg)
      ====================================================== */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-canvas text-ink flex flex-col justify-between px-6 pt-28 pb-8 animate-view-enter">
          {/* Upper Info Block (Matches Mobile Ref 4) */}
          <div className="space-y-0.5 text-[13px] leading-snug font-medium text-ink">
            <p>{PROFILE_INFO.tagline[language]}</p>
            <p className="text-ink/80">
              {copy.workingGlobally} • ID, {clock}
            </p>
          </div>

          {/* Center-Left Monumental Editorial Nav Stack */}
          <nav className="flex flex-col items-start space-y-1.5 my-auto">
            {navItems.map((item) => {
              const isActive = navKey === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileNav(item.id)}
                  className={`flex items-center gap-3 font-sans font-normal text-[38px] sm:text-[46px] leading-[0.98] tracking-[-0.03em] uppercase transition-colors cursor-pointer ${
                    isActive ? 'text-ink' : 'text-ink/85 hover:text-cobalt'
                  }`}
                >
                  {isActive && (
                    <span className="text-ink text-[30px] leading-none">→</span>
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Bar: Inquiries Left + Auto Showcase Right */}
          <div className="flex items-end justify-between gap-4 pt-4">
            <div className="space-y-0.5 text-[12px]">
              <span className="block text-muted text-[11px]">
                {copy.forInquiries}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-medium text-ink underline underline-offset-4 decoration-ink/60 hover:text-cobalt cursor-pointer text-left"
              >
                {PROFILE_INFO.email}
              </button>
              {copied && (
                <span className="block text-[10px] text-cobalt font-medium">
                  {copy.copied}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleMusic}
                aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
                className={`inline-flex items-center gap-1 text-[11px] font-medium underline underline-offset-4 cursor-pointer transition-colors ${
                  isMusicPlaying
                    ? 'text-cobalt decoration-cobalt'
                    : 'text-ink decoration-ink/60 hover:text-cobalt'
                }`}
              >
                {isMusicPlaying ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Music className="w-3 h-3" />
                )}
                <span>{isMusicPlaying ? 'Pause' : 'Music'}</span>
              </button>

              {onToggleAutoShowcase && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onToggleAutoShowcase();
                  }}
                  className="text-[12px] font-medium text-ink underline underline-offset-4 decoration-ink/60 hover:text-cobalt transition-colors cursor-pointer shrink-0"
                >
                  {isAutoShowcase ? copy.stopDemo : `${copy.autoTour}`}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <audio
        ref={audioRef}
        src={TRACK_SRC}
        loop
        preload="none"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => setIsMusicPlaying(false)}
      />
    </>
  );
}
