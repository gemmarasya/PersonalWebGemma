import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Mail, Menu, X } from 'lucide-react';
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
  return <section id="about" className="section container about"><Reveal><SectionHeading eyebrow="01 / About" title={<>A considered<br /><em>approach to systems.</em></>} text="I like understanding how things work, then finding the clearest way to make them useful. My work sits at the intersection of systems, interface, and the small details that make technology feel considered." /></Reveal><Reveal className="about-side" delay={0.12}><div className="info-card">{aboutRows.map(([label, value]) => <div className="info-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></Reveal></section>;
}

export function SkillsSection() {
  return <section id="skills" className="section skills-section"><div className="container"><Reveal><SectionHeading eyebrow="02 / Capabilities" title={<>Tools for turning<br /><em>thought into form.</em></>} /></Reveal><div className="skills-grid">{skills.map(({ label, icon: Icon, items }, index) => <Reveal key={label} delay={index * 0.07}><article className="skill-card"><div className="skill-card-top"><span>{label}</span><Icon size={18} /></div><div className="chip-list">{items.map((item) => <span className="chip" key={item}>{item}</span>)}</div></article></Reveal>)}</div></div></section>;
}

export function ProjectCard({ project, index }) {
  return <motion.article className="project-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}><div className={`project-art art-${project.tone}`} role="img" aria-label={`${project.title} project preview`}><span className="project-index">0{index + 1}</span><div className="project-symbol"><span /><span /><span /></div><span className="project-art-label">{project.type}</span></div><div className="project-content"><div><h3>{project.title}</h3><p>{project.text}</p><span className="project-role">ROLE / {project.role}</span></div><div className="project-bottom"><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><a href={project.github} aria-label={`View ${project.title} on GitHub`} title="GitHub"><span className="sr-only">GitHub</span><ExternalLink size={16} /></a>{project.demo !== '#' && <a href={project.demo} aria-label={`Open ${project.title} demo`} title="Demo"><span className="sr-only">Demo</span><ArrowUpRight size={16} /></a>}</div></div></div></motion.article>;
}

export function ProjectsSection() {
  return <section id="projects" className="section container projects"><Reveal><SectionHeading eyebrow="03 / Selected work" title={<>Built to be<br /><em>useful, not noisy.</em></>} text="A growing collection of experiments, interfaces, and systems. Each one is a chance to ask better questions." /></Reveal><motion.div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</motion.div></section>;
}

export function CertificationSection() {
  return <section id="licenses" className="section certifications-section"><div className="container"><Reveal><SectionHeading eyebrow="04 / Licenses" title={<>Proof of<br /><em>continued learning.</em></>} text="A growing record of certifications and focused learning milestones." /></Reveal><div className="certification-grid">{certifications.map((certification, index) => <Reveal key={certification.title} delay={index * 0.08}><article className="certification-card"><div className="certificate-preview"><img src={certification.image} alt={`${certification.title} preview`} onError={(event) => { event.currentTarget.style.display = 'none'; }} /><span className="certificate-fallback">CERTIFICATE / 0{index + 1}</span></div><div className="certification-content"><div className="certification-meta"><span>{certification.organization}</span><b>{certification.year}</b></div><h3>{certification.title}</h3><p>{certification.description}</p><a className="button button-quiet" href={certification.link}>View Certificate <ArrowUpRight size={16} /></a></div></article></Reveal>)}</div></div></section>;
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