import { UI_COPY, type Lang } from '../data/editorialPortfolioData';

export default function ProcessView({
  language,
  revealReady = true
}: {
  language: Lang;
  revealReady?: boolean;
}) {
  const t = UI_COPY[language].process;
  return (
    <section
      id="view-process"
      className={`min-h-screen px-5 sm:px-8 pt-24 sm:pt-28 lg:pt-48 pb-24 max-w-[1440px] mx-auto ${
        revealReady ? 'animate-view-enter' : 'opacity-0'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <span className="text-[11px] uppercase tracking-widest text-muted block mb-4">
            {t.eyebrow}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
            {t.headlinePre}{' '}
            <span className="font-editorial italic font-normal text-cobalt">
              {t.headlineAccent}
            </span>
          </h2>
          <p className="mt-5 text-sm text-muted leading-relaxed">
            {t.intro}
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-ink/10 border-t border-b border-ink/10">
          {t.steps.map((step) => (
            <div
              key={step.num}
              className="py-6 grid grid-cols-12 gap-3 sm:gap-4 items-baseline"
            >
              <span className="col-span-2 font-display font-bold text-cobalt text-sm">
                {step.num}
              </span>
              <h3 className="col-span-10 sm:col-span-4 font-display font-bold text-lg sm:text-xl">
                {step.title}
              </h3>
              <p className="col-span-12 sm:col-span-6 text-xs sm:text-sm text-muted leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
