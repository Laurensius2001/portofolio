import { useEffect, useState } from 'react';
import { PROFILE_INFO } from '../data/editorialPortfolioData';

type PreloaderPhase = 'idle' | 'launch' | 'clear' | 'exit' | 'done';

const SMOKE_PUFFS = [
  { x: 6, y: 92, size: 175, delay: 180, warm: true },
  { x: 15, y: 83, size: 215, delay: 400, warm: false },
  { x: 24, y: 74, size: 235, delay: 620, warm: true },
  { x: 33, y: 65, size: 255, delay: 850, warm: false },
  { x: 42, y: 56, size: 245, delay: 1080, warm: true },
  { x: 51, y: 47, size: 265, delay: 1320, warm: false },
  { x: 60, y: 38, size: 245, delay: 1560, warm: true },
  { x: 69, y: 29, size: 255, delay: 1800, warm: false },
  { x: 78, y: 20, size: 235, delay: 2050, warm: true },
  { x: 87, y: 11, size: 215, delay: 2300, warm: false },
  { x: 96, y: 2, size: 190, delay: 2550, warm: true }
];

export default function Preloader({ onFinish }: { onFinish?: () => void }) {
  const [phase, setPhase] = useState<PreloaderPhase>('idle');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('launch'), 150);
    const t2 = window.setTimeout(() => setPhase('clear'), 3450);
    const t3 = window.setTimeout(() => setPhase('exit'), 4100);
    const t4 = window.setTimeout(() => {
      setPhase('done');
      onFinish?.();
    }, 5050);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onFinish]);

  if (phase === 'done') return null;

  const isLaunched = phase === 'launch' || phase === 'clear' || phase === 'exit';
  const isCleared = phase === 'clear' || phase === 'exit';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-canvas overflow-hidden transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform:
          phase === 'exit'
            ? 'translate3d(0, -100%, 0)'
            : 'translate3d(0, 0, 0)'
      }}
    >
      {/* Revealed Editorial Title Behind the Rocket Smoke */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 select-none">
        <div
          className="relative text-center transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: isLaunched ? 1 : 0.15,
            transform: isCleared ? 'scale(1)' : 'scale(0.95)'
          }}
        >
          <span className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-muted mb-2 sm:mb-3">
            {PROFILE_INFO.tagline.id}
          </span>
          <h1 className="font-display font-extrabold text-[12.5vw] sm:text-[9vw] lg:text-[7.2vw] leading-[0.9] tracking-[-0.04em] uppercase text-ink">
            LORENS
            <br />
            ADONARA
          </h1>
        </div>
      </div>

      {/* Diagonal Smokey Cloud Veil Swept From Bottom-Left to Top-Right by Rocket */}
      <div
        className="fixed left-1/2 top-1/2 w-[260vmax] h-[260vmax] -ml-[130vmax] -mt-[130vmax] pointer-events-none"
        style={{
          background:
            'linear-gradient(45deg, rgba(242,240,235,0) 0%, rgba(232,229,222,0.88) 42%, rgba(226,222,213,0.98) 54%, rgba(242,240,235,0.99) 100%)',
          transform: isLaunched
            ? 'translate3d(125vmax, -125vmax, 0)'
            : 'translate3d(0px, 0px, 0)',
          opacity: isCleared ? 0 : 1,
          transition:
            'transform 3300ms cubic-bezier(0.25, 0.1, 0.25, 1), opacity 750ms ease',
          willChange: 'transform, opacity'
        }}
      />

      {/* Billowing Rocket Exhaust Smoke Puffs Along Diagonal Trajectory */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {isLaunched &&
          SMOKE_PUFFS.map((puff, idx) => (
            <div
              key={idx}
              className="animate-smoke-puff absolute rounded-full blur-xl"
              style={{
                left: `${puff.x}%`,
                top: `${puff.y}%`,
                width: `${puff.size}px`,
                height: `${puff.size}px`,
                marginLeft: `-${puff.size / 2}px`,
                marginTop: `-${puff.size / 2}px`,
                animationDelay: `${puff.delay}ms`,
                background: puff.warm
                  ? 'radial-gradient(circle, rgba(251,146,60,0.55) 0%, rgba(232,229,222,0.85) 45%, rgba(242,240,235,0) 75%)'
                  : 'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(214,210,200,0.85) 48%, rgba(242,240,235,0) 75%)'
              }}
            />
          ))}
      </div>

      {/* Businessman Rocket GIF Flying Smoothly From Bottom-Left to Top-Right */}
      <div
        className="fixed left-0 top-0 z-20 pointer-events-none select-none"
        style={{
          transform: isLaunched
            ? 'translate3d(112vw, -24vh, 0) rotate(-6deg)'
            : 'translate3d(-18vw, 108vh, 0) rotate(-6deg)',
          transition: 'transform 3300ms cubic-bezier(0.25, 0.1, 0.25, 1)',
          willChange: 'transform'
        }}
      >
        <img
          src="/businessman-rocket.gif"
          alt="Rocket Launch"
          className="w-40 sm:w-56 lg:w-64 h-auto block drop-shadow-[0_14px_24px_rgba(20,20,19,0.18)]"
        />
      </div>
    </div>
  );
}
