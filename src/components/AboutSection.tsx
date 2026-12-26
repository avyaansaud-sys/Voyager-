import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { NepalLineMap } from './NepalLineMap';

interface AboutSectionProps {
  onNavigateToContact: (topic?: string) => void;
}

const ABOUT_POINTS = [
  {
    text: 'Established in 2019 with a focus on lasting institutional healthcare partnerships.',
    card: 'bg-[#EEF3FF] border-[#C6D6FB]',
    num: 'text-[#0022B0]',
  },
  {
    text: 'Full-spectrum sourcing across specialty medicines, biologics, equipment, chemicals, and consumables.',
    card: 'bg-[#E9F6FC] border-[#B6DEF2]',
    num: 'text-[#0369A1]',
  },
  {
    text: 'Product quality, reliable sourcing, professional service, and efficient supply management.',
    card: 'bg-[#E7F7F4] border-[#B0E2DA]',
    num: 'text-[#0F766E]',
  },
];

export function AboutSection({ onNavigateToContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#F2F6FF] via-white to-[#EDF9F7] border-y border-[#D8E4F4] scroll-mt-[120px] sm:scroll-mt-[140px] md:scroll-mt-[160px]"
    >
      <NepalLineMap
        variant="light"
        className="absolute inset-0 flex items-center justify-center p-6 lg:p-12"
      />
      <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Visual column with larger prominent official seal card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#C6D6FB] shadow-[0_12px_36px_rgba(0,34,176,0.08)] flex-1 min-h-[280px] sm:min-h-[340px]">
              <SafeImage
                src={IMAGES.aboutVials}
                alt="Organized pharmacy shelving stocked with Enoxaparin Sodium LMW Heparin pre-filled syringes and specialty injectable medicines"
                fallbackTitle="Specialty Injectable Medicines"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Company contact summary card (logo kept only in header and footer) */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0022B0] to-[#0277BD] p-6 text-white shadow-[0_12px_30px_rgba(0,34,176,0.18)]">
              <p className="font-[var(--font-display)] text-[19px] sm:text-[21px] font-extrabold text-white leading-snug tracking-[-0.015em]">
                {COMPANY_INFO.name}
              </p>
              <p className="text-sm text-[#D7ECFF] mt-1">
                {COMPANY_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Editorial prose column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[14px] font-bold text-[#0284C7] tracking-normal mb-3">
              About Voyager Pharmaceuticals
            </p>

            <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528] max-w-2xl">
              Supporting clinical, diagnostic, surgical, and institutional care.
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#334155] max-w-[65ch]">
              <p>
                Since 2019, Voyager Pharmaceuticals Pvt. Ltd. has focused on
                procurement and distribution of quality pharmaceuticals,
                specialty medicines, medical equipment, surgical consumables,
                hospital chemicals, and comprehensive healthcare supplies for
                institutions across Nepal.
              </p>
              <p>
                Every inquiry starts with what your departments need—whether
                critical care, anesthesia and emergency medicines, higher
                antibiotics, IV fluids, oncology, respiratory care, contrast
                media, vaccines and cold-chain biologics, or laboratory and
                infection-control supplies.
              </p>
              <p>
                Our goal is straightforward: give hospitals, clinics, and
                healthcare institutions one dependable partner that keeps supply
                discussions clear, responsive, and grounded in quality and
                efficient supply management.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3">
              {ABOUT_POINTS.map((point, index) => (
                <div
                  key={point.text}
                  className={`rounded-xl border px-5 py-3.5 flex items-baseline gap-4 text-[15px] font-medium text-[#0B1528] ${point.card}`}
                >
                  <span
                    className={`font-[var(--font-mono)] tabular-nums text-xs font-bold shrink-0 ${point.num}`}
                  >
                    0{index + 1}
                  </span>
                  <span>{point.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigateToContact('General Institutional Inquiry')}
                className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-gradient-to-r from-[#0022B0] to-[#0D9488] hover:from-[#00198A] hover:to-[#0F766E] rounded-lg transition-all shadow-[0_6px_20px_rgba(0,34,176,0.18)] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
              >
                Tell us what you need
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
