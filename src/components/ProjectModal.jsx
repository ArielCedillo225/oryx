import { useEffect } from 'react'
import { ExternalLink, X, ArrowRight } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="project-category" style={{ marginBottom: 8 }}>
              {project.category} · {project.impact}
            </div>
            <h3 id="modal-project-title" style={{ fontSize: '1.5rem', marginBottom: 6 }}>
              {project.title}
            </h3>
            <p style={{ color: 'var(--gray)', fontSize: '0.92rem' }}>{project.client}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Cerrar detalle de proyecto"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--white)', fontSize: '0.98rem', lineHeight: 1.65 }}>
          {project.summary}
        </p>

        <ul className="modal-list">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="chip-list">
          {project.stack.map((tech) => (
            <span key={tech} className="chip chip-accent">
              {tech}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              Visitar {link.label}
              <ExternalLink size={15} />
            </a>
          ))}
          <a
            href="#contacto"
            className="btn btn-secondary btn-sm"
            onClick={onClose}
          >
            Cotizar proyecto similar
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}
