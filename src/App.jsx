import { useState } from 'react'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Terminal,
  X,
} from 'lucide-react'
import OryxLogo from './components/OryxLogo'
import ProjectModal from './components/ProjectModal'
import {
  companyInfo,
  experienceTimeline,
  heroMetrics,
  honors,
  projectCategories,
  projects,
  services,
  techStack,
  upworkReviews,
} from './data/oryxData'

const serviceIcons = {
  Code2,
  ShoppingBag,
  Cpu,
  ShieldCheck,
}

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
]

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [activeProject, setActiveProject] = useState(null)
  const [reviewFilter, setReviewFilter] = useState('rated')
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: 'Desarrollo Web & SaaS',
    message: '',
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const filteredProjects =
    selectedCategory === 'Todos'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  const displayedReviews =
    reviewFilter === 'rated'
      ? upworkReviews.filter((item) => item.rating === 5.0)
      : upworkReviews

  const ratedCount = upworkReviews.filter((item) => item.rating === 5.0).length

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setFormState({
      name: '',
      email: '',
      service: 'Desarrollo Web & SaaS',
      message: '',
    })
  }

  return (
    <div className="site-shell">
      <div className="ambient-bg" aria-hidden="true" />

      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand-link">
            <OryxLogo size={38} />
            <span className="brand-wordmark">
              Oryx<span>Dev</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#contacto" className="btn btn-primary btn-sm">
              Iniciar Proyecto
              <ArrowRight size={16} />
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="btn btn-primary"
            onClick={() => setMobileMenuOpen(false)}
          >
            Iniciar Proyecto
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="inicio" className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                Estudio de Desarrollo de Software · 5.0★ en Upwork
              </div>

              <h1 className="hero-title">
                Software moderno y{' '}
                <span className="gradient-text">arquitectura web</span> diseñada para escalar.
              </h1>

              <p className="hero-subtitle">
                En <strong>OryxDev</strong> diseñamos y construimos aplicaciones web, plataformas
                SaaS, tiendas e-commerce, sistemas IoT y pipelines de datos con estándares de
                ingeniería comprobados en clientes globales y contratos 5.0★ en Upwork.
              </p>

              <div className="hero-cta-row">
                <a href="#proyectos" className="btn btn-primary">
                  Explorar Proyectos
                  <ArrowRight size={17} />
                </a>
                <a href="#resenas" className="btn btn-secondary">
                  Ver Reseñas 5.0★
                </a>
              </div>

              <div className="hero-trust-row">
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} />
                  12 contratos exitosos en Upwork
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} />
                  Web, SaaS, IoT &amp; QA
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} />
                  Remoto Global
                </span>
              </div>
            </div>

            <div className="hero-panel">
              <div className="hero-panel-header">
                <div className="hero-panel-brand">
                  <OryxLogo size={42} />
                  <div>
                    <strong>OryxDev Engineering</strong>
                    <span>Impacto real en producción</span>
                  </div>
                </div>
                <span className="status-pill">
                  <Sparkles size={13} />
                  Disponible
                </span>
              </div>

              <div className="metrics-grid">
                {heroMetrics.map((metric) => (
                  <div key={metric.label} className="metric-card">
                    <div className="metric-value">
                      {metric.value}
                      <span>{metric.suffix}</span>
                    </div>
                    <p className="metric-label">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="hero-code-strip">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Terminal size={16} color="var(--cyan)" />
                  <code>stack: React · TypeScript · Node · Go · AWS</code>
                </span>
                <span style={{ color: 'var(--gray)', fontSize: '0.78rem' }}>v2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Stack */}
        <section id="servicios" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">Capacidades &amp; Ingeniería</div>
              <h2 className="section-title">Soluciones end-to-end para productos digitales</h2>
              <p className="section-desc">
                Combinamos desarrollo full-stack, diseño de interfaces limpias y aseguramiento de
                calidad para llevar ideas desde el prototipo hasta producción.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon] || Code2
                return (
                  <article key={service.id} className="service-card">
                    <div className="service-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                )
              })}
            </div>

            <div className="stack-panel">
              {techStack.map((category) => (
                <div key={category.group} className="stack-group">
                  <h4>{category.group}</h4>
                  <div className="chip-list">
                    {category.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Showcase */}
        <section id="proyectos" className="section">
          <div className="container">
            <div className="section-header-row">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="section-kicker">Portafolio</div>
                <h2 className="section-title">Proyectos y aplicaciones entregadas</h2>
                <p className="section-desc">
                  Plataformas web, sistemas IoT, tiendas e-commerce y soluciones gubernamentales
                  construidas con resultados medibles.
                </p>
              </div>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filtrar proyectos por categoría">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div>
                    <div className="project-top">
                      <span className="project-category">{project.category}</span>
                      <span className="project-impact">{project.impact}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-client">{project.client}</div>
                    <p className="project-summary">{project.summary}</p>

                    <div className="chip-list">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="project-link-btn"
                      onClick={() => setActiveProject(project)}
                    >
                      Ver detalles
                      <ArrowRight size={15} />
                    </button>

                    {project.links[0] && (
                      <a
                        href={project.links[0].url}
                        target="_blank"
                        rel="noreferrer"
                        className="project-ext-link"
                      >
                        {project.links[0].label}
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Upwork Reviews */}
        <section id="resenas" className="section section-alt">
          <div className="container">
            <div className="section-header-row">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="section-kicker">Reseñas Verificadas</div>
                <h2 className="section-title">Clientes satisfechos en Upwork</h2>
                <p className="section-desc">
                  Testimonios reales de clientes internacionales en desarrollo web, overlays
                  interactivos, UX/UI para IA y QA de software.
                </p>
              </div>

              <div className="filter-bar" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className={`filter-pill ${reviewFilter === 'rated' ? 'active' : ''}`}
                  onClick={() => setReviewFilter('rated')}
                >
                  Reseñas 5.0★ ({ratedCount})
                </button>
                <button
                  type="button"
                  className={`filter-pill ${reviewFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setReviewFilter('all')}
                >
                  Todos los Contratos ({upworkReviews.length})
                </button>
              </div>
            </div>

            <div className="upwork-banner">
              <div className="upwork-score">
                <div className="upwork-score-num">5.0</div>
                <div>
                  <div className="stars-row" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={18} fill="#FBBF24" stroke="#FBBF24" />
                    ))}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--gray)', marginTop: 4 }}>
                    Promedio verificado en Upwork
                  </div>
                </div>
              </div>

              <div className="upwork-meta-stats">
                <div className="upwork-stat">
                  <strong>{ratedCount} / {ratedCount}</strong>
                  <span>Reseñas con 5.0★</span>
                </div>
                <div className="upwork-stat">
                  <strong>{upworkReviews.length}</strong>
                  <span>Contratos entregados</span>
                </div>
                <div className="upwork-stat">
                  <strong>100%</strong>
                  <span>Confiabilidad y entrega</span>
                </div>
              </div>
            </div>

            <div className="reviews-grid">
              {displayedReviews.map((review) => (
                <article key={review.id} className="review-card">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div className="review-header">
                      <div>
                        <h3 className="review-title">{review.title}</h3>
                        <div className="review-type">{review.contractType}</div>
                      </div>
                      {review.rating ? (
                        <span className="review-badge">
                          <Star size={12} fill="#FBBF24" stroke="#FBBF24" />
                          {review.rating.toFixed(1)}
                        </span>
                      ) : (
                        <span className="review-badge review-badge-contract">Verificado</span>
                      )}
                    </div>

                    {review.quote && (
                      <blockquote className="review-quote" style={{ margin: 0 }}>
                        “{review.quote}”
                      </blockquote>
                    )}

                    <p className="review-highlight">{review.highlight}</p>
                  </div>

                  <div className="chip-list">
                    {review.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About & Experience */}
        <section id="trayectoria" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">Sobre OryxDev</div>
              <h2 className="section-title">Ingeniería liderada por resultados reales</h2>
              <p className="section-desc">
                OryxDev nace de la experiencia de {companyInfo.founder} desarrollando software
                productivo para startups, agroindustria IoT, e-commerce y sector público.
              </p>
            </div>

            <div className="about-grid">
              <div className="founder-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <OryxLogo size={52} />
                  <div>
                    <h3 style={{ fontSize: '1.3rem' }}>{companyInfo.founder}</h3>
                    <p style={{ color: 'var(--cyan)', fontSize: '0.9rem', fontWeight: 600 }}>
                      {companyInfo.role}
                    </p>
                  </div>
                </div>

                <p style={{ color: 'var(--gray)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                  Enfoque obsesivo por la claridad del código, velocidad de entrega y experiencia de
                  usuario. Desde plataformas IoT y APIs REST hasta rediseños web y aseguramiento de
                  calidad para productos con inteligencia artificial.
                </p>

                <div className="honors-list">
                  {honors.map((honor) => (
                    <div key={honor} className="honor-item">
                      <Award size={17} />
                      <span>{honor}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="timeline">
                {experienceTimeline.map((item) => (
                  <article key={`${item.org}-${item.period}`} className="timeline-item">
                    <div className="timeline-top">
                      <h3 className="timeline-role">{item.role}</h3>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <div className="timeline-org">{item.org}</div>
                    <ul className="timeline-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">Contacto</div>
              <h2 className="section-title">Construyamos tu próximo producto digital</h2>
              <p className="section-desc">
                Cuéntanos qué necesitas desarrollar — web app, SaaS, e-commerce, integración cloud
                o QA — y te responderemos con una propuesta clara.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-card">
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>Canales directos</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '0.93rem' }}>
                    Trabajamos de forma remota con empresas y emprendedores en Latinoamérica,
                    Estados Unidos y Europa.
                  </p>
                </div>

                <div className="contact-links">
                  <a href={`mailto:${companyInfo.email}`} className="contact-row">
                    <span className="contact-row-icon">
                      <Mail size={18} />
                    </span>
                    <span>
                      <small>Correo electrónico</small>
                      <strong>{companyInfo.email}</strong>
                    </span>
                  </a>

                  <a
                    href={companyInfo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-row"
                  >
                    <span className="contact-row-icon">
                      <Globe size={18} />
                    </span>
                    <span>
                      <small>Sitio web &amp; GitHub</small>
                      <strong>mikadifo.com</strong>
                    </span>
                  </a>

                  <div className="contact-row">
                    <span className="contact-row-icon">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <small>Ubicación</small>
                      <strong>{companyInfo.location}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Nombre</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Tu nombre o empresa"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="nombre@empresa.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-service">Tipo de proyecto</label>
                  <select
                    id="contact-service"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                  >
                    <option value="Desarrollo Web & SaaS">Desarrollo Web &amp; SaaS</option>
                    <option value="E-Commerce & CMS">E-Commerce &amp; CMS</option>
                    <option value="IoT, APIs & Cloud">IoT, APIs &amp; Cloud</option>
                    <option value="QA Engineering & UX/AI Testing">
                      QA Engineering &amp; UX/AI Testing
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Cuéntanos sobre tu proyecto</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Objetivos, alcance estimado o enlace de referencia..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Enviar consulta
                  <ArrowRight size={17} />
                </button>

                {formSubmitted && (
                  <div className="form-success" role="status">
                    <CheckCircle2 size={18} />
                    ¡Mensaje recibido! También puedes escribirnos directamente a{' '}
                    {companyInfo.email}.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#inicio" className="brand-link">
            <OryxLogo size={32} />
            <span className="brand-wordmark">
              Oryx<span>Dev</span>
            </span>
          </a>

          <div className="footer-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <p className="footer-copy">
            © {new Date().getFullYear()} OryxDev. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  )
}
