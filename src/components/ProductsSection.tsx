import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/siteData';

interface ProductsSectionProps {
  onInquire: (topic: string) => void;
}

const CATEGORY_THEMES = [
  {
    surface: 'bg-[#EEF3FF] border-[#C6D6FB] hover:border-[#0022B0]',
    topBar: 'bg-gradient-to-r from-[#0022B0] to-[#2563EB]',
    index: 'text-[#0022B0]',
    title: 'text-[#0B1F66]',
    action: 'text-[#0022B0] hover:text-[#00198A]',
  },
  {
    surface: 'bg-[#E9F6FC] border-[#B6DEF2] hover:border-[#0284C7]',
    topBar: 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9]',
    index: 'text-[#0369A1]',
    title: 'text-[#0B3C5D]',
    action: 'text-[#0369A1] hover:text-[#075985]',
  },
  {
    surface: 'bg-[#E7F7F4] border-[#B0E2DA] hover:border-[#0D9488]',
    topBar: 'bg-gradient-to-r from-[#0D9488] to-[#14B8A6]',
    index: 'text-[#0F766E]',
    title: 'text-[#0B4A45]',
    action: 'text-[#0F766E] hover:text-[#115E59]',
  },
  {
    surface: 'bg-[#F2EEFF] border-[#D0C6FA] hover:border-[#4F46E5]',
    topBar: 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]',
    index: 'text-[#4338CA]',
    title: 'text-[#281E78]',
    action: 'text-[#4338CA] hover:text-[#3730A3]',
  },
];

export function ProductsSection({ onInquire }: ProductsSectionProps) {
  return (
    <section id="products" className="bg-white scroll-mt-[120px] sm:scroll-mt-[140px] md:scroll-mt-[160px]">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D8E4F4]">
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold text-[#0022B0] mb-3">
              What We Work With
            </p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
              Product Categories
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#475569] max-w-md">
            Four core institutional supply pillars covering pharmaceuticals,
            biologics, surgical consumables, hospital equipment, diagnostics,
            and infection control.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_CATEGORIES.map((category, idx) => {
            const theme = CATEGORY_THEMES[idx % CATEGORY_THEMES.length];
            return (
              <article
                key={category.id}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,34,176,0.1)] group ${theme.surface}`}
              >
                <div className={`h-2 w-full ${theme.topBar}`} />
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-[#475569] mb-4">
                      <span>{category.scope}</span>
                      <span
                        className={`font-[var(--font-mono)] tabular-nums font-bold ${theme.index}`}
                      >
                        {category.index}
                      </span>
                    </div>

                    <h3
                      className={`font-[var(--font-display)] text-[21px] font-bold leading-snug tracking-[-0.015em] ${theme.title}`}
                    >
                      {category.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-[#334155]">
                      {category.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquire(category.inquiryTopic)}
                    className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors w-fit cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm ${theme.action}`}
                  >
                    Inquire now
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-[15px] leading-relaxed text-[#334155] max-w-3xl">
          Note: Product categories are illustrative. Specific availability,
          supply, and delivery are subject to confirmation and applicable
          regulations.{' '}
          <span className="font-semibold text-[#0B1528]">
            No products are sold directly through this website.
          </span>
        </p>
      </div>
    </section>
  );
}
