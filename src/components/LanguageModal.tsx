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
      className="fixed inset-0 z-[9980] bg-ink/40 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div className="animate-view-enter bg-canvas text-ink border border-ink/20 shadow-[0_32px_80px_-20px_rgba(20,20,19,0.45)] max-w-lg w-full p-6 sm:p-9 space-y-6">
        {/* Top Editorial Micro-Bar */}
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted border-b border-ink/10 pb-3">
          <span>
            {PROFILE_INFO.fullName.toUpperCase()} — {PROFILE_INFO.emblem}
          </span>
          <span>ID / EN</span>
        </div>

        {/* Heading */}
        <div className="space-y-1.5">
          <h2
            id="lang-modal-title"
            className="font-editorial text-4xl sm:text-5xl leading-[0.95] tracking-[-0.02em] text-ink"
          >
            Pilih Bahasa{' '}
            <span className="italic text-cobalt font-normal">/ Language</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Pilih bahasa tampilan portofolio Anda • Choose your preferred language
          </p>
        </div>

        {/* Two Clean Language Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <button
            type="button"
            onClick={() => onSelectLanguage('id')}
            className="group p-4 sm:p-5 border border-ink/20 hover:border-cobalt hover:bg-surface/60 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-xs tracking-[0.2em] uppercase text-cobalt">
                ID
              </span>
              <span className="text-xs text-muted group-hover:text-cobalt group-hover:translate-x-0.5 transition-all">
                →
              </span>
            </div>
            <div>
              <span className="block font-display font-bold text-lg text-ink">
                Bahasa Indonesia
              </span>
              <span className="block text-[11px] text-muted mt-1 leading-snug">
                Tampilkan studi kasus &amp; keterangan dalam Bahasa Indonesia.
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectLanguage('en')}
            className="group p-4 sm:p-5 border border-ink/20 hover:border-cobalt hover:bg-surface/60 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-xs tracking-[0.2em] uppercase text-cobalt">
                EN
              </span>
              <span className="text-xs text-muted group-hover:text-cobalt group-hover:translate-x-0.5 transition-all">
                →
              </span>
            </div>
            <div>
              <span className="block font-display font-bold text-lg text-ink">
                English
              </span>
              <span className="block text-[11px] text-muted mt-1 leading-snug">
                View all case studies &amp; descriptions in English.
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
