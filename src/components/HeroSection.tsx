import { ArrowRight } from 'lucide-react';
import { COMMITMENT_PILLARS, COMPANY_INFO, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigateToContact: (topic?: string) => void;
}

export function HeroSection({ onNavigateToContact }: HeroSectionProps) {
  return (
    <section id="home" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-10 lg:pt-14 pb-12 lg:pb-16">
        {/* Balanced 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-[13px] font-medium text-[#5B6B82] tracking-normal mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{COMPANY_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.location}</span>
            </p>

            <h1 className="font-[var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B1528] max-w-xl">
              Institutional Medical Supply in Nepal.
            </h1>

            <p className="mt-6 text-[16px] lg:text-[17px] leading-[1.65] text-[#334155] max-w-[54ch]">
              Voyager Pharmaceuticals supplies specialty medicines—critical care,
              anesthesia, higher antibiotics, IV fluids, respiratory, anticancer,
              and LMW Heparin—to hospitals, clinics, and healthcare institutions
              from Chhetrapati, Kathmandu.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigateToContact('Institutional Medicine Supply')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-medium text-white bg-[#0022B0] hover:bg-[#00198A] transition-colors rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
              >
                Discuss Supply Requirements
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0B1528] hover:text-[#0022B0] transition-colors py-2 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#C8D3E3] hover:decoration-[#0022B0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#DFE6F0] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#5B6B82]">
              <span>Serving hospitals and clinics across Nepal</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-[var(--font-mono)] tabular-nums text-[#0B1528] hover:text-[#0022B0] transition-colors font-medium"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[320px] sm:h-[420px] lg:h-full lg:min-h-[480px] w-full overflow-hidden rounded-2xl bg-[#F4F7FB]">
              <SafeImage
                src={IMAGES.heroClinical}
                alt="Modern institutional hospital pharmacy interior with neatly arranged glass vials and IV fluid bags"
                loading="eager"
                fallbackTitle="Institutional Medical Supply — Kathmandu"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column commitment strip below split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#DFE6F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMMITMENT_PILLARS.map((pillar, idx) => (
            <div key={pillar.title} className="flex flex-col gap-1.5">
              <span className="font-[var(--font-mono)] tabular-nums text-xs text-[#0022B0] font-medium">
                0{idx + 1}
              </span>
              <h2 className="text-[15px] font-semibold text-[#0B1528]">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#5B6B82]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
