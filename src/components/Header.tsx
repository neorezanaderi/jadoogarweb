import { useEffect, useState } from 'react';
import { BRAND_INFO, HEADER_CONTENT } from '../data/content';

interface HeaderProps {
  readonly onNavigate: (href: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleLinkClick = (href: string): void => {
    setIsMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
          isScrolled || isMenuOpen
            ? 'border-b border-[#F2EDE4]/10 bg-[#0A0A0A]/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:h-20 md:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('#film')}
            className="whitespace-nowrap shrink-0 text-base font-medium tracking-wide text-[#F2EDE4] transition-colors duration-200 hover:text-[#C8A96A] focus-visible:outline-1 focus-visible:outline-[#C8A96A] md:text-lg"
          >
            {HEADER_CONTENT.wordmark}
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden items-center gap-8 text-sm font-light text-[#8A857C] md:flex"
          >
            {HEADER_CONTENT.navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                className="relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#F2EDE4] focus-visible:outline-1 focus-visible:outline-[#C8A96A]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single primary menu action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="editorial-menu-overlay"
              className="flex min-h-[40px] items-center gap-3 whitespace-nowrap shrink-0 border border-[#C8A96A]/35 px-4 py-1.5 text-xs font-light tracking-wide text-[#F2EDE4] transition-colors duration-200 hover:border-[#C8A96A] hover:text-[#C8A96A] focus-visible:outline-1 focus-visible:outline-[#C8A96A]"
            >
              <span>{isMenuOpen ? HEADER_CONTENT.menuCloseLabel : HEADER_CONTENT.menuOpenLabel}</span>
              <span
                aria-hidden="true"
                className={`h-px w-4 bg-[#C8A96A] transition-transform duration-300 ${
                  isMenuOpen ? 'rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen luxury editorial navigation overlay */}
      <div
        id="editorial-menu-overlay"
        role="dialog"
        aria-modal="true"
        aria-label={HEADER_CONTENT.menuOpenLabel}
        className={`fixed inset-0 z-30 flex flex-col justify-between bg-[#0A0A0A]/98 px-6 pt-28 pb-12 backdrop-blur-lg transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-16 md:pt-32 ${
          isMenuOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <nav aria-label="منوی تمام‌صفحه" className="flex flex-col gap-5">
            {HEADER_CONTENT.navItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                className="group flex items-baseline gap-5 text-right transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#C8A96A]"
              >
                <span className="font-latin text-xs tabular-nums tracking-[0.25em] text-[#C8A96A]">
                  {`0${idx + 1}`}
                </span>
                <span className="text-3xl font-light text-[#F2EDE4] transition-transform duration-300 group-hover:-translate-x-2 group-hover:text-[#C8A96A] md:text-5xl">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="max-w-sm border-t border-[#F2EDE4]/10 pt-6 md:border-t-0 md:pt-0">
            <span className="font-latin text-xs tracking-[0.28em] text-[#C8A96A]">
              {HEADER_CONTENT.latinMark}
            </span>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#8A857C]">
              {HEADER_CONTENT.drawerNote}
            </p>
            <button
              type="button"
              onClick={() => handleLinkClick('#invitation')}
              className="mt-6 inline-flex min-h-[44px] items-center border border-[#C8A96A]/60 px-6 py-2.5 text-sm font-light text-[#F2EDE4] transition-colors duration-200 hover:bg-[#C8A96A] hover:text-[#0A0A0A]"
            >
              {HEADER_CONTENT.primaryCta}
            </button>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#F2EDE4]/10 pt-6 text-xs text-[#8A857C]">
          <span>{BRAND_INFO.studioLine}</span>
          <span className="font-latin tracking-[0.2em]">{BRAND_INFO.domain}</span>
        </div>
      </div>
    </>
  );
}
