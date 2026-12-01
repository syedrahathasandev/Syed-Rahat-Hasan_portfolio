import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isProject = item.kind === 'project';
  const data = item.data;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          <X size={20} strokeWidth={1.8} />
        </button>

        <div className="modal-meta">
          <span className="text-primary font-weight-bold">{data.category}</span>
          <span>{isProject ? `${data.client} · ${data.year}` : data.date}</span>
        </div>

        <h3 className="mt-0 mb-4">{data.title}</h3>

        <img
          src={data.image}
          alt={data.title}
          className="w-100 mb-4"
          style={{ maxHeight: '380px', objectFit: 'cover' }}
        />

        <p className="mb-0">{isProject ? data.summary : data.fullText}</p>

        {isProject && data.deliverables && (
          <div className="modal-tags">
            {data.deliverables.map((tag) => (
              <span key={tag} className="modal-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {isProject && data.liveUrl && (
          <div className="mt-4">
            <a
              href={data.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-btn"
            >
              <ExternalLink size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>Visit Live Site</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
