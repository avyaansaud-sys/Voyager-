import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL, COMPANY_INFO, NAV_ITEMS } from '../data/siteData';

interface NavbarProps {
  onNavigateToContact: (topic?: string) => void;
}

export function Navbar({ onNavigateToContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onNavigateToContact();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#D5E1F5] shadow-[0_2px_16px_rgba(0,34,176,0.06)]">
      {/* Subtle brand color ribbon */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0022B0] via-[#0284C7] to-[#0D9488]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[108px] sm:h-[128px] md:h-[148px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Larger official seal & uppercase full company name */}
        <a
          href="#home"
          className="flex items-center gap-3 sm:gap-4 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-lg py-1 min-w-0"
          aria-label={COMPANY_INFO.name}
        >
          <img
            src={BRAND_LOGO_URL}
            alt="Voyager Pharmaceuticals Pvt. Ltd. official seal"
            className="h-[92px] w-[92px] sm:h-[112px] sm:w-[112px] md:h-[132px] md:w-[132px] object-contain mix-blend-multiply shrink-0 contrast-[1.35] saturate-[1.4] brightness-[0.94] drop-shadow-[0_0_0.6px_rgba(0,34,176,0.75)]"
          />
          <span className="font-[var(--font-display)] font-black uppercase tracking-[0.025em] leading-[1.06] text-[#001D99]">
            <span className="block text-[24px] sm:text-[30px] lg:text-[34px] xl:text-[42px] [-webkit-text-stroke:0.8px_#001D99]">
              Voyager
            </span>
            <span className="block text-[12px] sm:text-[15px] lg:text-[16px] xl:text-[20px] mt-0.5 whitespace-nowrap [-webkit-text-stroke:0.45px_#001D99]">
              Pharmaceuticals Pvt. Ltd.
            </span>
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] xl:text-[16px] font-semibold text-[#1E293B] hover:text-[#0022B0] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#0022B0] after:to-[#0284C7] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0022B0] to-[#0277BD] hover:from-[#00198A] hover:to-[#01609C] transition-all rounded-lg whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(0,34,176,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0022B0] hover:bg-[#EEF3FF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-white border-t border-[#D5E1F5] px-6 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EEF3FF]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 text-[17px] font-semibold text-[#0B1528] hover:text-[#0022B0] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-4 w-full py-3 px-4 text-sm font-semibold text-white bg-gradient-to-r from-[#0022B0] to-[#0277BD] hover:from-[#00198A] hover:to-[#01609C] rounded-lg transition-colors cursor-pointer"
          >
            Get in Touch
          </button>
        </div>
      )}
    </header>
  );
}
