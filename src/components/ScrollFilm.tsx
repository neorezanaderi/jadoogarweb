import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FILM_BEATS,
  FILM_CHAPTERS,
  FILM_UI_LABELS,
  type FilmBeat,
} from '../data/content';
import { TOTAL_FRAME_COUNT, getLastFrameUrl, type SceneId } from '../data/frames';

gsap.registerPlugin(ScrollTrigger);

interface ScrollFilmProps {
  readonly framesRef: React.RefObject<Array<HTMLImageElement | null>>;
  readonly activeIndices: ReadonlyArray<number>;
  readonly prefersReducedMotion: boolean;
  readonly onScrollToProgress: (targetProgress: number, sectionElement: HTMLElement | null) => void;
}

interface BeatStyleResult {
  readonly opacity: number;
  readonly translateY: number;
  readonly clipBottom: number;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function computeBeatVisualState(progress: number, beat: FilmBeat): BeatStyleResult {
  // Beat 0 starts visible right at scroll = 0
  if (beat.enterAt === 0 && progress <= beat.peakEnd) {
    return { opacity: 1, translateY: 0, clipBottom: 0 };
  }

  if (progress < beat.enterAt || (beat.exitAt < 1 && progress > beat.exitAt)) {
    return { opacity: 0, translateY: 28, clipBottom: 100 };
  }

  if (progress >= beat.enterAt && progress < beat.peakStart) {
    const t = clamp01((progress - beat.enterAt) / Math.max(0.0001, beat.peakStart - beat.enterAt));
    const eased = 1 - Math.pow(1 - t, 3);
    return {
      opacity: eased,
      translateY: (1 - eased) * 28,
      clipBottom: (1 - eased) * 100,
    };
  }

  if (progress >= beat.peakStart && progress <= beat.peakEnd) {
    return { opacity: 1, translateY: 0, clipBottom: 0 };
  }

  if (beat.exitAt === 1) {
    return { opacity: 1, translateY: 0, clipBottom: 0 };
  }

  const exitT = clamp01((progress - beat.peakEnd) / Math.max(0.0001, beat.exitAt - beat.peakEnd));
  const exitEased = exitT * exitT;
  return {
    opacity: 1 - exitEased,
    translateY: -exitEased * 22,
    clipBottom: exitEased * 100,
  };
}

function drawAtmosphericFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
): void {
  ctx.fillStyle = '#0A0A0A';
  ctx.fillRect(0, 0, width, height);

  const centerX = width * (0.52 - progress * 0.08);
  const centerY = height * (0.48 + Math.sin(progress * Math.PI) * 0.06);
  const radius = Math.max(width, height) * 0.52;

  const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
  glow.addColorStop(0, 'rgba(200, 169, 106, 0.11)');
  glow.addColorStop(0.45, 'rgba(200, 169, 106, 0.03)');
  glow.addColorStop(1, 'rgba(10, 10, 10, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const horizonY = Math.round(height * 0.62);
  ctx.strokeStyle = 'rgba(200, 169, 106, 0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.12, horizonY);
  ctx.lineTo(width * 0.88, horizonY);
  ctx.stroke();
}

function drawCoverFitImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
): void {
  const imgWidth = img.naturalWidth;
  const imgHeight = img.naturalHeight;
  if (imgWidth <= 0 || imgHeight <= 0) {
    return;
  }

  const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
  const drawWidth = imgWidth * scale;
  const drawHeight = imgHeight * scale;
  const offsetX = (canvasWidth - drawWidth) * 0.5;
  const offsetY = (canvasHeight - drawHeight) * 0.5;

  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

interface StaticReducedSceneCardProps {
  readonly sceneId: SceneId;
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly latinTag: string;
}

function StaticReducedSceneCard({
  sceneId,
  number,
  title,
  subtitle,
  latinTag,
}: StaticReducedSceneCardProps) {
  const [imageError, setImageError] = useState<boolean>(false);
  const src = getLastFrameUrl(sceneId);

  return (
    <article className="relative min-h-[75vh] w-full overflow-hidden border-t border-[#F2EDE4]/10 bg-[#0A0A0A]">
      {!imageError ? (
        <img
          src={src}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(200,169,106,0.12),rgba(10,10,10,0.98)_65%)]"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-[#0A0A0A]/60"
      />
      <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-end px-6 py-16 md:px-12 md:py-24">
        <div className="mb-6 flex items-center gap-4 text-xs text-[#C8A96A]">
          <span className="font-latin tabular-nums tracking-[0.25em]">{number}</span>
          <span className="h-px w-10 bg-[#C8A96A]/50" aria-hidden="true" />
          <span className="font-latin tracking-[0.2em] text-[#8A857C]">{latinTag}</span>
        </div>
        <h2 className="text-balance text-4xl font-light tracking-tight text-[#F2EDE4] md:text-6xl lg:text-7xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg font-light leading-relaxed text-[#F2EDE4]/85 md:text-2xl">
          {subtitle}
        </p>
      </div>
    </article>
  );
}

export function ScrollFilm({
  framesRef,
  activeIndices,
  prefersReducedMotion,
  onScrollToProgress,
}: ScrollFilmProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollPromptRef = useRef<HTMLDivElement | null>(null);
  const beatContainerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const chapterButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const targetProgressRef = useRef<number>(0);
  const targetGlobalFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const lastValidImageRef = useRef<HTMLImageElement | null>(null);
  const needsCanvasRedrawRef = useRef<boolean>(true);
  const canvasSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  const applyOverlaysForProgress = useCallback((progress: number): void => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${clamp01(progress)})`;
    }

    if (scrollPromptRef.current) {
      const promptOpacity = clamp01(1 - progress / 0.06);
      scrollPromptRef.current.style.opacity = String(promptOpacity);
      scrollPromptRef.current.style.transform = `translate3d(0, ${(1 - promptOpacity) * 12}px, 0)`;
    }

    FILM_BEATS.forEach((beat, index) => {
      const el = beatContainerRefs.current[index];
      if (!el) {
        return;
      }
      const state = computeBeatVisualState(progress, beat);
      el.style.opacity = String(state.opacity);
      el.style.transform = `translate3d(0, ${state.translateY}px, 0)`;
      el.style.clipPath = `inset(0% 0% ${state.clipBottom}% 0%)`;
    });

    const activeChapterIndex = progress < 0.3333 ? 0 : progress < 0.6666 ? 1 : 2;
    chapterButtonRefs.current.forEach((btn, index) => {
      if (!btn) {
        return;
      }
      if (index === activeChapterIndex) {
        btn.setAttribute('data-active', 'true');
      } else {
        btn.removeAttribute('data-active');
      }
    });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) {
      return;
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      return;
    }

    const syncCanvasDimensions = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const clientWidth = canvas.clientWidth || window.innerWidth;
      const clientHeight = canvas.clientHeight || window.innerHeight;
      const nextWidth = Math.max(1, Math.round(clientWidth * dpr));
      const nextHeight = Math.max(1, Math.round(clientHeight * dpr));

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        canvasSizeRef.current = { width: nextWidth, height: nextHeight };
        needsCanvasRedrawRef.current = true;
      }
    };

    syncCanvasDimensions();
    window.addEventListener('resize', syncCanvasDimensions, { passive: true });

    let rafId = 0;

    const renderLoop = (): void => {
      const targetFrame = targetGlobalFrameRef.current;
      const frames = framesRef.current;
      const candidateImg = frames ? frames[targetFrame] : null;
      const isCandidateReady =
        candidateImg !== null &&
        candidateImg !== undefined &&
        candidateImg.complete &&
        candidateImg.naturalWidth > 0;

      if (isCandidateReady) {
        lastValidImageRef.current = candidateImg;
      }

      if (needsCanvasRedrawRef.current || lastDrawnFrameRef.current !== targetFrame) {
        const { width, height } = canvasSizeRef.current;
        if (width > 0 && height > 0) {
          const imageToDraw = isCandidateReady ? candidateImg : lastValidImageRef.current;
          if (imageToDraw && imageToDraw.naturalWidth > 0) {
            drawCoverFitImage(ctx, imageToDraw, width, height);
          } else {
            drawAtmosphericFallback(ctx, width, height, targetProgressRef.current);
          }
          lastDrawnFrameRef.current = targetFrame;
          needsCanvasRedrawRef.current = false;
        }
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    const gsapCtx = gsap.context(() => {
      applyOverlaysForProgress(0);

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const progress = clamp01(self.progress);
          targetProgressRef.current = progress;

          const count = activeIndices.length;
          if (count > 0) {
            const listIndex = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));
            const globalIndex = activeIndices[listIndex] ?? 0;
            targetGlobalFrameRef.current = Math.min(TOTAL_FRAME_COUNT - 1, Math.max(0, globalIndex));
          }

          if (!lastValidImageRef.current) {
            needsCanvasRedrawRef.current = true;
          }

          applyOverlaysForProgress(progress);
        },
      });
    }, section);

    return () => {
      window.removeEventListener('resize', syncCanvasDimensions);
      window.cancelAnimationFrame(rafId);
      gsapCtx.revert();
    };
  }, [activeIndices, applyOverlaysForProgress, framesRef, prefersReducedMotion]);

  if (prefersReducedMotion) {
    const introBeat = FILM_BEATS[0];
    const chapterBeats = FILM_BEATS.slice(1);

    return (
      <section id="film" ref={sectionRef} className="relative w-full bg-[#0A0A0A]">
        <div className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-6 pt-28 pb-16 text-center md:px-12">
          <span className="font-latin text-xs tracking-[0.28em] text-[#C8A96A]">
            {introBeat.latinTag}
          </span>
          <h1 className="mt-5 text-balance text-5xl font-light tracking-tight text-[#F2EDE4] md:text-7xl lg:text-8xl">
            {introBeat.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl font-light text-[#F2EDE4]/85 md:text-3xl">
            {introBeat.subtitle}
          </p>
        </div>

        {chapterBeats.map((beat, idx) => (
          <StaticReducedSceneCard
            key={beat.id}
            sceneId={beat.sceneId}
            number={FILM_CHAPTERS[idx]?.number ?? `0${idx + 1}`}
            title={beat.title}
            subtitle={beat.subtitle}
            latinTag={beat.latinTag}
          />
        ))}
      </section>
    );
  }

  return (
    <section
      id="film"
      ref={sectionRef}
      className="relative h-[900vh] w-full bg-[#0A0A0A]"
      aria-label={FILM_BEATS[0].title}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0A0A0A]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full"
          aria-hidden="true"
        />

        {/* Measured contrast scrim so editorial ivory copy stays legible across all frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/25 to-[#0A0A0A]/50"
        />

        {/* Side chapter progress rail (01 / 02 / 03) */}
        <aside
          aria-label="فصول فیلم استودیو"
          className="absolute left-4 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-4 md:left-10"
        >
          <div className="flex flex-col items-center gap-3">
            {FILM_CHAPTERS.map((chapter, index) => (
              <button
                key={chapter.id}
                ref={(el) => {
                  chapterButtonRefs.current[index] = el;
                }}
                type="button"
                onClick={() => onScrollToProgress(chapter.scrollProgressTarget, sectionRef.current)}
                className="group flex min-h-[36px] min-w-[36px] items-center justify-center gap-2 text-[#8A857C] transition-colors duration-200 hover:text-[#F2EDE4] focus-visible:outline-1 focus-visible:outline-[#C8A96A] data-[active=true]:text-[#C8A96A]"
                aria-label={`${chapter.number} - ${chapter.label}`}
              >
                <span className="font-latin text-xs tabular-nums tracking-[0.2em]">
                  {chapter.number}
                </span>
                <span className="hidden text-[11px] font-light opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:inline">
                  {chapter.label}
                </span>
              </button>
            ))}
          </div>

          <div className="relative h-28 w-px overflow-hidden bg-[#F2EDE4]/15 md:h-40">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top bg-[#C8A96A] will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>
        </aside>

        {/* Timed editorial text beats with masked line reveals */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-16">
          {FILM_BEATS.map((beat, index) => {
            const isCentered = beat.alignment === 'center';
            const HeadingTag = index === 0 ? 'h1' : 'h2';

            return (
              <div
                key={beat.id}
                ref={(el) => {
                  beatContainerRefs.current[index] = el;
                }}
                className={`absolute inset-x-6 flex flex-col will-change-[transform,opacity,clip-path] md:inset-x-16 ${
                  isCentered
                    ? 'items-center text-center'
                    : 'bottom-16 items-start text-right md:bottom-24'
                }`}
                style={{
                  opacity: index === 0 ? 1 : 0,
                  transform: index === 0 ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
                  clipPath: index === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
                }}
              >
                <div className="overflow-hidden">
                  <span className="font-latin block text-[11px] tracking-[0.28em] text-[#C8A96A] md:text-xs">
                    {beat.latinTag}
                  </span>
                </div>

                <div className="mt-4 overflow-hidden">
                  <HeadingTag
                    className={`text-balance font-light leading-[1.12] tracking-tight text-[#F2EDE4] ${
                      isCentered
                        ? 'text-5xl sm:text-6xl md:text-8xl'
                        : 'text-4xl sm:text-5xl md:text-7xl'
                    }`}
                  >
                    {beat.title}
                  </HeadingTag>
                </div>

                <div
                  aria-hidden="true"
                  className={`my-5 h-px bg-[#C8A96A]/60 ${isCentered ? 'w-16' : 'w-14'}`}
                />

                <div className="overflow-hidden">
                  <p
                    className={`text-balance font-light leading-relaxed text-[#F2EDE4]/90 ${
                      isCentered
                        ? 'max-w-xl text-xl sm:text-2xl md:text-3xl'
                        : 'max-w-xl text-lg sm:text-xl md:text-2xl'
                    }`}
                  >
                    {beat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal scroll cue at progress = 0 */}
        <div
          ref={scrollPromptRef}
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 will-change-[transform,opacity]"
        >
          <span className="text-xs font-light tracking-wide text-[#8A857C]">
            {FILM_UI_LABELS.scrollPrompt}
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-[#C8A96A] to-transparent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
