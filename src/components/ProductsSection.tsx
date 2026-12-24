import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/siteData';

interface ProductsSectionProps {
  onInquire: (topic: string) => void;
}

export function ProductsSection({ onInquire }: ProductsSectionProps) {
  return (
    <section id="products" className="bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#DFE6F0]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0022B0] mb-3">
              What We Work With
            </p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
              Product Categories
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#5B6B82] max-w-md">
            Explore the categories of pharmaceutical and healthcare products you
            can inquire about. Reach out to confirm the current range and
            availability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-10 pt-4 sm:pt-10">
          {PRODUCT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="py-7 sm:py-0 sm:pb-7 sm:border-b sm:border-[#DFE6F0] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#5B6B82] mb-4">
                  <span>{category.scope}</span>
                  <span className="font-[var(--font-mono)] tabular-nums text-[#0022B0]">
                    {category.index}
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] text-[20px] font-semibold text-[#0B1528] leading-snug tracking-[-0.015em]">
                  {category.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.6] text-[#334155]">
                  {category.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onInquire(category.inquiryTopic)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0022B0] hover:text-[#00198A] transition-colors w-fit cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
              >
                Inquire now
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </article>
          ))}
        </div>

        <p className="mt-8 text-[13px] leading-relaxed text-[#5B6B82] max-w-3xl">
          Note: Product categories are illustrative. Specific availability,
          supply, and delivery are subject to confirmation and applicable
          regulations. No products are sold directly through this website.
        </p>
      </div>
    </section>
  );
}
