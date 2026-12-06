import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import FullMenuPage from './components/FullMenuPage';
import WhyVisitUs from './components/WhyVisitUs';
import Gallery from './components/Gallery';
import Lightbox from './components/Lightbox';
import Reviews from './components/Reviews';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function isMenuRoute() {
  return window.location.hash === '#/menu';
}

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(() =>
    isMenuRoute() ? 'full-menu' : 'home'
  );
  const [fullMenuCategory, setFullMenuCategory] = useState('all');

  useEffect(() => {
    const syncRoute = () => {
      if (isMenuRoute()) {
        setCurrentPage('full-menu');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleOpenFullMenu = useCallback((categoryId = 'all') => {
    setFullMenuCategory(categoryId);
    setCurrentPage('full-menu');
    if (window.location.hash !== '#/menu') {
      window.history.pushState(null, '', '#/menu');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionHash = '#home') => {
      const targetId = sectionHash.replace(/^#/, '');

      if (currentPage !== 'home') {
        setCurrentPage('home');
        window.history.pushState(null, '', sectionHash || '#home');
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (!targetId || targetId === 'home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              document
                .getElementById(targetId)
                ?.scrollIntoView({ behavior: 'smooth' });
            }
          }, 40);
        });
        return;
      }

      if (!targetId || targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [currentPage]
  );

  return (
    <div className="min-h-screen bg-[#F3E9DC] text-[#252321]">
      <Navbar
        currentPage={currentPage}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {currentPage === 'full-menu' ? (
          <FullMenuPage
            initialCategoryId={fullMenuCategory}
            onBackHome={() => handleNavigateSection('#menu')}
            onNavigateSection={handleNavigateSection}
          />
        ) : (
          <>
            <Hero />
            <About />
            <MenuSection onOpenFullMenu={handleOpenFullMenu} />
            <WhyVisitUs />
            <Gallery onSelectImage={(idx) => setLightboxIndex(idx)} />
            <Reviews />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />
      <BackToTop />

      <Lightbox
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
