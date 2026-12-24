import { ArrowRight } from 'lucide-react';
import { BRAND_LOGO_URL, COMPANY_INFO, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface InstitutionalSectionProps {
  onInquire: (topic: string) => void;
}

export function InstitutionalSection({ onInquire }: InstitutionalSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#07164D] via-[#0022B0] to-[#0E7490] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/3 h-80 w-80 rounded-full bg-[#2DD4BF]/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-7">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-2 shrink-0 shadow-[0_8px_24px_rgba(7,22,77,0.35)] flex items-center justify-center">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Voyager Pharmaceuticals seal"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-[var(--font-display)] text-[18px] sm:text-[20px] font-bold text-white">
                  {COMPANY_INFO.shortName}
                </p>
                <p className="text-[13px] font-medium text-[#BAE6FD]">
                  Institutional Medical Supply
                </p>
              </div>
            </div>

            <h2 className="font-[var(--font-display)] text-[clamp(1.9rem,3.3vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white max-w-xl">
              Medical supplies for healthcare institutions.
            </h2>

            <p className="mt-5 text-[16px] leading-[1.7] text-[#E6F2FF] max-w-[54ch]">
              From our base in Chhetrapati, Kathmandu, we support hospitals,
              clinics, and healthcare institutions across Nepal with specialty
              medicines and consolidated institutional supply inquiries. Share
              your list of requirements so our team can discuss availability and
              supply arrangements clearly.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onInquire('Institutional Medicine Supply')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-[#0022B0] bg-white hover:bg-[#E0F2FE] transition-colors rounded-lg whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(7,22,77,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0022B0]"
              >
                Discuss Institutional Supply
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-white/25 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#DCEEFF]">
              <span>Hospitals &amp; clinics</span>
              <span aria-hidden="true">·</span>
              <span>Healthcare institutions across Nepal</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.location}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-[#0B2266] ring-4 ring-white/20 shadow-[0_20px_50px_rgba(7,22,77,0.4)] h-[300px] sm:h-[380px] lg:h-full lg:min-h-[420px]">
              <SafeImage
                src={IMAGES.institutionalSupply}
                alt="Hospital procurement coordinator reviewing medical supply inventory at a clean desk"
                fallbackTitle="Institutional Supply Coordination"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
