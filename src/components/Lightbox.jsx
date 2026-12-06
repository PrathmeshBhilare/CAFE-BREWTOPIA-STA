import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/cafeData';

export default function Lightbox({ activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate(
          (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, onClose, onNavigate]);

  if (!isOpen) return null;

  const item = GALLERY_ITEMS[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252321]/92 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo lightbox: ${item.title}`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[1.75rem] border border-[#F3E9DC]/15 bg-[#1B1918] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#F3E9DC]/10 px-5 py-3.5 text-[#F3E9DC]">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#C77F70]/25 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#E9CCC4]">
              {activeIndex + 1} / {GALLERY_ITEMS.length}
            </span>
            <span className="text-sm font-semibold">{item.title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3E9DC]/10 text-[#F3E9DC] transition-colors hover:bg-[#C77F70] hover:text-[#FFFFFF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative flex flex-1 items-center justify-center bg-[#121110] p-4 sm:p-6">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[68vh] w-auto rounded-xl object-contain shadow-lg"
          />

          <button
            type="button"
            onClick={() =>
              onNavigate(
                (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              )
            }
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#252321]/80 text-[#FFFFFF] ring-1 ring-[#F3E9DC]/25 backdrop-blur-sm transition-colors hover:bg-[#174E4B] sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex + 1) % GALLERY_ITEMS.length)
            }
            aria-label="Next photo"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#252321]/80 text-[#FFFFFF] ring-1 ring-[#F3E9DC]/25 backdrop-blur-sm transition-colors hover:bg-[#174E4B] sm:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption */}
        <div className="border-t border-[#F3E9DC]/10 bg-[#1B1918] px-6 py-4 text-sm text-[#F3E9DC]/85">
          {item.caption}
        </div>
      </div>
    </div>
  );
}
