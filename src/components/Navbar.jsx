import { useEffect } from 'react';
import { X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import BrandLogo from './BrandLogo';
import SocialIcons from './SocialIcons';

export default function Navbar({
  isFixed,
  activeSection,
  isMenuOpen,
  onOpenMenu,
  onCloseMenu,
  language,
  onNavigate,
  copyright,
  rights,
}) {
  useEffect(() => {
    document.body.classList.toggle('menu-is-open', isMenuOpen);
    return () => document.body.classList.remove('menu-is-open');
  }, [isMenuOpen]);

  return (
    <>
      <div className="click-capture d-lg-none" onClick={onCloseMenu} aria-hidden="true" />

      <nav id="scrollspy" className={`navbar navbar-desctop ${isFixed ? 'fixed' : ''}`}>
        <div className="d-flex align-items-center position-relative w-100 navbar-inner">
          <a
            className="navbar-brand"
            href="#home"
            aria-label={`${PROFILE.fullName} — Home`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <BrandLogo />
          </a>

          <div className="container">
            <ul className="navbar-nav navbar-nav-desctop d-none d-lg-block">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                  >
                    {item.label[language]}
                  </a>
                </li>
              ))}
            </ul>

            <SocialIcons className="d-none d-lg-block" />
          </div>

          <button
            type="button"
            className="toggler d-block d-lg-none"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            onClick={onOpenMenu}
          >
            <span className="toggler-icon" />
            <span className="toggler-icon" />
            <span className="toggler-icon" />
          </button>
        </div>
      </nav>

      <nav className="navbar navbar-mobile d-lg-none" aria-label="Mobile Navigation">
        <button type="button" className="close" aria-label="Close navigation menu" onClick={onCloseMenu}>
          <X size={28} strokeWidth={1.75} />
        </button>

        <ul className="navbar-nav navbar-nav-mobile">
          {NAV_LINKS.map((item) => (
            <li key={item.id} className={activeSection === item.id ? 'active' : ''}>
              <a
                className="nav-link"
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                  onCloseMenu();
                }}
              >
                {item.label[language]}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-mobile-footer">
          <p className="mb-0">
            {copyright}. {rights}.
          </p>
        </div>
      </nav>
    </>
  );
}
