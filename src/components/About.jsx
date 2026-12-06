import { CAFE_PHOTOS } from '../data/cafeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const SPACE_HIGHLIGHTS = [
  { label: 'Terracotta & Backlit Mirrors', detail: 'Warm ambient LED arches' },
  { label: 'Deep Teal Sofa Seating', detail: 'Plush channeled lounge nooks' },
  { label: 'Walnut Wood & Greenery', detail: 'Fluted panels & indoor planters' },
  { label: 'Billiards & Hangout Zone', detail: 'Dedicated pool table room' },
];

export default function About() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="about" className="relative bg-[#FAF5EE] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Left: Overlapping Real Interior Editorial Composition */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div className="relative grid grid-cols-12 items-end gap-4 sm:gap-5">
            {/* Tall left frame: Wood Fluted Wall & Planters */}
            <div className="col-span-7 overflow-hidden rounded-[1.75rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-2 shadow-[0_18px_42px_-20px_rgba(37,35,33,0.22)]">
              <div className="overflow-hidden rounded-[1.25rem]">
                <img
                  src={CAFE_PHOTOS.woodPlantersMirror}
                  alt="Walnut vertical fluted panels, white chevron wall, indoor greenery, and backlit circular mirror at CAFE BREWTOPIA STA"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Overlapping right frame: Pool & Hangout Lounge */}
            <div className="col-span-5 -mt-8 space-y-4">
              <div className="rounded-2xl bg-[#C77F70]/15 p-4 border border-[#C77F70]/30">
                <p className="font-['Playfair_Display'] text-2xl font-semibold italic text-[#174E4B]">
                  Designed to linger.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#8A6849]">
                  Warm wood textures, soft pendants & room to unwind.
                </p>
              </div>

              <div className="overflow-hidden rounded-[1.5rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-2 shadow-[0_18px_42px_-20px_rgba(37,35,33,0.24)]">
                <div className="overflow-hidden rounded-[1.1rem]">
                  <img
                    src={CAFE_PHOTOS.billiardsLounge}
                    alt="Dedicated billiards and pool table lounge inside CAFE BREWTOPIA STA"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Narrative Copy */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C77F70]">
            Our Story & Space
          </span>

          <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#252321] sm:text-4xl lg:text-[2.85rem]">
            More Than Just{' '}
            <span className="font-medium italic text-[#174E4B]">a Café.</span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#252321]/80 sm:text-lg">
            A welcoming space where great food, refreshing drinks and good company
            come together. Whether you&apos;re catching up with friends, enjoying a
            relaxed meal or taking a little break,{' '}
            <span className="font-semibold text-[#174E4B]">BREWTOPIA</span> is
            here to make your moments special.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#8A6849] sm:text-base">
            Every corner of the café is crafted for comfort—from sunlit cream
            tables and glowing terracotta mirror arches to deep teal sofa nooks and
            an indoor pool room made for unhurried evenings in Satara.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {SPACE_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#8A6849]/15 bg-[#F3E9DC]/65 px-4 py-3.5 transition-colors hover:border-[#C77F70]/45 hover:bg-[#FFFFFF]"
              >
                <p className="text-sm font-semibold text-[#252321]">{item.label}</p>
                <p className="mt-0.5 text-xs text-[#8A6849]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
