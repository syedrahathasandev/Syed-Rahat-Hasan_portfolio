import { useCallback, useEffect, useRef, useState } from 'react';

export function useScrollState(sectionIds) {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');
  const lockUntilRef = useRef(0);

  const selectSection = useCallback((id) => {
    setActiveSection(id);
    lockUntilRef.current = Date.now() + 750;
  }, []);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setScrollY(y);

      if (Date.now() < lockUntilRef.current) {
        rafId = null;
        return;
      }

      if (y <= 10) {
        setActiveSection(sectionIds[0] || 'home');
        rafId = null;
        return;
      }

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (atBottom && sectionIds.length > 0) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        rafId = null;
        return;
      }

      const threshold = 180;
      let current = sectionIds[0] || 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return {
    scrollY,
    isNavbarFixed: scrollY > 10,
    activeSection,
    selectSection,
  };
}
