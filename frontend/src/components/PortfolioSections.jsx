import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { aboutRows, certifications, navItems, personal, portfolio, projects, skills } from '../data/portfolio';

export function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function Navigation({ activeSection, menuOpen, scrolled, onToggle, onNavigate }) {
  return <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}><nav className="nav container" aria-label="Primary navigation"><a className="brand brand-wordmark" href="#top" onClick={() => onNavigate('About')}>{portfolio.name}</a><div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>{navItems.map((item) => <button key={item} className={activeSection === item ? 'active' : ''} onClick={() => onNavigate(item)}>{activeSection === item && <span className="active-dot" />}{item}</button>)}</div><button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={onToggle}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button></nav></header>;
}

export function Hero({ onNavigate }) {
  return <section className="hero container"><div className="hero-copy"><Reveal><div className="eyebrow hero-eyebrow"><span className="status-dot" /> PERSONAL PORTFOLIO <span className="eyebrow-line" /> 2026</div></Reveal><Reveal delay={0.08}><h1><span className="hero-greeting">Hi, I'm</span><em className="hero-name"><span>Gemma</span><span>Rasya Alfairis</span></em><span className="hero-role">{personal.role}</span></h1></Reveal><Reveal delay={0.16}><p className="hero-intro">An Information Systems student interested in software development, backend systems, frontend development, and application development.</p></Reveal><Reveal delay={0.23}><div className="hero-actions"><button className="button button-primary" onClick={() => onNavigate('Projects')}>View My Work <ArrowUpRight size={16} /></button><button className="button button-quiet" onClick={() => onNavigate('Contact')}>Contact Me <span>-&gt;</span></button></div></Reveal><Reveal delay={0.3}><div className="hero-meta"><span><span className="meta-number">01</span> BASED IN <b>{personal.location}</b></span><span><span className="meta-number">02</span> FOCUS <b>PRODUCT + SYSTEMS</b></span></div></Reveal></div><Reveal className="hero-visual" delay={0.18}><div className="photo-frame"><div className="photo-placeholder"><img src="/assets/profile.jpg" alt="Gemma Rasya Alfairis" /></div></div></Reveal></section>;
}

export function AboutSection() {
  return <section id="about" className="section container about"><Reveal><SectionHeading eyebrow="01 / About" title={<>From networks<br /><em>to systems.</em></>} text="I started with Computer and Network Engineering in vocational school, and now study Information Systems at UIN Sunan Ampel Surabaya. Along the way I've worked on a portfolio website, a UI/UX design for a study app, and IT risk and security audit projects for schools. I like understanding how things work, then making them simpler to use." /></Reveal><Reveal className="about-side" delay={0.12}><div className="info-card">{aboutRows.map(([label, value]) => <div className="info-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></Reveal></section>;
}

export function SkillsSection() {
  return <section id="skills" className="section skills-section"><div className="container"><Reveal><SectionHeading eyebrow="02 / Capabilities" title={<>Tools for turning<br /><em>thought into form.</em></>} /></Reveal><div className="skills-grid">{skills.map(({ label, icon: Icon, items }, index) => <Reveal key={label} delay={index * 0.07}><article className="skill-card"><div className="skill-card-top"><span>{label}</span><Icon size={18} /></div><div className="chip-list">{items.map((item) => <span className="chip" key={item}>{item}</span>)}</div></article></Reveal>)}</div></div></section>;
}

export function ProjectCard({ project, index, onOpen, onOpenDetails }) {
  const hasDemoLink = Boolean(project.demo && project.demo !== '#');
  const hasGallery = Boolean(project.gallery?.length);
  const hasFeatures = Boolean(project.features?.length);
  const isContain = project.coverFit === 'contain';

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <button
        className={`project-art art-${project.tone}`}
        onClick={() => hasGallery && onOpen(project)}
        aria-label={hasGallery ? `View ${project.title} images` : `${project.title} project preview`}
        style={{ cursor: hasGallery ? 'pointer' : 'default', width: '100%', border: 'none', padding: 0 }}
      >
        {project.cover
          ? <img src={project.cover} alt={`${project.title} cover`} className={`project-art-img${isContain ? ' project-art-img--contain' : ''}`} />
          : <><span className="project-index">0{index + 1}</span><div className="project-symbol"><span /><span /><span /></div><span className="project-art-label">{project.type}</span></>
        }
        {project.gallery?.length > 1 && (
          <span className="project-art-count" aria-hidden="true">{project.gallery.length} photos</span>
        )}
      </button>
      <div className="project-content">
        <div>
          <h3>
            {hasDemoLink ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-title-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>{project.title}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="project-title-arrow" />
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p>{project.text}</p>
          <span className="project-role">ROLE / {project.role}</span>
          {project.credits?.length > 0 && (
            <span className="project-credits">
              Built by{' '}
              {project.credits.map((credit, i) => (
                <span key={credit.label}>
                  <a
                    href={credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {credit.label}
                  </a>
                  {i < project.credits.length - 1 && ' × '}
                </span>
              ))}
            </span>
          )}
        </div>
        <div className="project-bottom">
          <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {hasFeatures && (
            <button
              type="button"
              className="project-details-btn"
              onClick={() => onOpenDetails(project)}
            >
              Features
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [modal, setModal] = useState(null);
  const [detailsModal, setDetailsModal] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const visible = projects.filter((p) => p.visible);

  const openModal = (project) => { setModal(project); setActiveIdx(0); };
  const closeModal = () => setModal(null);
  const prev = () => setActiveIdx((i) => (i - 1 + modal.gallery.length) % modal.gallery.length);
  const next = () => setActiveIdx((i) => (i + 1) % modal.gallery.length);

  return (
    <section id="projects" className="section container projects">
      <Reveal>
        <SectionHeading
          eyebrow="03 / Selected work"
          title={<>Built to be<br /><em>useful, not noisy.</em></>}
          text="A growing collection of experiments, interfaces, and systems. Each one is a chance to ask better questions."
        />
      </Reveal>
      <motion.div className="project-grid">
        {visible.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpen={openModal}
            onOpenDetails={setDetailsModal}
          />
        ))}
      </motion.div>

      {modal && (
        <div className="media-modal-overlay" role="dialog" aria-modal="true" aria-label={`${modal.title} gallery`} onClick={closeModal}>
          <div className="media-modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="media-modal-header">
              <span className="media-modal-title">{modal.title}</span>
              <button className="media-modal-close" onClick={closeModal} aria-label="Close gallery"><X size={18} /></button>
            </div>
            <div className="media-modal-stage">
              <img
                src={modal.gallery[activeIdx].src}
                alt={modal.gallery[activeIdx].alt}
                className="media-modal-img"
              />
            </div>
            {modal.gallery.length > 1 && (
              <>
                <div className="media-modal-nav">
                  <button onClick={prev} aria-label="Previous image">&#8592;</button>
                  <span>{activeIdx + 1} / {modal.gallery.length}</span>
                  <button onClick={next} aria-label="Next image">&#8594;</button>
                </div>
                <div className="media-modal-thumbs">
                  {modal.gallery.map((img, i) => (
                    <button
                      key={i}
                      className={`media-thumb-btn${i === activeIdx ? ' active' : ''}`}
                      onClick={() => setActiveIdx(i)}
                      aria-label={img.alt}
                    >
                      <img src={img.src} alt={img.alt} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {detailsModal && (
        <div className="media-modal-overlay" role="dialog" aria-modal="true" aria-label={`${detailsModal.title} details`} onClick={() => setDetailsModal(null)}>
          <div className="media-modal-inner project-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="media-modal-header">
              <span className="media-modal-title">{detailsModal.title} — Key Features</span>
              <button className="media-modal-close" onClick={() => setDetailsModal(null)} aria-label="Close details"><X size={18} /></button>
            </div>
            <div className="project-details-body">
              <span className="project-type">{detailsModal.type}</span>
              <p>{detailsModal.text}</p>
              <ul className="project-features-list">
                {detailsModal.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              {detailsModal.demo && detailsModal.demo !== '#' && (
                <a
                  href={detailsModal.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  Open Live App <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function CertificationSection() {
  const [open, setOpen] = useState(null);
  return (
    <section id="licenses" className="section certifications-section">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="04 / Licenses" title={<>Proof of<br /><em>continued learning.</em></>} text="A growing record of certifications and focused learning milestones." />
        </Reveal>
        <div className="certification-grid">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 0.08}>
              <article className="certification-card">
                <button
                  className="certificate-preview"
                  onClick={() => setOpen(cert.pdfFile)}
                  aria-label={`Preview certificate: ${cert.title}`}
                >
                  {cert.previewImage
                    ? <img src={cert.previewImage} alt={`${cert.title} certificate preview`} className="cert-preview-img" />
                    : <div className="cert-pdf-thumb" aria-hidden="true">
                        <span className="cert-pdf-icon">PDF</span>
                        <span className="cert-pdf-name">{cert.title}</span>
                      </div>
                  }
                  <span className="cert-click-hint">Click to view</span>
                </button>
                <div className="certification-content">
                  <div className="certification-meta">
                    <span>{cert.organization}</span>
                    <b>{cert.year}</b>
                  </div>
                  <h3>{cert.title}</h3>
                  <p>{cert.description}</p>
                  <a className="button button-quiet" href={cert.link} target="_blank" rel="noreferrer">
                    View Certificate <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="cert-modal-overlay" role="dialog" aria-modal="true" aria-label="Certificate viewer" onClick={() => setOpen(null)}>
          <div className="cert-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setOpen(null)} aria-label="Close certificate viewer">
              <X size={18} />
            </button>
            <iframe src={open} title="Certificate PDF" className="cert-modal-frame" />
          </div>
        </div>
      )}
    </section>
  );
}

const socialLinks = [
  [Mail, 'Email', portfolio.contact.email, `https://mail.google.com/mail/?view=cm&to=${portfolio.contact.email}&su=Portfolio%20Inquiry`],
  [FaLinkedin, 'LinkedIn', `@${portfolio.contact.linkedin.username}`, portfolio.contact.linkedin.url],
  [FaGithub, 'GitHub', `@${portfolio.contact.github.username}`, portfolio.contact.github.url],
  [FaInstagram, 'Instagram', `@${portfolio.contact.instagram.username}`, portfolio.contact.instagram.url],
];

export function ContactSection() {
  return <section id="contact" className="section contact-section"><div className="container"><Reveal><SectionHeading eyebrow="05 / Contact" title={<>Get In <em>Touch</em></>} text="Have an idea, freelance project, or collaboration in mind? Let's talk." /></Reveal><Reveal className="contact-card" delay={0.1}><div className="contact-links">{socialLinks.map(([Icon, label, value, href]) => <a className="contact-link" href={href} key={label} target={label === 'Email' ? undefined : '_blank'} rel={label === 'Email' ? undefined : 'noreferrer'}><Icon className="contact-icon" size={19} /><span><small>{label}</small>{value}</span><ArrowUpRight size={15} /></a>)}</div><div className="contact-cta"><a className="button button-primary" href={`https://mail.google.com/mail/?view=cm&to=${portfolio.contact.email}&su=Portfolio%20Inquiry`}>Email Me <ArrowUpRight size={16} /></a></div></Reveal></div></section>;
}

export function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand brand-wordmark" href="#top">{portfolio.name}</a></div></footer>;
}