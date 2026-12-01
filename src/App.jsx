import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import AboutMe from './components/AboutMe';
import Contact from './components/Contact';
import DetailModal from './components/DetailModal';
import EducationTraining from './components/EducationTraining';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import TechStack from './components/TechStack';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import WorksGrid from './components/WorksGrid';
import { NAV_LINKS, SITE_COPY } from './data/portfolioData';
import { useScrollState } from './hooks/useScrollState';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const language = 'Eng';
  const [modalItem, setModalItem] = useState(null);
  const [footerMargin, setFooterMargin] = useState(0);

  const footerRef = useRef(null);
  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), []);
  const { scrollY, isNavbarFixed, activeSection, selectSection } = useScrollState(sectionIds);

  const copy = SITE_COPY[language];

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 220);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateFooterSpace = () => {
      if (window.innerWidth >= 992 && footerRef.current) {
        setFooterMargin(footerRef.current.offsetHeight);
      } else {
        setFooterMargin(0);
      }
    };

    updateFooterSpace();
    window.addEventListener('resize', updateFooterSpace);

    let observer;
    if (typeof ResizeObserver !== 'undefined' && footerRef.current) {
      observer = new ResizeObserver(updateFooterSpace);
      observer.observe(footerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateFooterSpace);
      if (observer) observer.disconnect();
    };
  }, []);

  const handleNavigate = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (target) {
        selectSection(id);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [selectSection]
  );

  return (
    <>
      <div className={`loader ${isLoaded ? 'is-hidden' : ''}`} aria-hidden={isLoaded}>
        <div className="spinner">
          <div className="double-bounce1" />
          <div className="double-bounce2" />
        </div>
      </div>

      <Navbar
        isFixed={isNavbarFixed}
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        onOpenMenu={() => setIsMenuOpen(true)}
        onCloseMenu={() => setIsMenuOpen(false)}
        language={language}
        onNavigate={handleNavigate}
        copyright={copy.copyright}
        rights={copy.rights}
      />

      <div className="wrapper" style={footerMargin ? { marginBottom: `${footerMargin}px` } : undefined}>
        <Hero scrollY={scrollY} copy={copy} />

        <div className="content">
          <TechStack copy={copy} />
          <WorksGrid
            copy={copy}
            onSelectProject={(project) => setModalItem({ kind: 'project', data: project })}
          />
          <EducationTraining title={copy.educationTitle} />
          {/* <AboutMe copy={copy} /> */}
          <TestimonialsCarousel copy={copy} />
          <Contact copy={copy} />
        </div>
      </div>

      <Footer
        ref={footerRef}
        activeSection={activeSection}
        language={language}
        onNavigate={handleNavigate}
        copy={copy}
      />

      <DetailModal item={modalItem} onClose={() => setModalItem(null)} />
    </>
  );
}
