import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_SECTION_CONTENT, type WorkProject } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkProps {
  readonly prefersReducedMotion: boolean;
}

interface WorkImageProps {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly index: string;
  readonly className?: string;
}

function WorkImage({ src, alt, title, index, className = '' }: WorkImageProps) {
  const [hasError, setHasError] = useState<boolean>(false);

  if (hasError) {
    return (
      <div
        aria-label={alt}
        className={`flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_35%_35%,rgba(200,169,106,0.16),rgba(17,17,16,1)_75%)] p-6 ${className}`}
      >
        <span className="font-latin text-xs tabular-nums tracking-[0.25em] text-[#C8A96A]">
          {index}
        </span>
        <span className="text-lg font-light text-[#F2EDE4]/80">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function SelectedWork({ prefersReducedMotion }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [activeProject, setActiveProject] = useState<WorkProject | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const section = sectionRef.current;
    const pinWrapper = pinWrapperRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !pinWrapper || !viewport || !track) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollDistance = (): number => {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      };

      const tween = gsap.to(track, {
        // In RTL flex layout, items overflow toward the left; positive X shifts them rightward into view
        x: () => getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: pinWrapper,
          start: 'top top',
          end: () => `+=${Math.max(600, getScrollDistance())}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!activeProject) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const scrollMobileTrack = (direction: 'prev' | 'next'): void => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const step = viewport.clientWidth * 0.82;
    // In RTL horizontal scroll, scrolling toward earlier items is positive, next items is negative
    viewport.scrollBy({
      left: direction === 'next' ? -step : step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-t border-[#F2EDE4]/10 bg-[#0A0A0A]"
    >
      <div
        ref={pinWrapperRef}
        className="flex min-h-screen flex-col justify-center overflow-hidden py-20 md:py-24"
      >
        {/* Section header */}
        <div className="mx-auto mb-10 flex w-full max-w-7xl flex-col gap-4 px-6 md:mb-14 md:flex-row md:items-end md:justify-between md:px-12">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#C8A96A]">
              <span className="h-px w-8 bg-[#C8A96A]/60" aria-hidden="true" />
              <span>{WORK_SECTION_CONTENT.kicker}</span>
            </div>
            <h2 className="mt-3 text-balance text-4xl font-light tracking-tight text-[#F2EDE4] md:text-6xl">
              {WORK_SECTION_CONTENT.heading}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="max-w-md text-sm font-light leading-relaxed text-[#8A857C] md:text-base">
              {WORK_SECTION_CONTENT.subheading}
            </p>

            {/* Touch-friendly horizontal controls on mobile or reduced motion */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollMobileTrack('prev')}
                aria-label="پروژه قبلی"
                className="flex h-11 w-11 items-center justify-center border border-[#F2EDE4]/15 text-sm text-[#F2EDE4] transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
              >
                →
              </button>
              <button
                type="button"
                onClick={() => scrollMobileTrack('next')}
                aria-label="پروژه بعدی"
                className="flex h-11 w-11 items-center justify-center border border-[#F2EDE4]/15 text-sm text-[#F2EDE4] transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
              >
                ←
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal track viewport */}
        <div
          ref={viewportRef}
          className={`w-full ${
            prefersReducedMotion
              ? 'overflow-x-auto snap-x snap-mandatory'
              : 'overflow-x-auto snap-x snap-mandatory md:overflow-hidden'
          }`}
        >
          <div
            ref={trackRef}
            className="flex w-max flex-nowrap gap-6 px-6 pb-4 will-change-transform md:gap-12 md:px-12 md:pb-0"
          >
            {WORK_SECTION_CONTENT.projects.map((project) => (
              <article
                key={project.id}
                className="group flex w-[84vw] shrink-0 snap-center flex-col sm:w-[68vw] md:w-[46vw] lg:w-[38vw]"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="flex w-full flex-col text-right focus-visible:outline-1 focus-visible:outline-[#C8A96A]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#F2EDE4]/10 bg-[#111110]">
                    <WorkImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      title={project.title}
                      index={project.index}
                      className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-25"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between border-b border-[#F2EDE4]/10 pb-3 text-xs text-[#8A857C]">
                    <div className="flex items-center gap-3">
                      <span className="font-latin tabular-nums tracking-[0.2em] text-[#C8A96A]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.discipline}</span>
                    </div>
                    <span className="text-[#C8A96A] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {WORK_SECTION_CONTENT.viewDetailHint}
                    </span>
                  </div>

                  <h3 className="mt-4 text-balance text-2xl font-light text-[#F2EDE4] transition-colors duration-200 group-hover:text-[#C8A96A] md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-[#8A857C]">
                    {project.summary}
                  </p>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Project Detail Lightbox */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/92 p-4 backdrop-blur-md md:p-10"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden border border-[#F2EDE4]/15 bg-[#0A0A0A] lg:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-[#111110] lg:col-span-7 lg:aspect-auto lg:min-h-[460px]">
              <WorkImage
                src={activeProject.imageUrl}
                alt={activeProject.imageAlt}
                title={activeProject.title}
                index={activeProject.index}
              />
            </div>

            <div className="flex flex-col justify-between p-6 md:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#F2EDE4]/10 pb-4">
                  <div className="flex items-center gap-3 text-xs text-[#8A857C]">
                    <span className="font-latin tabular-nums tracking-[0.2em] text-[#C8A96A]">
                      {activeProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.discipline}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label={WORK_SECTION_CONTENT.closeModalLabel}
                    className="flex min-h-[40px] items-center border border-[#F2EDE4]/15 px-3 py-1.5 text-xs text-[#F2EDE4] transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
                  >
                    {WORK_SECTION_CONTENT.closeModalLabel}
                  </button>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-6 text-balance text-2xl font-light text-[#F2EDE4] md:text-3xl"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm font-light leading-relaxed text-[#F2EDE4]/85 md:text-base">
                  {activeProject.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-[#F2EDE4]/10 pt-5">
                <p className="text-xs font-light leading-relaxed text-[#8A857C]">
                  {activeProject.scope}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
