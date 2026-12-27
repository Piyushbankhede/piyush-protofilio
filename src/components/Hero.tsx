import React from 'react';
import { Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import myImage from '../assets/myphoto.jpeg';

const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative bg-white overflow-hidden border-b border-slate-100"
    >
      {/* Subtle architectural dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.035]"
      />
      {/* Subtle radial mask to fade dots toward edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,transparent_0%,#FFFFFF_68%)]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <div className="animate-hero-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-accent-light border border-teal-accent-border text-teal-accent-dark text-xs font-medium tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-accent" />
              Open to DevOps &amp; Cloud Opportunities
            </div>

            <h1 className="animate-hero-in animate-hero-delay-1 text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-navy tracking-tight leading-[1.12] mb-4">
              Piyush Bankhede
            </h1>

            <p className="animate-hero-in animate-hero-delay-1 text-lg sm:text-xl font-semibold text-teal-accent-dark mb-5">
              DevOps Engineer <span className="text-slate-300 font-normal mx-1">|</span> Cloud &amp; Infrastructure Automation
            </p>

            <p className="animate-hero-in animate-hero-delay-2 text-base sm:text-lg text-navy-muted leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              Building scalable cloud infrastructure, automating deployments, and delivering reliable DevOps solutions. Focused on AWS, CI/CD pipelines, containers, Infrastructure as Code, and observability.
            </p>

            {/* Primary CTA Buttons */}
            <div className="animate-hero-in animate-hero-delay-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 mb-9">
              <a
                href="/My_resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-teal-accent hover:bg-teal-accent-hover text-white font-semibold text-sm sm:text-[15px] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-navy/30 text-navy font-semibold text-sm sm:text-[15px] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-2"
              >
                View Projects
                <ArrowRight className="w-4 h-4 text-navy-muted group-hover:translate-x-0.5 group-hover:text-navy transition-all duration-200" />
              </a>
            </div>

            {/* Social Links */}
            <div className="animate-hero-in animate-hero-delay-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400 mr-1">
                Connect
              </span>
              <a
                href="https://github.com/Piyushbankhede"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-navy-muted hover:text-navy hover:border-teal-accent hover:bg-teal-accent-light/40 transition-all duration-200"
              >
                <Github className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://linkedin.com/in/piyush-bankhede"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-navy-muted hover:text-teal-accent-dark hover:border-teal-accent hover:bg-teal-accent-light/40 transition-all duration-200"
              >
                <Linkedin className="w-[18px] h-[18px]" />
              </a>
              <a
                href="mailto:bankhedepiyush25@gmail.com"
                aria-label="Send email to Piyush Bankhede"
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-navy-muted hover:text-teal-accent-dark hover:border-teal-accent hover:bg-teal-accent-light/40 transition-all duration-200"
              >
                <Mail className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2 animate-hero-in animate-hero-delay-2">
            <div className="relative w-64 sm:w-72 lg:w-[330px]">
              {/* Clean offset architectural accent */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-teal-accent-light border border-teal-accent-border"
              />
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-surface-soft border border-slate-200 shadow-card">
                <img
                  src={myImage}
                  alt="Piyush Bankhede — DevOps Engineer"
                  width={330}
                  height={412}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Subtle floating credential card */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white border border-slate-200/90 rounded-xl px-4 py-2.5 shadow-card">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Core Stack
                </p>
                <p className="text-xs sm:text-sm font-semibold text-navy">
                  AWS · Kubernetes · Terraform
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Core Focus Strip */}
        <div className="animate-hero-in animate-hero-delay-4 mt-16 lg:mt-20 pt-8 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3 text-xs sm:text-sm font-mono text-navy-muted">
            <span>AWS Cloud</span>
            <span className="hidden sm:inline text-slate-300">/</span>
            <span>Docker &amp; Kubernetes</span>
            <span className="hidden sm:inline text-slate-300">/</span>
            <span>Jenkins &amp; Argo CD</span>
            <span className="hidden sm:inline text-slate-300">/</span>
            <span>Terraform &amp; Ansible</span>
            <span className="hidden sm:inline text-slate-300">/</span>
            <span>Prometheus &amp; Grafana</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
