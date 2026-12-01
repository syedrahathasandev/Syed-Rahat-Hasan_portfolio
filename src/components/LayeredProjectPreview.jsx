export default function LayeredProjectPreview({ project, compact = false }) {
  const hostLabel = project.liveUrl
    ? new URL(project.liveUrl).hostname
    : `${project.id}.app`;

  if (compact && project.liveUrl) {
    return (
      <div className={`compact-shot-frame compact-theme-${project.theme}`}>
        <div className="mini-ui-bar">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
          <div className="mini-ui-url">{hostLabel}</div>
        </div>
        <div className="compact-shot-body">
          <img src={project.image} alt={project.title} className="compact-shot-img" />
        </div>
      </div>
    );
  }

  return (
    <div className={`layered-stage layered-theme-${project.theme} ${compact ? 'is-compact' : ''}`}>
      {/* Back Left Screen */}
      <div className="layered-card layered-back-left" aria-hidden="true">
        <div className="mini-ui-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="mini-ui-block">
          <div className="mini-ui-line w-60" />
          <div className="mini-ui-line w-40" />
          <div className="mini-ui-grid">
            <div />
            <div />
          </div>
        </div>
      </div>

      {/* Back Right Screen */}
      <div className="layered-card layered-back-right" aria-hidden="true">
        <div className="mini-ui-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="mini-ui-block">
          <div className="mini-ui-hero-box" />
          <div className="mini-ui-line w-80" />
          <div className="mini-ui-line w-50" />
        </div>
      </div>

      {/* Center Foreground Screen */}
      <div className="layered-card layered-front">
        <div className="mini-ui-bar">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
          <div className="mini-ui-url">{hostLabel}</div>
        </div>

        <div className="mini-ui-front-body">
          <div className="mini-front-nav">
            <span className="mini-front-logo">{project.title}</span>
            <div className="mini-front-links">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="mini-front-hero">
            <div className="mini-front-copy">
              <span className="mini-front-badge">{project.category}</span>
              <div className="mini-front-title">{project.tagline}</div>
              <div className="mini-front-pills">
                {project.deliverables.slice(0, 3).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
            <div className="mini-front-thumb">
              <img src={project.image} alt="" />
            </div>
          </div>

          <div className="mini-front-cards">
            {project.deliverables.slice(0, 3).map((tech) => (
              <div key={tech} className="mini-front-card">
                <i />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
