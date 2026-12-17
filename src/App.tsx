import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Invitation } from './components/Invitation';
import { Preloader } from './components/Preloader';
import { ScrollFilm } from './components/ScrollFilm';
import { SelectedWork } from './components/SelectedWork';
import { useFramePreloader } from './hooks/useFramePreloader';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { framesRef, activeIndices, scene1Progress, isScene1Ready } =
    useFramePreloader(prefersReducedMotion);

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const handleLenisScroll = (): void => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleLenisScroll);

    const tick = (time: number): void => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let isDisposed = false;
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      void document.fonts.ready.then(() => {
        if (!isDisposed) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      isDisposed = true;
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const handleNavigate = useCallback(
    (href: string): void => {
      const targetId = href.replace(/^#/, '');
      const element = document.getElementById(targetId);
      if (!element) {
        return;
      }

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(element, { duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [prefersReducedMotion],
  );

  const handleScrollToFilmProgress = useCallback(
    (targetProgress: number, sectionElement: HTMLElement | null): void => {
      if (!sectionElement) {
        return;
      }
      const sectionTop = sectionElement.offsetTop;
      const scrollableDistance = Math.max(0, sectionElement.offsetHeight - window.innerHeight);
      const targetY = sectionTop + scrollableDistance * targetProgress;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(targetY, { duration: 1.4 });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [prefersReducedMotion],
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[#0A0A0A] text-[#F2EDE4]">
      <Preloader progress={scene1Progress} isReady={isScene1Ready} />

      <Header onNavigate={handleNavigate} />

      <main>
        <ScrollFilm
          framesRef={framesRef}
          activeIndices={activeIndices}
          prefersReducedMotion={prefersReducedMotion}
          onScrollToProgress={handleScrollToFilmProgress}
        />

        <SelectedWork prefersReducedMotion={prefersReducedMotion} />

        <Invitation />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
