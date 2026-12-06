import { ArrowRight, MapPin, Star } from 'lucide-react';
import { BUSINESS_INFO, CAFE_PHOTOS } from '../data/cafeData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F3E9DC] bg-fluted-subtle pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Soft warm radial ambience echoing the café's terracotta glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#C77F70]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-[#174E4B]/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Typography */}
        <div className="lg:col-span-6">
          <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#C77F70]/45 bg-[#FFFFFF]/75 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#C77F70]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6849]">
              {BUSINESS_INFO.tagline}
            </span>
          </div>

          <h1 className="animate-hero-2 mt-6 font-['Playfair_Display'] text-4xl font-semibold leading-[1.08] tracking-tight text-[#252321] sm:text-5xl lg:text-[3.75rem]">
            Good Coffee. <br className="hidden sm:inline" />
            Great Food.{' '}
            <span className="block font-medium italic text-[#C77F70] sm:mt-1">
              Better Moments.
            </span>
          </h1>

          <p className="animate-hero-3 mt-6 max-w-xl text-base leading-relaxed text-[#252321]/80 sm:text-lg">
            Your favourite corner in Satara for delicious food, refreshing drinks
            and unforgettable conversations—set amidst warm terracotta walls,
            glowing circular mirrors, and plush deep-teal seating.
          </p>

          <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#174E4B] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_14px_28px_-12px_rgba(23,78,75,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#103A38]"
            >
              Explore Our Menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#8A6849]/35 bg-[#FFFFFF]/80 px-6 py-3.5 text-sm font-semibold text-[#252321] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C77F70] hover:bg-[#FFFFFF]"
            >
              <MapPin className="h-4 w-4 text-[#C77F70]" />
              Find Our Café
            </a>
          </div>

          {/* Verified Google Rating Strip */}
          <div className="animate-hero-4 mt-10 flex flex-wrap items-center gap-5 border-t border-[#8A6849]/20 pt-6">
            <a
              href="#reviews"
              className="group inline-flex items-center gap-3 rounded-2xl bg-[#FFFFFF]/65 px-4 py-2.5 transition-colors hover:bg-[#FFFFFF]"
            >
              <div className="flex items-center gap-1 text-[#C77F70]" aria-hidden="true">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#C77F70]" />
                ))}
              </div>
              <div className="text-sm">
                <span className="font-semibold text-[#252321]">
                  {BUSINESS_INFO.googleRating} / 5
                </span>
                <span className="mx-1.5 text-[#8A6849]/50">•</span>
                <span className="text-[#8A6849] group-hover:text-[#174E4B]">
                  {BUSINESS_INFO.googleReviewCount} Google Reviews
                </span>
              </div>
            </a>

            <span className="text-xs font-medium tracking-wide text-[#8A6849]">
              Guruwar Peth, near YC College Road, Satara
            </span>
          </div>
        </div>

        {/* Right Column: Asymmetrical Real Interior Photo Composition */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Subtle Terracotta Arch Accent behind primary photo */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-4 hidden h-full w-full rounded-[2rem] border border-[#C77F70]/35 sm:block"
            />

            {/* Primary Hero Interior Image */}
            <figure className="relative overflow-hidden rounded-[2rem] border-4 border-[#FFFFFF] bg-[#252321] shadow-[0_24px_55px_-20px_rgba(37,35,33,0.32)] mirror-glow">
              <img
                src={CAFE_PHOTOS.interiorWide}
                alt="Inside CAFE BREWTOPIA STA in Satara showing terracotta walls, warm backlit circular mirrors, pendant lights, and cream dining tables"
                className="aspect-[4/3] w-full object-cover object-left transition-transform duration-700 hover:scale-[1.03]"
                loading="eager"
              />
              <figcaption className="flex items-center justify-between bg-[#252321]/88 px-5 py-3 text-xs text-[#F3E9DC] backdrop-blur-sm">
                <span className="font-medium tracking-wide">
                  Main Dining Room · Warm Backlit Mirrors & Pendant Lighting
                </span>
                <span className="hidden text-[#E9CCC4] sm:inline">Actual Interior</span>
              </figcaption>
            </figure>

            {/* Overlapping Secondary Detail Card: Deep Teal Sofa Alcove */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-8 sm:w-56 md:w-64">
              <div className="overflow-hidden rounded-2xl border-4 border-[#FAF5EE] bg-[#FFFFFF] shadow-[0_20px_40px_-15px_rgba(37,35,33,0.32)]">
                <img
                  src={CAFE_PHOTOS.tealSofaAlcove}
                  alt="Deep teal upholstered sofa seating against terracotta alcove wall at CAFE BREWTOPIA STA"
                  className="aspect-[4/3] w-full object-cover object-bottom transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                <div className="bg-[#174E4B] px-3.5 py-2 text-[#FFFFFF]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E9CCC4]">
                    Signature Lounge
                  </p>
                  <p className="text-xs text-[#F3E9DC]/90">
                    Deep teal sofa & terracotta nook
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
