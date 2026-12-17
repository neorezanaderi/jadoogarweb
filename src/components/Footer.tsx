import { FOOTER_CONTENT, HEADER_CONTENT } from '../data/content';

interface FooterProps {
  readonly onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#F2EDE4]/10 bg-[#0A0A0A] py-14 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline gap-4">
              <span className="text-lg font-light text-[#F2EDE4]">
                {FOOTER_CONTENT.persianBrand}
              </span>
              <span className="font-latin text-xs tracking-[0.25em] text-[#C8A96A]">
                {FOOTER_CONTENT.latinBrand}
              </span>
            </div>
            <span className="text-xs font-light text-[#8A857C]">
              {FOOTER_CONTENT.tagline}
            </span>
          </div>

          <nav aria-label="لینک‌های فوتر" className="flex flex-wrap items-center gap-6 text-xs text-[#8A857C]">
            {HEADER_CONTENT.navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.href)}
                className="whitespace-nowrap py-1 transition-colors duration-200 hover:text-[#F2EDE4]"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-[#F2EDE4]/10 pt-6 text-xs font-light text-[#8A857C] sm:flex-row sm:items-center">
          <span>{FOOTER_CONTENT.copyright}</span>
          <span className="font-latin tracking-[0.22em] text-[#8A857C]">
            {FOOTER_CONTENT.domain}
          </span>
        </div>
      </div>
    </footer>
  );
}
