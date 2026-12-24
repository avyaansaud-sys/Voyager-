import { ArrowRight } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  COMMITMENT_PILLARS,
  COMPANY_INFO,
  IMAGES,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigateToContact: (topic?: string) => void;
}

const PILLAR_THEMES = [
  {
    card: 'bg-[#EEF3FF] border-[#C6D6FB]',
    topBar: 'bg-[#0022B0]',
    index: 'text-[#0022B0]',
    title: 'text-[#0B1F66]',
  },
  {
    card: 'bg-[#E9F6FC] border-[#B6DEF2]',
    topBar: 'bg-[#0284C7]',
    index: 'text-[#0369A1]',
    title: 'text-[#0B3C5D]',
  },
  {
    card: 'bg-[#E7F7F4] border-[#B0E2DA]',
    topBar: 'bg-[#0D9488]',
    index: 'text-[#0F766E]',
    title: 'text-[#0B4A45]',
  },
  {
    card: 'bg-[#F2EEFF] border-[#D0C6FA]',
    topBar: 'bg-[#4F46E5]',
    index: 'text-[#4338CA]',
    title: 'text-[#281E78]',
  },
];

export function HeroSection({ onNavigateToContact }: HeroSectionProps) {
  return (
    <section id="home" className="bg-white">
      {/* Vibrant colorful gradient banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#07164D] via-[#0022B0] to-[#0284C7]">
        {/* Soft luminous ambient accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#14B8A6]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#38BDF8]/20 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-12 lg:pt-16 pb-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-4">
              {/* Prominent seal & larger brand lockup in hero banner */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-2 shadow-[0_8px_28px_rgba(7,22,77,0.35)] shrink-0 flex items-center justify-center">
                  <img
                    src={BRAND_LOGO_URL}
                    alt="Voyager Pharmaceuticals Pvt. Ltd. official seal"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-[var(--font-display)] text-[19px] sm:text-[23px] font-extrabold text-white tracking-[-0.02em] leading-tight">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-[13px] sm:text-sm text-[#CBE7FF] mt-0.5">
                    {COMPANY_INFO.location}
                  </p>
                </div>
              </div>

              <h1 className="font-[var(--font-display)] text-[clamp(2.3rem,4.2vw,3.65rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white max-w-xl">
                Institutional Medical Supply in Nepal.
              </h1>

              <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.68] text-[#E6F0FF] max-w-[54ch]">
                Supplying specialty medicines—critical care, anesthesia, higher
                antibiotics, IV fluids, respiratory, anticancer, and LMW
                Heparin—to hospitals, clinics, and healthcare institutions from
                Chhetrapati, Kathmandu.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() => onNavigateToContact('Institutional Medicine Supply')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-[#0022B0] bg-white hover:bg-[#E8F4FF] transition-colors rounded-lg whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(7,22,77,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0022B0]"
                >
                  Discuss Supply Requirements
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-[15px] font-semibold text-white border border-white/35 bg-white/10 hover:bg-white/20 transition-colors rounded-lg whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Explore Services
                </a>
              </div>

              <div className="mt-9 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#DCEBFF]">
                <span>Serving hospitals and clinics across Nepal</span>
                <span aria-hidden="true" className="hidden sm:inline text-white/40">
                  ·
                </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-[var(--font-mono)] tabular-nums font-medium text-white hover:text-[#99F6E4] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[300px] sm:h-[400px] lg:h-full lg:min-h-[460px] w-full overflow-hidden rounded-2xl bg-[#0B2266] ring-4 ring-white/20 shadow-[0_24px_60px_rgba(7,22,77,0.45)]">
                <SafeImage
                  src={IMAGES.heroClinical}
                  alt="Modern institutional hospital pharmacy interior with neatly arranged glass vials and IV fluid bags"
                  loading="eager"
                  fallbackTitle="Institutional Medical Supply — Kathmandu"
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07164D]/35 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colorful 4-column commitment strip below banner */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMMITMENT_PILLARS.map((pillar, idx) => {
            const theme = PILLAR_THEMES[idx % PILLAR_THEMES.length];
            return (
              <div
                key={pillar.title}
                className={`rounded-xl border overflow-hidden ${theme.card}`}
              >
                <div className={`h-1.5 w-full ${theme.topBar}`} />
                <div className="p-5 flex flex-col gap-1.5">
                  <span
                    className={`font-[var(--font-mono)] tabular-nums text-xs font-semibold ${theme.index}`}
                  >
                    0{idx + 1}
                  </span>
                  <h2 className={`text-[16px] font-bold ${theme.title}`}>
                    {pillar.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#334155]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
