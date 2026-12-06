import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function Gallery({ onSelectImage }) {
  const { ref, isVisible } = useRevealOnScroll();

  const [wideShot, tealSofa, woodPlanters, billiards] = GALLERY_ITEMS;

  return (
    <section id="gallery" className="relative bg-[#FAF5EE] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C77F70]">
              Inside CAFE BREWTOPIA STA
            </span>
            <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#252321] sm:text-4xl lg:text-[2.85rem]">
              Step Inside{' '}
              <span className="font-medium italic text-[#174E4B]">
                Our Space.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8A6849] sm:text-base">
            Actual photographs of our Satara café—from glowing circular mirrors
            and teal velvet seating to fluted walnut walls and our pool room. Click
            any photograph to inspect it in full view.
          </p>
        </div>

        {/* Editorial Masonry Grid featuring all 4 supplied photos */}
        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {/* Large Wide Anchor (7 cols) */}
          <GalleryCard
            item={wideShot}
            index={0}
            onSelect={onSelectImage}
            className="md:col-span-7"
            imgClassName="aspect-[4/3] md:h-[420px] md:aspect-auto"
          />

          {/* Tall Portrait Accent (5 cols) */}
          <GalleryCard
            item={tealSofa}
            index={1}
            onSelect={onSelectImage}
            className="md:col-span-5"
            imgClassName="aspect-[4/5] md:h-[420px] md:aspect-auto"
          />

          {/* Second Row: Asymmetric 5 / 7 split */}
          <GalleryCard
            item={woodPlanters}
            index={2}
            onSelect={onSelectImage}
            className="md:col-span-5"
            imgClassName="aspect-[4/5] md:h-[400px] md:aspect-auto"
          />

          <GalleryCard
            item={billiards}
            index={3}
            onSelect={onSelectImage}
            className="md:col-span-7"
            imgClassName="aspect-[4/5] md:h-[400px] md:aspect-auto"
          />
        </div>
      </div>
    </section>
  );
}

function GalleryCard({ item, index, onSelect, className = '', imgClassName = '' }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      className={`group relative overflow-hidden rounded-[1.75rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-2 text-left shadow-[0_18px_45px_-22px_rgba(37,35,33,0.25)] transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174E4B] ${className}`}
      aria-label={`Open ${item.title} in lightbox`}
    >
      <div className="relative overflow-hidden rounded-[1.3rem] bg-[#252321]">
        <img
          src={item.src}
          alt={item.alt}
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${imgClassName}`}
          loading="lazy"
        />

        {/* Subtle gradient & hover inspect pill */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252321]/85 via-[#252321]/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

        <span className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF5EE]/90 text-[#174E4B] opacity-90 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FFFFFF]">
          <Expand className="h-4 w-4" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <span className="inline-block rounded-full bg-[#C77F70]/90 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFFFF]">
            {item.tag}
          </span>
          <h3 className="mt-2 font-['Playfair_Display'] text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
            {item.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F3E9DC]/85 sm:text-sm">
            {item.caption}
          </p>
        </div>
      </div>
    </button>
  );
}
