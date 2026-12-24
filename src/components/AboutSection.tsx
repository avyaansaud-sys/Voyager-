import { ArrowRight } from 'lucide-react';
import { BRAND_LOGO_URL, COMPANY_INFO, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onNavigateToContact: (topic?: string) => void;
}

const ABOUT_POINTS = [
  'A practical conversation built around your institution’s specific requirements.',
  'Product details and availability updates to help your team plan supply.',
  'A direct Kathmandu point of contact supporting hospitals and clinics across Nepal.',
];

export function AboutSection({ onNavigateToContact }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#F4F7FB] border-y border-[#DFE6F0] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Visual column with official seal card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="overflow-hidden rounded-2xl bg-white flex-1 min-h-[280px] sm:min-h-[340px]">
              <SafeImage
                src={IMAGES.aboutVials}
                alt="Illustrative display of clear glass vials, amber ampoules, and IV fluid bottles on frosted shelves"
                fallbackTitle="Pharmaceutical Vials & Supplies"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Official company seal presentation */}
            <div className="flex items-center gap-5 bg-white rounded-xl p-5 border border-[#DFE6F0]">
              <img
                src={BRAND_LOGO_URL}
                alt="Voyager Pharmaceuticals Pvt. Ltd. official company seal"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 mix-blend-multiply"
              />
              <div className="min-w-0">
                <p className="font-[var(--font-display)] text-[15px] font-bold text-[#0B1528] leading-snug">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-sm text-[#5B6B82] mt-0.5">
                  {COMPANY_INFO.location}
                </p>
                <p className="font-[var(--font-mono)] tabular-nums text-xs text-[#0022B0] mt-1.5">
                  {COMPANY_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial prose column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[13px] font-semibold text-[#0022B0] tracking-normal mb-3">
              About Voyager Pharmaceuticals
            </p>

            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1528] max-w-2xl">
              Helping healthcare teams source specialty medicines.
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#334155] max-w-[65ch]">
              <p>
                At Voyager Pharmaceuticals Pvt. Ltd., our focus is simple: make
                medicine supply easier to discuss and plan. As a medicine
                supplier in Chhetrapati, Kathmandu, Nepal, we help healthcare
                teams review pharmaceutical products and get clear answers to
                their supply questions.
              </p>
              <p>
                Every inquiry starts with what you need. Whether you are
                sourcing critical care medicines, anesthesia medicines, higher
                antibiotics, or IV fluids, our team discusses product details
                and current availability. Our range also includes respiratory
                medicines, anticancer medicines, and LMW Heparin (Low Molecular
                Weight Heparin).
              </p>
              <p>
                For hospitals, clinics, and other healthcare institutions, our
                institutional supply service gives procurement teams one reliable
                place to consolidate requirements—keeping every conversation
                practical, clear, and focused on your next step.
              </p>
            </div>

            <div className="mt-8 border-t border-[#D6DFEC] divide-y divide-[#D6DFEC]">
              {ABOUT_POINTS.map((point, index) => (
                <div
                  key={point}
                  className="py-3.5 flex items-baseline gap-4 text-[15px] text-[#0B1528]"
                >
                  <span className="font-[var(--font-mono)] tabular-nums text-xs text-[#0022B0] shrink-0">
                    0{index + 1}
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigateToContact('General Institutional Inquiry')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#0022B0] hover:text-[#00198A] transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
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
