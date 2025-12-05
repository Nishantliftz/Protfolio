import { createRef, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { navSections } from './data';

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [activeId, setActiveId] = useState('home');
  const sectionsRef = useMemo(
    () =>
      navSections.reduce((acc, section) => {
        acc[section.id] = createRef();
        return acc;
      }, {}),
    [],
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const revealEls = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealEls.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ids = navSections.map(s => s.id);
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-10% 0px -40% 0px' },
    );
    ids.forEach(id => {
      const node = sectionsRef[id].current;
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [sectionsRef]);

  const handleNavClick = id => {
    const node = sectionsRef[id]?.current;
    if (node) {
      node.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <Navbar sections={navSections} activeId={activeId} onNavigate={handleNavClick} />
      <main>
        <section id="home" ref={sectionsRef.home} aria-label="Hero section">
          <Hero />
        </section>
        <section id="about" ref={sectionsRef.about} aria-label="About" className="section">
          <About />
        </section>
        <section id="projects" ref={sectionsRef.projects} aria-label="Projects" className="section">
          <Projects />
        </section>
        <section id="skills" ref={sectionsRef.skills} aria-label="Skills" className="section">
          <Skills />
        </section>
        <section id="experience" ref={sectionsRef.experience} aria-label="Experience timeline" className="section">
          <Experience />
        </section>
        <section id="contact" ref={sectionsRef.contact} aria-label="Contact" className="section">
          <Contact />
        </section>
      </main>
    </div>
  );
}

