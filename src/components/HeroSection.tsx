import { ArrowRight } from 'lucide-react';
import {
  COMMITMENT_PILLARS,
  COMPANY_INFO,
  IMAGES,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { NepalLineMap } from './NepalLineMap';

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
        <NepalLineMap
          variant="dark"
          className="absolute inset-0 flex items-center justify-center p-4 lg:p-8"
        />

        <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 lg:pt-10 pb-12 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center py-2">
              <h1 className="font-[var(--font-display)] text-[clamp(2rem,3.4vw,3.15rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white max-w-3xl">
                Your Trusted Partner in Institutional Healthcare Supplies.
              </h1>

              <div className="mt-5 space-y-4 text-[15px] lg:text-[16px] leading-[1.68] text-[#E6F0FF] max-w-[78ch]">
                <p>
                  Established in 2019, Voyager Pharmaceuticals Pvt. Ltd. is a
                  Nepal-based institutional healthcare supply company specializing
                  in the procurement and distribution of quality
                  pharmaceuticals, specialty medicines, medical equipment,
                  surgical consumables, hospital chemicals, and comprehensive
                  healthcare supplies. We serve hospitals, clinics, and
                  healthcare institutions across Nepal, providing a diverse range
                  of products to meet their clinical, diagnostic, surgical, and
                  institutional requirements.
                </p>
                <p>
                  Our product portfolio encompasses Critical Care, Anesthesia
                  and Emergency Medicines; Higher Antibiotics and Specialty
                  Pharmaceuticals; IV Fluids and Infusion Solutions; Respiratory
                  Care Medicines; Anticancer and Oncology Medicines; Contrast
                  Media; Vaccines and Cold Chain Biologics; Surgical Consumables
                  and Medical Disposables; Hospital Instruments and Medical
                  Equipment; Hospital Chemicals, Disinfectants and Antiseptics;
                  Infection Control and Sterilization Supplies; Laboratory and
                  Diagnostic Consumables; and General Hospital Supplies and
                  Consumables.
                </p>
                <p>
                  With a strong commitment to product quality, reliable
                  sourcing, professional service, and efficient supply
                  management, we strive to establish lasting partnerships with
                  healthcare institutions and support the delivery of quality
                  healthcare services throughout Nepal.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() => onNavigateToContact('Institutional Supply Management')}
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

            <div className="lg:col-span-5">
              <div className="relative h-[420px] sm:h-[520px] lg:h-full lg:min-h-[500px] lg:max-h-[680px] w-full overflow-hidden rounded-2xl bg-[#0B2266] ring-4 ring-white/25 shadow-[0_24px_60px_rgba(7,22,77,0.45)]">
                <SafeImage
                  src={IMAGES.heroClinical}
                  alt="Voyager Pharmaceuticals Pvt. Ltd. building exterior featuring the updated official signboard showing Since 2019, +977 9765009991, and Chhetrapati, Kathmandu"
                  loading="eager"
                  fallbackTitle="Voyager Pharmaceuticals Pvt. Ltd."
                  className="w-full h-full object-cover object-[center_72%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colorful 4-column commitment strip below banner */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMMITMENT_PILLARS.map((pillar, idx) => {
            const theme = PILLAR_THEMES[idx % PILLAR_THEMES.length];
            return (
              <div
                key={pillar.title}
                className={`rounded-xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,34,176,0.09)] ${theme.card}`}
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
