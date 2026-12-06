import { Instagram, MapPin, Phone, ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onNavigateSection }) {
  const handleLinkClick = (e, href) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <footer className="bg-[#252321] text-[#F3E9DC]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 border-b border-[#F3E9DC]/12 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C77F70]/55 bg-[#174E4B] font-['Playfair_Display'] text-base font-semibold italic text-[#F3E9DC]">
                B
              </span>
              <span className="font-['Playfair_Display'] text-xl font-semibold tracking-wide text-[#FFFFFF]">
                CAFE BREWTOPIA <span className="text-[#C77F70]">STA</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F3E9DC]/72">
              Your favourite corner in Satara for good coffee, great food,
              comfortable seating, and unforgettable conversations with friends.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F3E9DC]/18 bg-[#F3E9DC]/5 px-4 py-2 text-xs font-semibold text-[#F3E9DC] transition-colors hover:border-[#C77F70] hover:bg-[#C77F70] hover:text-[#FFFFFF]"
              >
                <Instagram className="h-3.5 w-3.5" />
                {BUSINESS_INFO.instagramHandle}
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp (+91 97636 72293)"
                className="inline-flex items-center gap-2 rounded-full border border-[#F3E9DC]/18 bg-[#F3E9DC]/5 px-4 py-2 text-xs font-semibold text-[#F3E9DC] transition-colors hover:border-[#25D366]/70 hover:bg-[#174E4B] hover:text-[#FFFFFF]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#E9CCC4]" />
                WhatsApp
              </a>

              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F3E9DC]/18 bg-[#F3E9DC]/5 px-4 py-2 text-xs font-semibold text-[#F3E9DC] transition-colors hover:border-[#174E4B] hover:bg-[#174E4B] hover:text-[#FFFFFF]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Google Maps
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9CCC4]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-[#F3E9DC]/78 transition-colors hover:text-[#C77F70]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9CCC4]">
              Visit Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F3E9DC]/78">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C77F70]" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FFFFFF]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C77F70]" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#E9CCC4] transition-colors hover:text-[#FFFFFF]"
                >
                  Google Business Profile ({BUSINESS_INFO.googleRating} ★ ·{' '}
                  {BUSINESS_INFO.googleReviewCount} Reviews)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#F3E9DC]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CAFE BREWTOPIA STA. All rights reserved.</p>
          <p>Satara, Maharashtra · Website Prototype Presentation</p>
        </div>
      </div>
    </footer>
  );
}
