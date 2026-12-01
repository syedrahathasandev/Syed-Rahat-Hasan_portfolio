import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const DEFAULT_ROLES = [
  'Web Developer',
  // 'React Developer',
  // 'JavaScript Developer',
  // 'Frontend Developer',
];

export default function Hero({ scrollY, copy }) {
  const [loaded, setLoaded] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);

  const roles = copy.heroRoles || DEFAULT_ROLES;

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const currentWord = roles[roleIndex % roles.length];
    const speed = isDeleting ? 50 : 95;

    if (!isDeleting && typedText === currentWord) {
      const pause = window.setTimeout(() => setIsDeleting(true), 1400);
      return () => window.clearTimeout(pause);
    }

    if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      const nextLength = typedText.length + (isDeleting ? -1 : 1);
      setTypedText(currentWord.slice(0, nextLength));
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, roles]);

  const blurAmount = Math.min(scrollY / 100, 12);
  const parallaxY = Math.min(scrollY * 0.16, 120);

  return (
    <main id="home" className="masthead" role="main">
      <div className="hero-watermark" aria-hidden="true">
        {copy.heroWatermark || 'DEVELOPER'}
      </div>

      <div
        className={`opener blur-scroll ${loaded ? 'loaded' : ''}`}
        style={loaded && scrollY > 0 ? { filter: `blur(${blurAmount}px)` } : undefined}
      >
        <div className="container">
          <div className="row mx-0">
            <div className="col-md-7 col-lg-6 px-0">
              <p className="hero-hello text-dark mb-2">{copy.heroEyebrow}</p>

              <h1 className="hero-headline my-0">
                <span className="hero-line">
                  {copy.heroPrefix}{' '}
                  <span className="hero-name-solid">{copy.heroFirstName}</span>{' '}
                  <span className="hero-name-outline">{copy.heroLastName}</span>
                </span>
                <span className="hero-line">
                  {copy.heroRolePrefix}{' '}
                  <span className="hero-typed-role text-primary">
                    {typedText}
                    <span className="hero-cursor" aria-hidden="true">
                      |
                    </span>
                  </span>
                </span>
              </h1>

              <p className="hero-bio">{copy.heroBio}</p>

              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  download="Syed-Rahat-Hasan-CV.pdf"
                  className="hero-cta-btn"
                >
                  <Download size={16} strokeWidth={2.2} aria-hidden="true" />
                  <span>{copy.heroCta}</span>
                </a>
              ) : (
                <div>
                  <button
                    type="button"
                    className="hero-cta-btn"
                    onClick={() => {
                      setCvNotice(true);
                      window.setTimeout(() => setCvNotice(false), 2500);
                    }}
                  >
                    <Download size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>{copy.heroCta}</span>
                  </button>
                  {cvNotice && (
                    <p className="mt-2 mb-0 text-primary size-sm">CV file will be attached soon.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`hero-portrait-wrap ${loaded ? 'loaded' : ''}`}
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        aria-hidden="true"
      >
        <img
          src="/img/bg/rahat-portrait.png"
          alt="Syed Rahat Hasan"
          className="hero-portrait-img"
        />
      </div>
    </main>
  );
}
