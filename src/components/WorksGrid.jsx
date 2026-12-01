import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { FEATURED_PROJECTS, MORE_PROJECTS, PROFILE } from '../data/portfolioData';
import LayeredProjectPreview from './LayeredProjectPreview';
import Reveal from './Reveal';

export default function WorksGrid({ copy, onSelectProject }) {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });
  const [showAllMore, setShowAllMore] = useState(false);

  const visibleMoreProjects = showAllMore ? MORE_PROJECTS : MORE_PROJECTS.slice(0, 4);

  const handleRowMove = (e) => {
    setPointerPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="works" className="section pb-0">
      <div className="container">
        <div className="works-header-left">
          <Reveal variant="fade-up">
            <h2 className="mt-0 mb-3">{copy.latestWorks}</h2>
            <p className="works-subtitle mb-0">
              {copy.worksSubtitlePre}
              <span className="text-primary">{copy.worksSubtitleAccent}</span>
              {copy.worksSubtitlePost}
            </p>
          </Reveal>
        </div>

        {/* Top 2 Featured Projects */}
        <div className="featured-works-grid">
          {FEATURED_PROJECTS.map((project, index) => (
            <Reveal key={project.id} variant="curtain" delay={index * 120}>
              <article className="featured-work-card">
                <button
                  type="button"
                  className="featured-work-visual-btn"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open details for ${project.title}`}
                >
                  <LayeredProjectPreview project={project} />
                </button>

                <div className="featured-work-body">
                  <div className="featured-work-kicker">
                    <span>{project.num}</span>
                    <span>//</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2 mb-2 featured-work-title">
                    <button
                      type="button"
                      className="featured-title-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      {project.title}
                    </button>
                  </h3>

                  <div className="featured-work-status">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{project.status}</span>
                    <span>·</span>
                    <span>{project.client}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>

                  <p className="featured-work-desc">{project.summary}</p>

                  <div className="featured-work-stack">
                    {project.deliverables.map((tech) => (
                      <span key={tech} className="work-tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="featured-work-actions">
                    <button
                      type="button"
                      className="work-action-link"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>Project Case</span>
                      <ArrowUpRight size={14} strokeWidth={2} />
                    </button>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-action-link is-muted"
                    >
                      <span>Source</span>
                      <ArrowUpRight size={14} strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* More Work Clean Editorial Table/List */}
        <div className="more-work-wrap">
          <div className="more-work-header">
            <h4 className="my-0">{copy.moreWorkTitle}</h4>
            <span className="more-work-hint">{copy.moreWorkHint}</span>
          </div>

          <div className="more-work-list" onMouseLeave={() => setHoveredRow(null)}>
            {visibleMoreProjects.map((project, idx) => (
              <Reveal key={project.id} variant="fade-up" delay={idx * 45}>
                <div
                  role="button"
                  tabIndex={0}
                  className={`more-work-row ${hoveredRow?.id === project.id ? 'is-hovered' : ''}`}
                  onMouseEnter={(e) => {
                    setHoveredRow(project);
                    handleRowMove(e);
                  }}
                  onMouseMove={handleRowMove}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                >
                  <div className="more-work-col-left">
                    <span className="more-work-num">{project.num}</span>
                    <div className="more-work-title-block">
                      <div className="more-work-name">{project.title}</div>
                      <div className="more-work-tags">
                        {project.deliverables.slice(0, 4).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="more-work-col-mid">
                    <div className="more-work-tagline">{project.tagline}</div>
                    <p className="more-work-summary mb-0">{project.summary}</p>
                  </div>

                  <div className="more-work-col-right">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="more-work-live-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={12} strokeWidth={2.2} aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}
                    <span className="more-work-meta">
                      {project.client} · {project.year}
                    </span>
                    <span className="more-work-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={1.8} />
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="more-work-footer">
            {MORE_PROJECTS.length > 4 && (
              <button
                type="button"
                className="more-work-all-btn"
                onClick={() => setShowAllMore((prev) => !prev)}
              >
                <span>
                  {showAllMore
                    ? 'Show fewer'
                    : `All ${FEATURED_PROJECTS.length + MORE_PROJECTS.length} projects`}
                </span>
                <ArrowRight size={15} strokeWidth={1.8} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Floating Hover Preview on Desktop */}
      {hoveredRow && (
        <div
          className="floating-row-preview d-none d-lg-block"
          style={{
            left: `${Math.max(16, Math.min(pointerPos.x + 28, window.innerWidth - 360))}px`,
            top: `${Math.max(24, Math.min(pointerPos.y - 110, window.innerHeight - 250))}px`,
          }}
          aria-hidden="true"
        >
          <LayeredProjectPreview project={hoveredRow} compact />
        </div>
      )}
    </section>
  );
}
