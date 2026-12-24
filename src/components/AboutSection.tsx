import { ArrowRight } from 'lucide-react';
import { BRAND_LOGO_URL, COMPANY_INFO, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onNavigateToContact: (topic?: string) => void;
}

const ABOUT_POINTS = [
  {
    text: 'A practical conversation built around your institution’s specific requirements.',
    card: 'bg-[#EEF3FF] border-[#C6D6FB]',
    num: 'text-[#0022B0]',
  },
  {
    text: 'Product details and availability updates to help your team plan supply.',
    card: 'bg-[#E9F6FC] border-[#B6DEF2]',
    num: 'text-[#0369A1]',
  },
  {
    text: 'A direct Kathmandu point of contact supporting hospitals and clinics across Nepal.',
    card: 'bg-[#E7F7F4] border-[#B0E2DA]',
    num: 'text-[#0F766E]',
  },
];

export function AboutSection({ onNavigateToContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-gradient-to-br from-[#F2F6FF] via-white to-[#EDF9F7] border-y border-[#D8E4F4] scroll-mt-[78px]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Visual column with larger prominent official seal card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#C6D6FB] shadow-[0_12px_36px_rgba(0,34,176,0.08)] flex-1 min-h-[280px] sm:min-h-[340px]">
              <SafeImage
                src={IMAGES.aboutVials}
                alt="Illustrative display of clear glass vials, amber ampoules, and IV fluid bottles on frosted shelves"
                fallbackTitle="Pharmaceutical Vials & Supplies"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Larger official company seal showcase */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0022B0] to-[#0277BD] p-5 sm:p-6 text-white shadow-[0_12px_30px_rgba(0,34,176,0.18)] flex items-center gap-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2.5 shrink-0 shadow-md flex items-center justify-center">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Voyager Pharmaceuticals Pvt. Ltd. official company seal"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-[var(--font-display)] text-[18px] sm:text-[20px] font-extrabold text-white leading-snug tracking-[-0.015em]">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-sm text-[#D7ECFF] mt-1">
                  {COMPANY_INFO.location}
                </p>
                <p className="font-[var(--font-mono)] tabular-nums text-xs text-[#99F6E4] mt-2 font-medium">
                  {COMPANY_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial prose column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[14px] font-bold text-[#0284C7] tracking-normal mb-3">
              About Voyager Pharmaceuticals
            </p>

            <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528] max-w-2xl">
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
