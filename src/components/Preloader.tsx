import { useEffect, useState } from 'react';

type PreloaderPhase = 'pushing' | 'clear' | 'exit' | 'done';

export default function Preloader({ onFinish }: { onFinish?: () => void }) {
  const [phase, setPhase] = useState<PreloaderPhase>('pushing');

  useEffect(() => {
    // 7.8s push with effort pause near right edge and smooth exit
    const tClear = window.setTimeout(() => setPhase('clear'), 7850);
    // Hold revealed LORENS ADONARA briefly, then slide preloader up
    const tExit = window.setTimeout(() => setPhase('exit'), 8400);
    // Finish & trigger language selector modal
    const tDone = window.setTimeout(() => {
      setPhase('done');
      onFinish?.();
    }, 9300);

    return () => {
      window.clearTimeout(tClear);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [onFinish]);

  if (phase === 'done') return null;

  const isCleared = phase === 'clear' || phase === 'exit';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-canvas overflow-hidden transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform:
          phase === 'exit'
            ? 'translate3d(0, -100%, 0)'
            : 'translate3d(0, 0, 0)'
      }}
    >
      {/* Revealed Editorial Title Behind the Pushing Curtain */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 select-none">
        <div
          className="relative text-center transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isCleared ? 'scale(1)' : 'scale(0.97)'
          }}
        >
          <h1 className="font-preloader font-bold text-[10.5vw] sm:text-[7.5vw] lg:text-[5.5vw] leading-[0.9] tracking-[0.01em] uppercase text-ink">
            WELCOME TO
            <br />
            MY PORTFOLIO
          </h1>
        </div>
      </div>

      {/* Deep Obsidian Curtain + Attached Pushing Character GIF */}
      <div
        className="animate-curtain-push fixed top-0 bottom-0 left-0 w-screen bg-ink z-20 pointer-events-none select-none"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/preloader-push.gif"
          alt="Loading intro"
          className="animate-boy-strain absolute right-full -mr-[2px] top-1/2 -translate-y-[44%] h-[38vh] sm:h-[48vh] lg:h-[58vh] w-auto max-w-none block pointer-events-none select-none"
        />
      </div>
    </div>
  );
}
