import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { SafeImage } from './SafeImage';

const CARD_THEMES = [
  {
    border: 'border-[#C6D6FB] hover:border-[#0022B0]',
    footer: 'bg-[#F5F8FF]',
    title: 'text-[#0B1F66]',
    cue: 'text-[#0022B0]',
    bar: 'bg-[#0022B0]',
  },
  {
    border: 'border-[#B6DEF2] hover:border-[#0284C7]',
    footer: 'bg-[#F2FAFE]',
    title: 'text-[#0B3C5D]',
    cue: 'text-[#0369A1]',
    bar: 'bg-[#0284C7]',
  },
  {
    border: 'border-[#B0E2DA] hover:border-[#0D9488]',
    footer: 'bg-[#F1FBF9]',
    title: 'text-[#0B4A45]',
    cue: 'text-[#0F766E]',
    bar: 'bg-[#0D9488]',
  },
  {
    border: 'border-[#D0C6FA] hover:border-[#4F46E5]',
    footer: 'bg-[#F6F4FF]',
    title: 'text-[#281E78]',
    cue: 'text-[#4338CA]',
    bar: 'bg-[#4F46E5]',
  },
];

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-gradient-to-b from-white via-[#F4F8FF] to-white scroll-mt-[120px] sm:scroll-mt-[140px] md:scroll-mt-[160px]"
    >
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D8E4F4]">
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold text-[#4338CA] mb-3">
              A Closer Look
            </p>
            <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
              Gallery
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#475569] max-w-md">
            Photographs of our organized pharmaceutical shelves, specialty
            medicines, and institutional supply stockroom.
          </p>
        </div>

        {/* Balanced 4-row gallery (2 + 3 + 3 + 2 = 10) with unobstructed photo frames */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {GALLERY_ITEMS.map((item, idx) => {
            const isWideRow = idx === 0 || idx === 1 || idx === 8 || idx === 9;
            const isPortraitRow = idx >= 5 && idx <= 7;
            const colSpanClass = isWideRow ? 'lg:col-span-3' : 'lg:col-span-2';
            const heightClass = isWideRow
              ? 'h-[260px] sm:h-[310px]'
              : isPortraitRow
                ? 'h-[300px] sm:h-[330px]'
                : 'h-[240px] sm:h-[255px]';
            const theme = CARD_THEMES[idx % CARD_THEMES.length];

            return (
              <figure key={item.id} className={`${colSpanClass} group`}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View photo: ${item.title}`}
                  className={`flex flex-col w-full h-full text-left overflow-hidden rounded-2xl bg-white border ${theme.border} shadow-[0_6px_22px_rgba(11,21,40,0.05)] hover:shadow-[0_12px_30px_rgba(0,34,176,0.12)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2 cursor-pointer`}
                >
                  <div className={`relative w-full overflow-hidden bg-[#EEF3FF] ${heightClass}`}>
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className={`w-full h-full object-cover ${item.objectPosition ?? 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className={`h-1 w-full ${theme.bar}`} />
                  <div className={`px-5 py-3.5 flex-1 flex items-center justify-between gap-3 ${theme.footer}`}>
                    <p className={`text-[15px] font-bold leading-snug ${theme.title}`}>
                      {item.title}
                    </p>
                    <span className={`text-xs font-semibold whitespace-nowrap shrink-0 ${theme.cue}`}>
                      View photo
                    </span>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>

        <p className="mt-7 text-[13px] text-[#5B6B82]">
          Click any photograph to view the full uncropped image and details.
        </p>
      </div>

      {/* Lightbox modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#071130]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0B1C54] rounded-2xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/15">
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-white truncate">
                  {activeItem.title}
                </h3>
                <p className="font-[var(--font-mono)] tabular-nums text-xs text-[#BAE6FD]">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo viewer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#071130] aspect-[16/10] flex items-center justify-center">
              <SafeImage
                src={activeItem.src}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B1C54]/85 hover:bg-[#0022B0] text-white inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B1C54]/85 hover:bg-[#0022B0] text-white inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 border-t border-white/15">
              <p className="text-sm text-[#E0F2FE]">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
