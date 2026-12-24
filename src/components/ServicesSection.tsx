import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SERVICE_FILTERS,
  SERVICE_ITEMS,
  type ServiceFilter,
} from '../data/siteData';

interface ServicesSectionProps {
  onInquire: (topic: string) => void;
}

export function ServicesSection({ onInquire }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICE_ITEMS
      : SERVICE_ITEMS.filter((service) => service.group === activeFilter);

  return (
    <section
      id="services"
      className="bg-[#F4F7FB] border-t border-[#DFE6F0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0022B0] mb-3">
              How We Can Help
            </p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
              Specialty Services &amp; Support
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#334155]">
              Explore specialty medicines and institutional hospital supply in
              Nepal. Select any category to start a direct availability inquiry
              with our Kathmandu team.
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter specialty services"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#DFE6F0] rounded-xl w-fit shrink-0"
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
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] ${
                    isActive
                      ? 'bg-[#0022B0] text-white'
                      : 'text-[#334155] hover:text-[#0B1528] hover:bg-[#F4F7FB]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-column numbered directory grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleServices.map((service) => (
            <article
              key={service.number}
              className="bg-white border border-[#DFE6F0] rounded-xl p-7 flex flex-col justify-between transition-colors hover:border-[#B6C5DE]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-[13px] text-[#5B6B82] mb-4">
                  <span>{service.setting}</span>
                  <span className="font-[var(--font-mono)] tabular-nums text-[13px] font-medium text-[#0022B0]">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] text-[21px] font-semibold text-[#0B1528] tracking-[-0.015em]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#334155]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EEF2F7]">
                <button
                  type="button"
                  onClick={() => onInquire(service.inquiryTopic)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0B1528] hover:text-[#0022B0] transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] rounded-sm"
                >
                  Ask about availability
                  <ArrowRight className="w-4 h-4 text-[#0022B0] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
