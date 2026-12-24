import { BRAND_LOGO_URL, COMPANY_INFO, NAV_ITEMS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#071130] via-[#0B1C54] to-[#0A2C4A] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-[#0022B0] via-[#0284C7] to-[#14B8A6]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand column with larger seal inside crisp white medallion */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-2 shrink-0 shadow-lg flex items-center justify-center">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Voyager Pharmaceuticals Pvt. Ltd. official company seal"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-[var(--font-display)] text-[19px] sm:text-[21px] font-extrabold text-white leading-tight">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-sm text-[#BAE6FD] mt-0.5">
                  {COMPANY_INFO.location}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
              {COMPANY_INFO.tagline} {COMPANY_INFO.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-[14px] font-bold text-[#99F6E4] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[16px] font-medium text-[#DCEBFF]">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="text-[13px] font-bold text-[#99F6E4] mb-4">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCEBFF]">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-[var(--font-mono)] tabular-nums hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.location}
                </a>
              </li>
              <li className="font-[var(--font-mono)] tabular-nums text-[#BAE6FD]">
                {COMPANY_INFO.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#CBD5E1]">
          <p>
            &copy; {COMPANY_INFO.year} {COMPANY_INFO.name} All rights reserved.
          </p>
          <p className="text-[15px] font-medium text-[#E6F2FF]">
            No products are sold directly through this website.
          </p>
        </div>
      </div>
    </footer>
  );
}
