import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  NETWORK_STATS,
  PARTNER_HOSPITALS,
  PARTNER_REGION_FILTERS,
  type PartnerRegion,
} from '../data/siteData';
import { NepalLineMap } from './NepalLineMap';

const STAT_THEMES = [
  {
    card: 'bg-[#EEF3FF] border-[#C6D6FB]',
    topBar: 'bg-gradient-to-r from-[#0022B0] to-[#2563EB]',
    value: 'text-[#0022B0]',
    label: 'text-[#0B1F66]',
  },
  {
    card: 'bg-[#E9F6FC] border-[#B6DEF2]',
    topBar: 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9]',
    value: 'text-[#0369A1]',
    label: 'text-[#0B3C5D]',
  },
  {
    card: 'bg-[#E7F7F4] border-[#B0E2DA]',
    topBar: 'bg-gradient-to-r from-[#0D9488] to-[#14B8A6]',
    value: 'text-[#0F766E]',
    label: 'text-[#0B4A45]',
  },
  {
    card: 'bg-[#F2EEFF] border-[#D0C6FA]',
    topBar: 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]',
    value: 'text-[#4338CA]',
    label: 'text-[#281E78]',
  },
];

export function NetworkSection() {
  const [regionFilter, setRegionFilter] = useState<PartnerRegion>('all');
  const [query, setQuery] = useState('');

  const filteredHospitals = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PARTNER_HOSPITALS.filter((hospital) => {
      const matchesRegion =
        regionFilter === 'all' || hospital.region === regionFilter;
      const matchesQuery =
        !trimmed ||
        hospital.name.toLowerCase().includes(trimmed) ||
        hospital.address.toLowerCase().includes(trimmed);
      return matchesRegion && matchesQuery;
    });
  }, [regionFilter, query]);

  return (
    <section
      id="network"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-white to-[#EEF9F7] border-t border-[#D8E4F4] scroll-mt-[120px] sm:scroll-mt-[140px] md:scroll-mt-[160px]"
    >
      <NepalLineMap
        variant="light"
        className="absolute inset-0 flex items-center justify-center p-6 lg:p-14"
      />

      <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        {/* Section header */}
        <div className="max-w-3xl mb-12">
          <p className="text-[14px] font-bold text-[#0022B0] mb-3">
            Our Nationwide Healthcare Network
          </p>
          <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
            Our Valued Healthcare Partners
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
            Voyager Pharmaceuticals Pvt. Ltd. has developed an extensive
            healthcare supply and distribution network across Nepal, connecting
            hospitals, healthcare institutions, medicine distributors, and local
            pharmacies. Through our growing network, we aim to ensure reliable
            access to essential pharmaceuticals, specialty medicines, medical
            equipment, and healthcare supplies across the country.
          </p>
        </div>

        {/* Colorful 4-column network stat strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {NETWORK_STATS.map((stat, idx) => {
            const theme = STAT_THEMES[idx % STAT_THEMES.length];
            return (
              <div
                key={stat.label}
                className={`rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,34,176,0.09)] ${theme.card}`}
              >
                <div className={`h-2 w-full ${theme.topBar}`} />
                <div className="p-6">
                  <p
                    className={`font-[var(--font-display)] font-extrabold tabular-nums leading-none tracking-[-0.03em] ${
                      stat.value.length > 6
                        ? 'text-[26px] xl:text-[32px]'
                        : 'text-[34px] xl:text-[38px]'
                    } ${theme.value}`}
                  >
                    {stat.value}
                  </p>
                  <p className={`mt-3 text-[16px] font-bold ${theme.label}`}>
                    {stat.label}
                  </p>
                  {stat.detail && (
                    <p className="mt-1 text-sm text-[#475569]">{stat.detail}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Partner hospitals directory card */}
        <div className="bg-white/95 border border-[#C6D6FB] rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(0,34,176,0.06)]">
          <div className="h-2 w-full bg-gradient-to-r from-[#0022B0] via-[#0284C7] to-[#0D9488]" />

          {/* Filter & search toolbar */}
          <div className="p-5 sm:p-6 border-b border-[#E5ECF7] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter partner hospitals by region"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF3FF] border border-[#C6D6FB] rounded-xl w-fit"
            >
              {PARTNER_REGION_FILTERS.map((filter) => {
                const isActive = regionFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setRegionFilter(filter.id)}
                    className={`px-3.5 py-2 text-[13px] font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0022B0] to-[#0284C7] text-white shadow-sm'
                        : 'text-[#334155] hover:text-[#0022B0] hover:bg-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hospital or city..."
                aria-label="Search partner hospitals or locations"
                className="w-full pl-10 pr-9 py-2.5 text-sm text-[#0B1528] placeholder:text-[#8A98AC] bg-[#F8FAFF] border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] focus:bg-white"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5B6B82] hover:text-[#0B1528] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Responsive hospitals table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EEF3FF] border-b border-[#C6D6FB] text-[13px] font-bold text-[#0B1F66]">
                  <th scope="col" className="py-3.5 px-5 sm:px-6 w-16">
                    No.
                  </th>
                  <th scope="col" className="py-3.5 px-5 sm:px-6">
                    Hospital / Institution
                  </th>
                  <th scope="col" className="py-3.5 px-5 sm:px-6">
                    Address
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5ECF7] text-[15px]">
                {filteredHospitals.length > 0 ? (
                  filteredHospitals.map((hospital, idx) => (
                    <tr
                      key={hospital.no}
                      className={`transition-colors hover:bg-[#E9F6FC]/70 ${
                        idx % 2 === 1 ? 'bg-[#F8FAFF]' : 'bg-white'
                      }`}
                    >
                      <td className="py-3.5 px-5 sm:px-6 font-[var(--font-mono)] tabular-nums text-sm font-semibold text-[#0022B0]">
                        {String(hospital.no).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 font-semibold text-[#0B1528]">
                        {hospital.name}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 text-[#334155]">
                        {hospital.address}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-10 px-6 text-center text-sm text-[#5B6B82]"
                    >
                      No partner hospitals matched &ldquo;{query}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-5 sm:px-6 py-4 bg-[#F4F8FF] border-t border-[#E5ECF7] flex flex-wrap items-center justify-between gap-3 text-sm text-[#334155]">
            <p
              aria-live="polite"
              className="font-[var(--font-mono)] tabular-nums text-xs text-[#475569]"
            >
              Showing {filteredHospitals.length} of {PARTNER_HOSPITALS.length} partner hospitals
            </p>
            <p className="text-xs sm:text-sm text-[#334155]">
              23+ Partner Hospitals &amp; Healthcare Institutions · 200+ Medicine Distributors · 1,000+ Local Pharmacies
            </p>
          </div>
        </div>

        {/* Closing commitment note */}
        <p className="mt-8 text-[16px] leading-relaxed text-[#334155] font-medium max-w-3xl">
          Our expanding network reflects our commitment to strengthening
          healthcare supply chains and supporting healthcare providers at every
          level.
        </p>
      </div>
    </section>
  );
}
