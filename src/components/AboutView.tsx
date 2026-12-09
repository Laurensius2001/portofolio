import { PROFILE_INFO, UI_COPY, type Lang } from '../data/editorialPortfolioData';

export default function AboutView({
  language,
  revealReady = true
}: {
  language: Lang;
  revealReady?: boolean;
}) {
  const t = UI_COPY[language].about;
  return (
    <section
      id="view-about"
      className={`min-h-screen px-5 sm:px-8 pt-24 sm:pt-28 lg:pt-48 pb-24 max-w-[1440px] mx-auto ${
        revealReady ? 'animate-view-enter' : 'opacity-0'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <span className="text-[11px] uppercase tracking-widest text-muted block mb-4">
            {t.eyebrow}
          </span>
          <div className="aspect-[4/5] bg-surface overflow-hidden">
            <img
              src={PROFILE_INFO.heroPortraitImage}
              alt={`${PROFILE_INFO.fullName} — Web Developer`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[50%_55%] grayscale contrast-115"
            />
          </div>
        </div>

        <div className="lg:col-span-8 lg:pl-8 space-y-8 sm:space-y-10">
          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.03] text-ink">
            {t.headlinePre}{' '}
            <span className="font-editorial italic font-normal text-cobalt">
              {t.headlineAccent}
            </span>{' '}
            {t.headlinePost}
          </h2>
          <p className="text-sm sm:text-lg text-ink/80 leading-relaxed max-w-2xl">
            {PROFILE_INFO.aboutBio[language]}
          </p>

          <div className="pt-8 border-t border-ink/10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-[13px]">
            {t.pillars.map((pillar) => (
              <div key={pillar.heading}>
                <span className="text-[11px] uppercase tracking-widest text-cobalt font-semibold block mb-3">
                  {pillar.heading}
                </span>
                <ul className="space-y-1.5 text-ink/85">
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
