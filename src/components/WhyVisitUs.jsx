import { Sparkles, UtensilsCrossed, Users, Armchair } from 'lucide-react';
import { WHY_VISIT_FEATURES } from '../data/cafeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const ICON_MAP = {
  Sparkles,
  UtensilsCrossed,
  Users,
  Armchair,
};

export default function WhyVisitUs() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section className="relative overflow-hidden bg-[#174E4B] py-20 text-[#F3E9DC] sm:py-26">
      {/* Subtle architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-10 h-80 w-80 rounded-full bg-[#C77F70]/15 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-section relative mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#E9CCC4]">
              Why Visit Us
            </span>
            <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-4xl">
              Crafted for{' '}
              <span className="font-medium italic text-[#E9CCC4]">
                Unforgettable
              </span>{' '}
              Everyday Moments.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F3E9DC]/78 sm:text-base">
            Inspired by the warmth of terracotta, deep teal comfort, and a space
            where friends naturally gather.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_VISIT_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.iconName] || Sparkles;
            return (
              <div
                key={feature.number}
                className="group relative flex flex-col justify-between rounded-[1.75rem] border border-[#F3E9DC]/14 bg-[#103A38]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C77F70]/55 hover:bg-[#103A38]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C77F70]/20 text-[#E9CCC4] ring-1 ring-[#C77F70]/35 transition-colors group-hover:bg-[#C77F70] group-hover:text-[#FFFFFF]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-['Playfair_Display'] text-xl font-semibold italic text-[#E9CCC4]/55">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-['Playfair_Display'] text-xl font-semibold text-[#FFFFFF]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F3E9DC]/78">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 h-[1px] w-10 bg-[#C77F70]/50 transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
