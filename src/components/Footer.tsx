import { BRAND_LOGO_URL, COMPANY_INFO, NAV_ITEMS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#DFE6F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_LOGO_URL}
                alt="Voyager Pharmaceuticals Pvt. Ltd. official company seal"
                className="w-14 h-14 object-contain shrink-0 mix-blend-multiply"
              />
              <div>
                <p className="font-[var(--font-display)] text-[17px] font-bold text-[#0B1528] leading-tight">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-sm text-[#5B6B82] mt-0.5">
                  {COMPANY_INFO.location}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#334155] max-w-sm">
              {COMPANY_INFO.tagline} {COMPANY_INFO.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#0B1528] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5B6B82]">
              <li>
                <a href="#home" className="hover:text-[#0022B0] transition-colors">
                  Home
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#0022B0] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="text-[13px] font-semibold text-[#0B1528] mb-4">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#334155]">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-[var(--font-mono)] tabular-nums hover:text-[#0022B0] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-[#0022B0] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0022B0] transition-colors"
                >
                  {COMPANY_INFO.location}
                </a>
              </li>
              <li className="font-[var(--font-mono)] tabular-nums text-[#5B6B82]">
                {COMPANY_INFO.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#EEF2F7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5B6B82]">
          <p>
            &copy; {COMPANY_INFO.year} {COMPANY_INFO.name} All rights reserved.
          </p>
          <p>No products are sold directly through this website.</p>
        </div>
      </div>
    </footer>
  );
}
