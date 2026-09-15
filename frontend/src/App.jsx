import { useEffect, useState } from 'react';
import {
  AboutSection,
  CertificationSection,
  ContactSection,
  Footer,
  Hero,
  Navigation,
  ProjectsSection,
  SkillsSection,
} from './components/PortfolioSections';
import { navItems } from './data/portfolio';

function App() {
  const [activeSection, setActiveSection] = useState('About');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase()));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveSection(visible.target.id.replace('-', ' ').replace(/\b\w/g, (char) => char.toUpperCase()));
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach((section) => section && observer.observe(section));
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const goTo = (item) => {
    const target = document.getElementById(item.toLowerCase());
    target?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Navigation activeSection={activeSection} menuOpen={menuOpen} scrolled={scrolled} onToggle={() => setMenuOpen(!menuOpen)} onNavigate={goTo} />
    <main id="top">
      <Hero onNavigate={goTo} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificationSection />
      <ContactSection />
    </main>
    <Footer />
  </div>;
}

export default App;
