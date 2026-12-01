import { useState } from 'react';
import { TECH_STACK_CATEGORIES, TECH_STACK_ITEMS } from '../data/portfolioData';
import Reveal from './Reveal';
import { TechLogo } from './TechLogos';

export default function TechStack({ copy }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleItems =
    selectedCategory === 'All'
      ? TECH_STACK_ITEMS
      : selectedCategory === 'Languages'
        ? TECH_STACK_ITEMS.filter(
            (item) => item.category === 'Languages' || item.id === 'javascript'
          )
        : TECH_STACK_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="skills" className="section pb-0">
      <div className="container">
        <div className="toolbox-header">
          <Reveal variant="fade-up">
            <h2 className="mt-0 mb-3 toolbox-title">
              {copy.techStackPre}
              <span className="text-primary">{copy.techStackAccent}</span>
              {copy.techStackPost}
            </h2>
            <div className="toolbox-subrow">
              <p className="works-subtitle mb-0">{copy.techStackSubtitle}</p>
              <div className="tech-filter-tabs" role="tablist" aria-label="Technology categories">
                {TECH_STACK_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    className={`tech-filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="fade-up">
          <div key={selectedCategory} className="tech-matrix-grid slide-fade">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="tech-matrix-cell"
                title={item.learning ? `${item.name} — Currently Learning` : item.name}
              >
                {item.learning && (
                  <span className="tech-learning-dot" aria-label="Currently learning" />
                )}
                <div className="tech-matrix-icon">
                  <TechLogo id={item.id} />
                </div>
                <span className="tech-matrix-name">{item.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
