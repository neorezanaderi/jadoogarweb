import { useEffect, useState } from 'react';
import { PRELOADER_CONTENT } from '../data/content';

interface PreloaderProps {
  readonly progress: number;
  readonly isReady: boolean;
}

export function Preloader({ progress, isReady }: PreloaderProps) {
  const [isMounted, setIsMounted] = useState<boolean>(true);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const enterExitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 240);

    const unmountTimer = window.setTimeout(() => {
      setIsMounted(false);
    }, 980);

    return () => {
      window.clearTimeout(enterExitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [isReady]);

  if (!isMounted) {
    return null;
  }

  const percent = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={PRELOADER_CONTENT.loadingLabel}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] px-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting ? 'pointer-events-none opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="flex w-full max-w-xs flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-latin text-lg md:text-xl font-normal tracking-[0.34em] text-[#F2EDE4]">
            {PRELOADER_CONTENT.wordmark}
          </span>
          <span className="text-xs font-light tracking-wider text-[#8A857C]">
            {PRELOADER_CONTENT.persianSub}
          </span>
        </div>

        <div className="relative h-px w-full overflow-hidden bg-[#F2EDE4]/15">
          <div
            className="h-full w-full origin-left bg-[#C8A96A] transition-transform duration-300 ease-out will-change-transform"
            style={{ transform: `scaleX(${Math.max(0.04, progress)})` }}
          />
        </div>

        <div className="flex w-full items-center justify-between text-[11px] text-[#8A857C]">
          <span>{PRELOADER_CONTENT.loadingLabel}</span>
          <span className="font-latin tabular-nums tracking-widest text-[#C8A96A]">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
