import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { SafeImage } from './SafeImage';

const GALLERY_ACCENTS = [
  'from-[#07164D]/80 via-[#0022B0]/25 to-transparent',
  'from-[#07334A]/80 via-[#0284C7]/25 to-transparent',
  'from-[#063A36]/80 via-[#0D9488]/25 to-transparent',
  'from-[#1E1B5E]/80 via-[#4F46E5]/25 to-transparent',
  'from-[#07164D]/80 via-[#0284C7]/25 to-transparent',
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
      className="bg-gradient-to-b from-white via-[#F4F8FF] to-white scroll-mt-[78px]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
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
            Imagery showcasing pharmaceutical products, sterile medicine
            supplies, and modern institutional healthcare environments.
          </p>
        </div>

        {/* Colorful asymmetric bento gallery */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpanClass =
              idx === 0 || idx === 4 ? 'lg:col-span-3' : 'lg:col-span-2';
            const heightClass =
              idx === 0 || idx === 4 ? 'h-[260px] sm:h-[300px]' : 'h-[260px]';
            const scrim = GALLERY_ACCENTS[idx % GALLERY_ACCENTS.length];

            return (
              <figure key={item.id} className={`${colSpanClass} group`}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View photo: ${item.title}`}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2 rounded-2xl cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden rounded-2xl bg-[#EEF3FF] ring-1 ring-[#C6D6FB] group-hover:ring-2 group-hover:ring-[#0284C7] transition-all ${heightClass}`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${scrim} opacity-95 transition-opacity duration-200 group-hover:opacity-100`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[16px] font-bold text-white leading-snug">
                          {item.title}
                        </p>
                        <p className="text-xs font-medium text-[#E0F2FE] mt-1">
                          View photo
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>

        <p className="mt-7 text-[13px] text-[#5B6B82]">
          Gallery images include illustrative healthcare and pharmaceutical
          photographs.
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
