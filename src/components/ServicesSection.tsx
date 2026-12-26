import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SERVICE_FILTERS,
  SERVICE_ITEMS,
  type ServiceFilter,
} from '../data/siteData';
import { NepalLineMap } from './NepalLineMap';

interface ServicesSectionProps {
  onInquire: (topic: string) => void;
}

const SERVICE_THEMES = [
  {
    card: 'bg-[#EEF3FF] border-[#C6D6FB] hover:border-[#0022B0]',
    topBar: 'bg-gradient-to-r from-[#0022B0] to-[#2563EB]',
    num: 'text-[#0022B0]',
    title: 'text-[#0B1F66]',
    divider: 'border-[#C6D6FB]',
    cta: 'text-[#0022B0] hover:text-[#00198A]',
  },
  {
    card: 'bg-[#E9F6FC] border-[#B6DEF2] hover:border-[#0284C7]',
    topBar: 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9]',
    num: 'text-[#0369A1]',
    title: 'text-[#0B3C5D]',
    divider: 'border-[#B6DEF2]',
    cta: 'text-[#0369A1] hover:text-[#075985]',
  },
  {
    card: 'bg-[#E7F7F4] border-[#B0E2DA] hover:border-[#0D9488]',
    topBar: 'bg-gradient-to-r from-[#0D9488] to-[#14B8A6]',
    num: 'text-[#0F766E]',
    title: 'text-[#0B4A45]',
    divider: 'border-[#B0E2DA]',
    cta: 'text-[#0F766E] hover:text-[#115E59]',
  },
  {
    card: 'bg-[#F2EEFF] border-[#D0C6FA] hover:border-[#4F46E5]',
    topBar: 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]',
    num: 'text-[#4338CA]',
    title: 'text-[#281E78]',
    divider: 'border-[#D0C6FA]',
    cta: 'text-[#4338CA] hover:text-[#3730A3]',
  },
];

export function ServicesSection({ onInquire }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICE_ITEMS
      : SERVICE_ITEMS.filter((service) => service.group === activeFilter);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F7FF] via-[#F7FBFF] to-[#EEF9F7] border-t border-[#D8E4F4] scroll-mt-[120px] sm:scroll-mt-[140px] md:scroll-mt-[160px]"
    >
      <NepalLineMap
        variant="light"
        className="absolute inset-0 flex items-center justify-center p-6 lg:p-14"
      />
      <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold text-[#0D9488] mb-3">
              How We Can Help
            </p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
              Complete Supply Portfolio &amp; Services
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#334155]">
              Filter by clinical area or select any of our 14 institutional
              healthcare supply lines to start a direct availability inquiry
              with our team.
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter specialty services"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-[#C6D6FB] rounded-xl w-fit shrink-0 shadow-[0_4px_14px_rgba(0,34,176,0.06)]"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 text-[13px] font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0022B0] to-[#0284C7] text-white shadow-sm'
                      : 'text-[#334155] hover:text-[#0022B0] hover:bg-[#EEF3FF]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Colorful 2-column numbered directory grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service, idx) => {
            const theme = SERVICE_THEMES[idx % SERVICE_THEMES.length];
            return (
              <article
                key={service.number}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,34,176,0.09)] ${theme.card}`}
              >
                <div className={`h-1.5 w-full ${theme.topBar}`} />
                <div className="p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-[13px] font-medium text-[#475569] mb-4">
                      <span>{service.setting}</span>
                      <span
                        className={`font-[var(--font-mono)] tabular-nums text-[14px] font-bold ${theme.num}`}
                      >
                        {service.number}
                      </span>
                    </div>

                    <h3
                      className={`font-[var(--font-display)] text-[22px] font-bold tracking-[-0.015em] ${theme.title}`}
                    >
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#334155]">
                      {service.description}
                    </p>
                  </div>

                  <div className={`mt-6 pt-5 border-t ${theme.divider}`}>
                    <button
                      type="button"
                      onClick={() => onInquire(service.inquiryTopic)}
                      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm ${theme.cta}`}
                    >
                      Ask about availability
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
