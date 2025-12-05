import { useEffect, useState } from 'react';

export default function Navbar({ sections, activeId, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnResize = () => setIsOpen(false);
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  const handleClick = id => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <nav className="nav-blur flex items-center justify-between px-5 py-4 lg:px-10" aria-label="Primary">
        <a
          href="#home"
          onClick={e => {
            e.preventDefault();
            handleClick('home');
          }}
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight"
        >
          <span className="h-3 w-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-pink shadow-glow" aria-hidden="true" />
          <span className="gradient-text">Futura</span>
        </a>
        <button
          onClick={() => setIsOpen(v => !v)}
          className="icon-btn lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Menu</span>
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 6h16M3 12h16M3 18h16" />
          </svg>
        </button>
        <div
          className={`glass lg:flex lg:items-center lg:gap-2 ${isOpen ? 'block' : 'hidden'} absolute left-4 right-4 top-16 lg:static lg:block`}
        >
          <ul className="flex flex-col lg:flex-row">
            {sections.map(section => {
              const active = activeId === section.id;
              return (
                <li key={section.id}>
                  <button
                    className={`relative w-full px-4 py-3 text-sm font-medium tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan lg:px-5 ${
                      active ? 'text-white' : 'text-muted hover:text-white'
                    }`}
                    onClick={() => handleClick(section.id)}
                  >
                    {section.label}
                    {active && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-neon-cyan to-neon-pink" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <a href="#contact" onClick={e => { e.preventDefault(); handleClick('contact'); }} className="btn text-sm">
          Contact
        </a>
      </nav>
    </header>
  );
}

