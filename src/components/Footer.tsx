import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-teal-accent text-white flex items-center justify-center font-bold text-xs tracking-wide">
                PB
              </span>
              <span className="text-lg font-bold tracking-tight">
                Piyush Bankhede
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm mb-5">
              DevOps Engineer specializing in AWS cloud infrastructure, CI/CD automation, container orchestration, and reliable Infrastructure as Code.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="mailto:bankhedepiyush25@gmail.com"
                aria-label="Email Piyush Bankhede"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-teal-accent text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/piyush-bankhede"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-teal-accent text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Piyushbankhede"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-teal-accent text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Experience', href: '#experience' },
                { label: 'Projects', href: '#projects' },
                { label: 'Certifications', href: '#certifications' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-teal-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Areas */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
              Core Focus
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>Cloud Infrastructure</li>
              <li>CI/CD Automation</li>
              <li>Container Orchestration</li>
              <li>Infrastructure as Code</li>
              <li>Monitoring &amp; Reliability</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {year} Piyush Bankhede. All rights reserved.</p>
          <p>DevOps Engineer · Cloud &amp; Infrastructure Automation</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
