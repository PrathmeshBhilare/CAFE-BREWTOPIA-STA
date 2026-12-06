import { useEffect, useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ currentPage = 'home', onNavigateSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e, href) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF5EE]/92 backdrop-blur-md border-b border-[#8A6849]/15 shadow-[0_8px_30px_-18px_rgba(37,35,33,0.18)] py-3'
          : 'bg-[#F3E9DC]/75 backdrop-blur-sm py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Wordmark inspired by the café's circular LED mirror arches */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174E4B] rounded-lg"
          aria-label="CAFE BREWTOPIA STA Home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#C77F70]/50 bg-[#174E4B] text-[#F3E9DC] shadow-[0_0_0_3px_rgba(199,127,112,0.16)] transition-transform duration-300 group-hover:scale-105">
            <span className="font-['Playfair_Display'] text-base font-semibold italic tracking-tight">
              B
            </span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-['Playfair_Display'] text-base sm:text-lg font-semibold tracking-[0.04em] text-[#252321]">
              CAFE BREWTOPIA <span className="text-[#C77F70]">STA</span>
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A6849]">
              Satara · Est. Contemporary
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isMenuActive = currentPage === 'full-menu' && link.href === '#menu';
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative text-sm font-semibold tracking-wide transition-colors hover:text-[#174E4B] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:bg-[#C77F70] after:transition-all after:duration-300 hover:after:w-full ${
                  isMenuActive
                    ? 'text-[#174E4B] after:w-full'
                    : 'text-[#252321]/85 after:w-0'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="inline-flex items-center gap-2 rounded-full bg-[#174E4B] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all duration-300 hover:bg-[#103A38] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C77F70]"
          >
            <MapPin className="h-4 w-4 text-[#E9CCC4]" />
            Visit Us
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A6849]/25 bg-[#FFFFFF]/80 text-[#252321] transition-colors hover:bg-[#FFFFFF] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu-drawer"
        className={`overflow-hidden border-t border-[#8A6849]/15 bg-[#FAF5EE]/98 backdrop-blur-md transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#252321] transition-colors hover:bg-[#C77F70]/12 hover:text-[#174E4B]"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2.5 border-t border-[#8A6849]/15 pt-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174E4B] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#103A38]"
            >
              <MapPin className="h-4 w-4 text-[#E9CCC4]" />
              Visit Us in Satara
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center rounded-full border border-[#8A6849]/30 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#252321]"
            >
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
