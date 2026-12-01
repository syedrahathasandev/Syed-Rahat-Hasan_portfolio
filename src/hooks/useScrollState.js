import { useEffect, useState } from 'react';

export function useScrollState(sectionIds) {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setScrollY(y);

      const probe = y + 160;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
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
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return {
    scrollY,
    isNavbarFixed: scrollY > 10,
    activeSection,
  };
}
