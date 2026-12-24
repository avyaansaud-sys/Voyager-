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
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#DFE6F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-md py-1"
          aria-label={COMPANY_INFO.name}
        >
          <img
            src={BRAND_LOGO_URL}
            alt="Voyager Pharmaceuticals official seal"
            className="h-9 w-9 object-contain mix-blend-multiply shrink-0"
          />
          <span className="font-[var(--font-display)] text-[17px] font-bold tracking-[-0.02em] text-[#0B1528]">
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
              className="text-sm font-medium text-[#334155] hover:text-[#0022B0] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0022B0] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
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
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#0022B0] hover:bg-[#00198A] transition-colors rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1528] hover:bg-[#F4F7FB] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-white border-t border-[#DFE6F0] px-6 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EEF2F7]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 text-[15px] font-medium text-[#0B1528] hover:text-[#0022B0] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-4 w-full py-3 px-4 text-sm font-medium text-white bg-[#0022B0] hover:bg-[#00198A] rounded-lg transition-colors cursor-pointer"
          >
            Get in Touch
          </button>
        </div>
      )}
    </header>
  );
}
