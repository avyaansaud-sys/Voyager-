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

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[76px] md:h-[90px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Larger official seal & larger brand wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 sm:gap-4 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-lg py-1"
          aria-label={COMPANY_INFO.name}
        >
          <img
            src={BRAND_LOGO_URL}
            alt="Voyager Pharmaceuticals official seal"
            className="h-14 w-14 sm:h-[68px] sm:w-[68px] md:h-[74px] md:w-[74px] object-contain mix-blend-multiply shrink-0"
          />
          <span className="font-[var(--font-display)] text-[19px] sm:text-[22px] lg:text-[25px] font-extrabold tracking-[-0.025em] text-[#0022B0]">
            {COMPANY_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[16px] lg:text-[17px] font-semibold text-[#1E293B] hover:text-[#0022B0] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#0022B0] after:to-[#0284C7] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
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
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0022B0] to-[#0277BD] hover:from-[#00198A] hover:to-[#01609C] transition-all rounded-lg whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(0,34,176,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0022B0] hover:bg-[#EEF3FF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-white border-t border-[#D5E1F5] px-6 py-4"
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
