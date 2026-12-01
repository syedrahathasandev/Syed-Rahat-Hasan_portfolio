import { Code2, Database, Layers } from 'lucide-react';
import Reveal from './Reveal';

export default function AboutMe({ copy }) {
  return (
    <section id="about" className="section pb-0">
      <div className="container">
        <div className="about-split-grid">
          {/* Left Portrait */}
          <Reveal variant="fade-right" className="about-photo-col">
            <div className="about-portrait-frame">
              <img
                src="/img/bg/rahat-portrait.png"
                alt="Syed Rahat Hasan"
                className="about-portrait-img"
              />
            </div>
          </Reveal>

          {/* Right Bio + 3 Pill Highlights */}
          <Reveal variant="fade-up" delay={90} className="about-copy-col">
            <span className="about-me-kicker">{copy.aboutEyebrow}</span>
            <h2 className="mt-2 mb-3 about-me-heading">{copy.aboutHeading}</h2>
            <div className="about-me-divider" />
            <p className="about-me-bio">{copy.aboutBio}</p>

            <div className="about-pill-row">
              <div className="about-pill-card">
                <span className="about-pill-icon is-cyan" aria-hidden="true">
                  <Code2 size={24} strokeWidth={1.8} />
                </span>
                <span className="about-pill-label">FRONTEND</span>
              </div>

              <div className="about-pill-card">
                <span className="about-pill-icon is-dark" aria-hidden="true">
                  <Layers size={24} strokeWidth={1.8} />
                </span>
                <span className="about-pill-label">UI DESIGN</span>
              </div>

              <div className="about-pill-card">
                <span className="about-pill-icon is-red" aria-hidden="true">
                  <Database size={24} strokeWidth={1.8} />
                </span>
                <span className="about-pill-label">BACKEND</span>
                <strong className="about-pill-value is-small">Learning</strong>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
