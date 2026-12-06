import { Clock, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function ContactSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="contact" className="relative bg-[#FAF5EE] py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Details & Actions */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-7 shadow-[0_22px_50px_-24px_rgba(37,35,33,0.2)] sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C77F70]">
                Location & Contact
              </span>

              <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#252321] sm:text-4xl">
                Your Table{' '}
                <span className="font-medium italic text-[#174E4B]">
                  Is Waiting.
                </span>
              </h2>

              <p className="mt-2 text-sm font-semibold tracking-wide text-[#8A6849]">
                {BUSINESS_INFO.name}
              </p>

              <div className="mt-8 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3E9DC] text-[#174E4B]">
                    <MapPin className="h-5 w-5 text-[#C77F70]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6849]">
                      Visit Us
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#252321]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3E9DC] text-[#174E4B]">
                    <Phone className="h-5 w-5 text-[#C77F70]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6849]">
                      Phone
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-[#174E4B] transition-colors hover:text-[#C77F70]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3E9DC] text-[#174E4B]">
                    <Instagram className="h-5 w-5 text-[#C77F70]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6849]">
                      Instagram
                    </p>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-[#174E4B] transition-colors hover:text-[#C77F70]"
                    >
                      {BUSINESS_INFO.instagramHandle}
                    </a>
                  </div>
                </div>

                {/* Hours clearly marked for owner confirmation */}
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3E9DC] text-[#174E4B]">
                    <Clock className="h-5 w-5 text-[#C77F70]" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6849]">
                        Opening Hours
                      </p>
                      <span className="rounded-full bg-[#C77F70]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#AE6859]">
                        {BUSINESS_INFO.hoursNote}
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#252321]/80">
                      {BUSINESS_INFO.sampleHours.map((row) => (
                        <li key={row.day}>
                          <span className="font-semibold text-[#252321]">
                            {row.day}:
                          </span>{' '}
                          {row.time}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#8A6849]/15 pt-6">
              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#174E4B] px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#103A38]"
              >
                <Navigation className="h-4 w-4 text-[#E9CCC4]" />
                Get Directions
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#8A6849]/35 bg-[#FAF5EE] px-5 py-3.5 text-sm font-semibold text-[#252321] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C77F70] hover:bg-[#FFFFFF]"
              >
                <Phone className="h-4 w-4 text-[#C77F70]" />
                Call Now
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Maps */}
          <div className="flex flex-col overflow-hidden rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-3 shadow-[0_22px_50px_-24px_rgba(37,35,33,0.2)] lg:col-span-7">
            <div className="relative flex-1 overflow-hidden rounded-[1.5rem] bg-[#F3E9DC] min-h-[360px] lg:min-h-full">
              <iframe
                title="CAFE BREWTOPIA STA Satara Google Map"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="h-full min-h-[360px] w-full border-0 lg:min-h-[500px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-3 pb-1 text-xs text-[#8A6849]">
              <span>
                Located near YC College Road, Guruwar Peth · Satara 415001
              </span>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#174E4B] hover:text-[#C77F70]"
              >
                <Instagram className="h-3.5 w-3.5" />
                Follow {BUSINESS_INFO.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
