import type { Lang } from '../data/editorialPortfolioData';
import { PROFILE_INFO } from '../data/editorialPortfolioData';

interface LanguageModalProps {
  isOpen: boolean;
  onSelectLanguage: (lang: Lang) => void;
}

export default function LanguageModal({
  isOpen,
  onSelectLanguage
}: LanguageModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
      className="fixed inset-0 z-[9980] bg-ink/40 backdrop-blur-xs flex items-center justify-center p-6"
    >
      <div className="animate-view-enter bg-canvas text-ink border border-ink/20 shadow-[0_32px_80px_-20px_rgba(20,20,19,0.45)] max-w-[320px] sm:max-w-md w-full p-4 sm:p-8 space-y-4 sm:space-y-6">
        {/* Top Editorial Micro-Bar */}
        <div className="flex items-center justify-between text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-muted border-b border-ink/10 pb-2 sm:pb-3">
          <span>
            {PROFILE_INFO.fullName.toUpperCase()} — {PROFILE_INFO.emblem}
          </span>
          <span>ID / EN</span>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2
            id="lang-modal-title"
            className="font-editorial text-2xl sm:text-4xl leading-[0.95] tracking-[-0.02em] text-ink"
          >
            Pilih Bahasa{' '}
            <span className="italic text-cobalt font-normal">/ Language</span>
          </h2>
          <p className="text-[11px] sm:text-sm text-muted leading-snug">
            Pilih bahasa tampilan • Choose language
          </p>
        </div>

        {/* Two Clean Language Cards (Compact side-by-side on mobile) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 pt-0.5">
          <button
            type="button"
            onClick={() => onSelectLanguage('id')}
            className="group p-3 sm:p-5 border border-ink/20 hover:border-cobalt hover:bg-surface/60 text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 sm:gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-[10px] sm:text-xs tracking-[0.2em] uppercase text-cobalt">
                ID
              </span>
              <span className="text-[11px] sm:text-xs text-muted group-hover:text-cobalt group-hover:translate-x-0.5 transition-all">
                →
              </span>
            </div>
            <div>
              <span className="block font-display font-bold text-sm sm:text-lg text-ink leading-tight">
                Indonesia
              </span>
              <span className="hidden sm:block text-[11px] text-muted mt-1 leading-snug">
                Tampilkan studi kasus dalam Bahasa Indonesia.
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectLanguage('en')}
            className="group p-3 sm:p-5 border border-ink/20 hover:border-cobalt hover:bg-surface/60 text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 sm:gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-[10px] sm:text-xs tracking-[0.2em] uppercase text-cobalt">
                EN
              </span>
              <span className="text-[11px] sm:text-xs text-muted group-hover:text-cobalt group-hover:translate-x-0.5 transition-all">
                →
              </span>
            </div>
            <div>
              <span className="block font-display font-bold text-sm sm:text-lg text-ink leading-tight">
                English
              </span>
              <span className="hidden sm:block text-[11px] text-muted mt-1 leading-snug">
                View all case studies in English.
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
