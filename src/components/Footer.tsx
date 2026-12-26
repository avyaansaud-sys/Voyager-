import { BRAND_LOGO_URL, COMPANY_INFO, NAV_ITEMS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#071130] via-[#0B1C54] to-[#0A2C4A] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-[#0022B0] via-[#0284C7] to-[#14B8A6]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand column with larger seal inside crisp white medallion */}
          <div className="md:col-span-6">
            <div className="flex flex-col sm:flex-row md:flex-col xl:flex-row items-start sm:items-center md:items-start xl:items-center gap-5 sm:gap-6">
              <div className="w-40 h-40 sm:w-44 sm:h-44 xl:w-56 xl:h-56 rounded-full bg-white p-2 shrink-0 ring-4 ring-[#60A5FA]/35 shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex items-center justify-center">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Voyager Pharmaceuticals Pvt. Ltd. official company seal"
                  className="w-full h-full object-contain contrast-[1.35] saturate-[1.4] brightness-[0.94] drop-shadow-[0_0_0.7px_rgba(0,34,176,0.75)]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-[var(--font-display)] font-black uppercase tracking-[0.025em] text-white leading-[1.08]">
                  <span className="block text-[32px] sm:text-[38px] lg:text-[42px] [-webkit-text-stroke:0.8px_#FFFFFF]">
                    Voyager
                  </span>
                  <span className="block text-[19px] sm:text-[22px] lg:text-[25px] mt-1 sm:whitespace-nowrap [-webkit-text-stroke:0.45px_#FFFFFF]">
                    Pharmaceuticals Pvt. Ltd.
                  </span>
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] max-w-md">
              {COMPANY_INFO.tagline} {COMPANY_INFO.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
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
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#CBD5E1]">
          <p>
            &copy; {COMPANY_INFO.year}{' '}
            <span className="uppercase">{COMPANY_INFO.name}</span> All rights
            reserved.
          </p>
          <p className="text-[15px] font-medium text-[#E6F2FF]">
            No products are sold directly through this website.
          </p>
        </div>
      </div>
    </footer>
  );
}
