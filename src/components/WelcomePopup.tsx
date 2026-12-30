import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const POPUP_IMAGE_URL = '/assets/aistudio/Website_popup__2__aa11bbed.png';

export function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year 2027 from Voyager Pharmaceuticals Pvt. Ltd."
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#071130]/75 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative max-w-[min(86vw,540px)] max-h-[88vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close pop-up"
          autoFocus
          className="absolute -top-3.5 -right-3.5 sm:-top-4 sm:-right-4 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#0B1528] shadow-[0_8px_24px_rgba(7,17,48,0.35)] ring-1 ring-black/10 hover:bg-[#0022B0] hover:text-white transition-colors inline-flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071130]"
        >
          <X className="w-5 h-5" strokeWidth={2.5} />
        </button>

        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_64px_rgba(7,17,48,0.5)]">
          <img
            src={POPUP_IMAGE_URL}
            alt="Voyager Pharmaceuticals Pvt. Ltd. wishing a Happy, Healthy, and Prosperous New Year 2027 to our valued healthcare partners, partner hospitals, medicine distributors, and pharmacies."
            className="block w-auto h-auto max-w-[min(86vw,540px)] max-h-[84vh] object-contain"
          />
        </div>
      </div>
    </div>
  );
}
