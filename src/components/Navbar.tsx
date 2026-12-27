import React, { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      // Reset active highlight when near the very top (Hero)
      if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(30,30,47,0.05)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          {/* Brand / Logo */}
          <a
            href="#top"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent rounded-lg pr-1"
          >
            <span className="w-8 h-8 rounded-lg bg-teal-accent text-white flex items-center justify-center font-bold text-xs tracking-wide transition-colors duration-200 group-hover:bg-teal-accent-hover">
              PB
            </span>
            <span className="font-semibold text-navy text-[15px] tracking-tight whitespace-nowrap">
              Piyush Bankhede
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'text-teal-accent-dark bg-teal-accent-light'
                      : 'text-navy-muted hover:text-navy hover:bg-surface-soft'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action */}
          <div className="hidden lg:flex items-center">
            <a
              href="/My_resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-navy border border-slate-200 rounded-lg hover:border-teal-accent hover:text-teal-accent-dark hover:bg-teal-accent-light/50 transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-navy border border-slate-200 hover:bg-surface-soft transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-b border-slate-200/80 bg-white ${
          isOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-5 pt-2 pb-5 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-accent-light text-teal-accent-dark'
                    : 'text-navy-muted hover:bg-surface-soft hover:text-navy'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-slate-100">
            <a
              href="/My_resume.pdf"
              download
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-teal-accent hover:bg-teal-accent-hover transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

