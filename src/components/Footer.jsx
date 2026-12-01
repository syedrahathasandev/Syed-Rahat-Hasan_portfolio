import { forwardRef, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

const Footer = forwardRef(function Footer(
  { activeSection, language, onNavigate, copy },
  ref
) {
  const [email, setEmail] = useState('');
  const [subMessage, setSubMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setSubMessage('Please enter a value');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubMessage('Please enter a real email address');
      return;
    }
    setSubMessage('Awesome! We have sent you a confirmation email');
    setEmail('');
  };

  return (
    <footer ref={ref} className="site-footer bg-gray">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand & Direct Details */}
          <div className="footer-col">
            <a
              className="brand"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              {PROFILE.brand}
            </a>
            <p className="size-sm footer-fullname">{PROFILE.fullName}</p>

            <div className="footer-info-list">
              <div className="footer-info-item">
                <strong className="footer-heading-label">Location</strong>
                <span>{PROFILE.location}</span>
              </div>
              <div className="footer-info-item">
                <strong className="footer-heading-label">Phone</strong>
                <a href={`tel:${PROFILE.phone}`} className="text-body">
                  {PROFILE.phone}
                </a>
              </div>
              <div className="footer-info-item">
                <strong className="footer-heading-label">Email</strong>
                <a href={`mailto:${PROFILE.email}`} className="text-body">
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>

          {/* Menu Column */}
          <div className="footer-col">
            <strong className="footer-heading-label">Menu</strong>
            <ul className="navbar-nav menu footer-menu-list">
              {NAV_LINKS.map((item) => (
                <li key={item.id} className={activeSection === item.id ? 'active' : ''}>
                  <a
                    className="nav-link"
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
          </div>

          {/* Subscribe Column */}
          <div className="footer-col">
            <strong className="footer-heading-label">{copy.subscribeTitle}</strong>
            <p className="footer-sub-desc">{copy.subscribeDesc}</p>
            <form className="js-subscribe-form" onSubmit={handleSubscribe} noValidate>
              <div className="input-group">
                <input
                  id="mc-email"
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="input-group-append">
                  <button className="btn" type="submit">
                    Go
                  </button>
                </div>
              </div>
              {subMessage && (
                <label className="mc-label" htmlFor="mc-email" id="mc-notification">
                  {subMessage}
                </label>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="mb-0 footer-copyright">
            {copy.copyright} · {copy.rights}
          </p>

          <SocialIcons />
        </div>
      </div>
    </footer>
  );
});

export default Footer;
