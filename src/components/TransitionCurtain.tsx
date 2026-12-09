export interface CurtainState {
  phase: 'entering' | 'holding' | 'exiting';
  title: string;
  subtitle: string;
}

export default function TransitionCurtain({
  curtain
}: {
  curtain: CurtainState | null;
}) {
  if (!curtain) return null;

  const animClass =
    curtain.phase === 'entering'
      ? 'animate-curtain-rise'
      : curtain.phase === 'exiting'
      ? 'animate-curtain-drop'
      : '';

  const showTitle = curtain.phase === 'holding';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9990] bg-ink text-canvas flex flex-col items-center justify-center px-6 pointer-events-auto ${animClass}`}
      style={{ willChange: 'transform' }}
    >
      <div
        className="text-center max-w-4xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          opacity: showTitle ? 1 : 0,
          transform: showTitle ? 'translateY(0px)' : 'translateY(14px)'
        }}
      >
        <span className="block font-sans text-[11px] uppercase tracking-[0.35em] text-canvas/55 mb-3">
          {curtain.subtitle}
        </span>
        <h2 className="font-editorial text-[11vw] sm:text-[7vw] lg:text-[5.5vw] leading-[0.88] tracking-[-0.02em] text-canvas">
          {curtain.title}
        </h2>
      </div>
    </div>
  );
}
