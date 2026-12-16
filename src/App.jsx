import { useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import OryxLogo from './components/OryxLogo'
import ProjectModal from './components/ProjectModal'
import {
  companyInfo,
  founders,
  heroMetrics,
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
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const CONTACT_API_URL =
  import.meta.env.VITE_CONTACT_API_URL ||
  'https://oryx-contact-form.us-oryx-dev.workers.dev/send-form'
const CONTACT_API_TOKEN =
  import.meta.env.VITE_CONTACT_API_TOKEN ||
  'b34a3b88683332ca0c84df5be472be612981342c264a682e7f0a94a4f4618d26'
const RECAPTCHA_SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
  '6LfCZEkuAAAAAOHUuXY_n0Wjl2-2rNmoxpCoYu72'

function getRecaptchaToken(action = 'contact_form') {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.grecaptcha) {
      reject(new Error('reCAPTCHA failed to load. Please refresh and try again.'))
      return
    }

    window.grecaptcha.ready(() => {
      window.grecaptcha
        .execute(RECAPTCHA_SITE_KEY, { action })
        .then(resolve)
        .catch(() => reject(new Error('reCAPTCHA verification failed. Please try again.')))
    })
  })
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: 'Web & SaaS Development',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState(null)

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  const visibleProjects =
    selectedCategory === 'All' && !showAllProjects
      ? filteredProjects.slice(0, 6)
      : filteredProjects

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    setFormStatus(null)
    setIsSubmitting(true)

    try {
      const captchaToken = await getRecaptchaToken('contact_form')

      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-form-token': CONTACT_API_TOKEN,
          'captcha-token': captchaToken,
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: `[Project Type: ${formState.service}]\n\n${formState.message.trim()}`,
        }),
      })

      if (!res.ok) {
        let errorMsg = 'Could not send your message. Please try again.'
        try {
          const data = await res.json()
          if (data?.error || data?.message) {
            errorMsg = data.error || data.message
          }
        } catch {
          // ignore non-JSON error body
        }
        throw new Error(errorMsg)
      }

      setFormStatus({
        type: 'success',
        message: `Message sent! We'll get back to you soon. You can also reach us at ${companyInfo.email}.`,
      })
      setFormState({
        name: '',
        email: '',
        service: 'Web & SaaS Development',
        message: '',
      })
    } catch (err) {
      setFormStatus({
        type: 'error',
        message:
          err?.message ||
          `Something went wrong. Please email us directly at ${companyInfo.email}.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="site-shell">
      <div className="ambient-bg" aria-hidden="true" />

      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand-link">
            <OryxLogo size={38} />
            <span className="brand-wordmark">
              Oryx<span>Dev</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-primary btn-sm">
              Start a Project
              <ArrowRight size={16} />
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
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
            href="#contact"
            className="btn btn-primary"
            onClick={() => setMobileMenuOpen(false)}
          >
            Start a Project
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                Software Development Studio · 5.0★ on Upwork
              </div>

              <h1 className="hero-title">
                Modern software and{' '}
                <span className="gradient-text">web architecture</span> built to scale.
              </h1>

              <p className="hero-subtitle">
                At <strong>OryxDev</strong>, we design and build web applications, SaaS platforms,
                e-commerce stores, IoT systems, and data pipelines backed by proven engineering
                standards, global clients, and 5.0★ Upwork contracts.
              </p>

              <div className="hero-cta-row">
                <a href="#projects" className="btn btn-primary">
                  Explore Projects
                  <ArrowRight size={17} />
                </a>
                <a href="#reviews" className="btn btn-secondary">
                  View 5.0★ Reviews
                </a>
              </div>

              <div className="hero-trust-row">
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} />
                  12 successful Upwork contracts
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} />
                  Web, SaaS, IoT &amp; QA
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} />
                  Global Remote
                </span>
              </div>
            </div>

            <div className="hero-panel">
              <div className="hero-panel-header">
                <div className="hero-panel-brand">
                  <OryxLogo size={42} />
                  <div>
                    <strong>OryxDev Engineering</strong>
                    <span>Real impact in production</span>
                  </div>
                </div>
                <span className="status-pill">
                  <Sparkles size={13} />
                  Available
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
                <span className="hero-stack-text">
                  <strong>Stack:</strong> React · TypeScript · Node · AWS
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Stack */}
        <section id="services" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">What we offer</div>
              <h2 className="section-title">End-to-end solutions for digital products</h2>
              <p className="section-desc">
                We combine full-stack development, clean interface design, and quality assurance to
                take ideas from prototype to production.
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
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header-row">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="section-kicker">Portfolio</div>
                <h2 className="section-title">Delivered projects &amp; applications</h2>
                <p className="section-desc">
                  Web platforms, IoT systems, e-commerce stores, and government solutions built for
                  measurable results.
                </p>
              </div>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(category)
                    setShowAllProjects(false)
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {visibleProjects.map((project) => (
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
                      View details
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

            {selectedCategory === 'All' && filteredProjects.length > 6 && (
              <div className="projects-more-row">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    if (showAllProjects) {
                      setShowAllProjects(false)
                      requestAnimationFrame(() => {
                        document
                          .getElementById('projects')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      })
                    } else {
                      setShowAllProjects(true)
                    }
                  }}
                >
                  {showAllProjects
                    ? 'Show less'
                    : `View all (${filteredProjects.length})`}
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Upwork Reviews */}
        <section id="reviews" className="section section-alt">
          <div className="container">
            <div className="section-header-row">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="section-kicker">Verified Reviews</div>
                <h2 className="section-title">Satisfied clients on Upwork</h2>
                <p className="section-desc">
                  Real testimonials from international clients across web development, interactive
                  overlays, AI UX/UI, and software QA.
                </p>
              </div>
            </div>

            <div className="upwork-banner">
              <div className="upwork-score">
                <div className="upwork-score-num">5.0</div>
                <div>
                  <div className="stars-row" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={18} fill="#FBBF24" stroke="#FBBF24" />
                    ))}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--gray)', marginTop: 4 }}>
                    Verified Upwork average
                  </div>
                </div>
              </div>

              <div className="upwork-meta-stats">
                <div className="upwork-stat">
                  <strong>30</strong>
                  <span>Jobs delivered</span>
                </div>
                <div className="upwork-stat">
                  <strong>100%</strong>
                  <span>Reliability &amp; delivery</span>
                </div>
                <a
                  href="https://www.upwork.com/freelancers/~01597e241e0ac0894f"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Upwork Profile
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="reviews-grid">
              {upworkReviews.map((review) => (
                <article key={review.id} className="review-card">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div className="review-header">
                      <div>
                        <h3 className="review-title">{review.title}</h3>
                        <div className="review-type">{review.contractType}</div>
                      </div>
                      <span className="review-badge">
                        <Star size={12} fill="#FBBF24" stroke="#FBBF24" />
                        {review.rating.toFixed(1)}
                      </span>
                    </div>

                    <blockquote className="review-quote" style={{ margin: 0 }}>
                      “{review.quote}”
                    </blockquote>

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
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">About OryxDev</div>
              <h2 className="section-title">Engineering driven by real outcomes</h2>
              <p className="section-desc">
                OryxDev was founded by Michael Padilla and Angel Cedillo, combining full-stack
                engineering, IoT telemetry, cloud infrastructure, and QA expertise for startups,
                e-commerce, and public-sector clients.
              </p>
            </div>

            <div className="founders-grid">
              {founders.map((founder) => (
                <article key={founder.id} className="founder-card">
                  <div className="founder-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <OryxLogo size={48} />
                      <div>
                        <h3 style={{ fontSize: '1.3rem' }}>{founder.name}</h3>
                        <p style={{ color: 'var(--cyan)', fontSize: '0.9rem', fontWeight: 600 }}>
                          {founder.role}
                        </p>
                      </div>
                    </div>

                    {(founder.link || founder.github) && (
                      <div className="founder-links">
                        {founder.link && (
                          <a
                            href={founder.link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="project-ext-link"
                          >
                            {founder.link.label}
                            <ExternalLink size={14} />
                          </a>
                        )}
                        {founder.github && (
                          <a
                            href={founder.github.url}
                            target="_blank"
                            rel="noreferrer"
                            className="project-ext-link"
                          >
                            {founder.github.label}
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <p className="founder-education">{founder.education}</p>

                  <p style={{ color: 'var(--gray)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {founder.summary}
                  </p>

                  <div className="honors-list">
                    {founder.highlights.map((item) => (
                      <div key={item} className="honor-item">
                        <Award size={17} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">Contact</div>
              <h2 className="section-title">Let&apos;s build your next digital product</h2>
              <p className="section-desc">
                Tell us what you need to build—web app, SaaS, e-commerce, cloud integration, or
                QA—and we&apos;ll get back to you with a clear proposal.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-card">
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>Direct channels</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '0.93rem' }}>
                    We work remotely with companies and founders across Latin America, the United
                    States, and Europe.
                  </p>
                </div>

                <div className="contact-links">
                  <a href={`mailto:${companyInfo.email}`} className="contact-row">
                    <span className="contact-row-icon">
                      <Mail size={18} />
                    </span>
                    <span>
                      <small>Email</small>
                      <strong>{companyInfo.email}</strong>
                    </span>
                  </a>

                  <div className="contact-row">
                    <span className="contact-row-icon">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <small>Location</small>
                      <strong>{companyInfo.location}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name or company"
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
                      placeholder="name@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-service">Project type</label>
                  <select
                    id="contact-service"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                  >
                    <option value="Web & SaaS Development">Web &amp; SaaS Development</option>
                    <option value="E-Commerce & CMS">E-Commerce &amp; CMS</option>
                    <option value="IoT, APIs & Cloud">IoT, APIs &amp; Cloud</option>
                    <option value="QA Engineering & UX/AI Testing">
                      QA Engineering &amp; UX/AI Testing
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Tell us about your project</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Goals, estimated scope, or reference links..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send inquiry
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                {formStatus?.type === 'success' && (
                  <div className="form-success" role="status">
                    <CheckCircle2 size={18} />
                    <span>{formStatus.message}</span>
                  </div>
                )}

                {formStatus?.type === 'error' && (
                  <div className="form-error" role="alert">
                    <AlertCircle size={18} />
                    <span>{formStatus.message}</span>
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
          <a href="#home" className="brand-link">
            <OryxLogo size={32} />
            <span className="brand-wordmark">
              Oryx<span>Dev</span>
            </span>
          </a>

          <p className="footer-copy">
            © {new Date().getFullYear()} OryxDev. All rights reserved.
          </p>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  )
}
