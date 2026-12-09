import { PROFILE_INFO, UI_COPY, type Lang } from '../data/editorialPortfolioData';

export default function ContactView({
  language,
  revealReady = true
}: {
  language: Lang;
  revealReady?: boolean;
}) {
  const t = UI_COPY[language].contact;
  return (
    <section
      id="view-contact"
      className={`min-h-screen px-5 sm:px-8 pt-24 sm:pt-28 lg:pt-48 pb-12 max-w-[1440px] mx-auto flex flex-col justify-between ${
        revealReady ? 'animate-view-enter' : 'opacity-0'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start my-auto py-8 sm:py-12">
        <div className="lg:col-span-7">
          <span className="text-[11px] uppercase tracking-widest text-muted block mb-4">
            {t.eyebrow} — {new Date().getFullYear()}
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[0.98]">
            {t.headlinePre}{' '}
            <span className="font-editorial italic font-normal text-cobalt">
              {t.headlineAccent}
            </span>
          </h2>
          <p className="mt-6 text-sm sm:text-base text-muted max-w-xl">
            {t.desc}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-6 text-sm">
          <div className="pb-5 border-b border-ink/10">
            <span className="text-[11px] text-muted block mb-1">{t.directEmail}</span>
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="font-display font-bold text-xl sm:text-2xl hover:text-cobalt transition-colors break-all"
            >
              {PROFILE_INFO.email} ↗
            </a>
          </div>
          <div className="pb-5 border-b border-ink/10">
            <span className="text-[11px] text-muted block mb-1">{t.instantChat}</span>
            <a
              href={PROFILE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-xl sm:text-2xl hover:text-cobalt transition-colors"
            >
              WhatsApp Studio ({PROFILE_INFO.whatsapp}) ↗
            </a>
          </div>
          <div className="pb-5 border-b border-ink/10">
            <span className="text-[11px] text-muted block mb-1">
              {t.socialArchive}
            </span>
            <div className="flex flex-wrap items-center gap-6 font-display font-bold text-base sm:text-lg">
              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cobalt transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cobalt transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cobalt transition-colors"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="pt-8 border-t border-ink/10 flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-muted">
        <span>
          {PROFILE_INFO.fullName.toUpperCase()} — {PROFILE_INFO.tagline[language].toUpperCase()}
        </span>
        <span>
          {PROFILE_INFO.locationFull.toUpperCase()} • © {new Date().getFullYear()} {t.rights}
        </span>
      </footer>
    </section>
  );
}
