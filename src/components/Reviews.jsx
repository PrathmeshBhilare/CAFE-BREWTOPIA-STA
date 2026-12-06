import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, SAMPLE_REVIEW_PREVIEWS } from '../data/cafeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function Reviews() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="reviews" className="relative bg-[#F3E9DC] bg-fluted-subtle py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header + Google Rating Card */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C77F70]">
              Guest Appreciation
            </span>
            <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#252321] sm:text-4xl lg:text-[2.85rem]">
              Good Food.{' '}
              <span className="font-medium italic text-[#174E4B]">
                Happy Moments.
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8A6849] sm:text-base">
              Loved by guests across Satara for our welcoming ambience, warm
              seating, and memorable hangouts.
            </p>
          </div>

          {/* Verified Rating Summary */}
          <div className="flex flex-wrap items-center gap-5 rounded-[1.75rem] border border-[#8A6849]/20 bg-[#FFFFFF] px-6 py-5 shadow-[0_18px_40px_-24px_rgba(37,35,33,0.22)]">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-['Playfair_Display'] text-4xl font-semibold text-[#174E4B]">
                  {BUSINESS_INFO.googleRating}
                </span>
                <span className="text-base font-medium text-[#8A6849]">/ 5</span>
              </div>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6849]">
                {BUSINESS_INFO.googleReviewCount} Google Reviews
              </p>
            </div>

            <div className="h-10 w-[1px] bg-[#8A6849]/20 hidden sm:block" />

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1" aria-label="4.8 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#C77F70] text-[#C77F70]" />
                ))}
              </div>
              <a
                href={BUSINESS_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174E4B] transition-colors hover:text-[#C77F70]"
              >
                Read Verified Reviews on Google
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Three Clearly Labelled Sample Testimonial Preview Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SAMPLE_REVIEW_PREVIEWS.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between rounded-[1.75rem] border border-[#8A6849]/15 bg-[#FFFFFF]/90 p-6 shadow-[0_16px_38px_-24px_rgba(37,35,33,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C77F70]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#C77F70]/35 bg-[#C77F70]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#AE6859]">
                    {card.label}
                  </span>
                  <Quote className="h-5 w-5 text-[#C77F70]/55" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#252321]/80 italic sm:text-base">
                  &ldquo;{card.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#8A6849]/15 pt-4">
                <p className="text-sm font-semibold text-[#174E4B]">
                  {card.reviewerPlaceholder}
                </p>
                <p className="mt-0.5 text-xs text-[#8A6849]">{card.visitType}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Primary Google Business Profile CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href={BUSINESS_INFO.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#174E4B] bg-[#FFFFFF] px-7 py-3.5 text-sm font-semibold text-[#174E4B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174E4B] hover:text-[#FFFFFF]"
          >
            View Google Business Profile
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
