import React from 'react';
import { Award, Calendar, GraduationCap, ExternalLink, Target } from 'lucide-react';
import Reveal from './Reveal';

const certifications = [
  {
    title: 'Docker Certification',
    issuer: 'Cognitive Class',
    date: '2024',
    detail: 'Verified certification covering containerization fundamentals and Docker workflows.',
  },
  {
    title: '7-Day DevOps Workshop',
    issuer: 'Vimal Daga',
    date: 'December 2024',
    detail: 'Intensive hands-on training covering Docker, Linux, GitHub, and Shell Scripting.',
  },
  {
    title: 'DevOps Internship Training',
    issuer: 'Linux World Pvt Ltd',
    date: 'January 2025 – Present',
    detail: 'Practical cloud infrastructure, CI/CD pipelines, Kubernetes, Terraform, and GitHub.',
  },
];

const plannedCerts = [
  { name: 'CKAD', provider: 'CNCF', status: 'In Progress' },
  { name: 'Azure Fundamentals', provider: 'Microsoft', status: 'Planned' },
  { name: 'DevSecOps Workshop', provider: 'Technical Training', status: 'Planned' },
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 lg:py-24 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-3">
              Certifications &amp; Education
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Verified credentials, training &amp; academic background.
            </h2>
          </div>
        </Reveal>

        {/* Certifications + Preview */}
        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6 space-y-4">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.title} delay={idx * 70}>
                <div className="bg-surface-soft rounded-2xl p-6 border border-slate-200/80 hover:border-teal-accent-border hover:bg-white hover:shadow-card transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-accent-light border border-teal-accent-border flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-teal-accent-dark" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-base font-bold text-navy">
                          {cert.title}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-navy-muted whitespace-nowrap">
                          <Calendar className="w-3.5 h-3.5 text-teal-accent" />
                          {cert.date}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-teal-accent-dark mb-2">
                        {cert.issuer}
                      </p>
                      <p className="text-sm text-navy-muted leading-relaxed">
                        {cert.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Embedded Certificate Viewer */}
          <Reveal className="lg:col-span-6" delay={120}>
            <div className="h-full flex flex-col bg-surface-soft rounded-2xl p-5 sm:p-6 border border-slate-200/80">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-bold text-navy">
                    DevOps Workshop Certificate
                  </h3>
                  <p className="text-xs text-navy-muted">
                    7-Day DevOps Workshop · Vimal Daga
                  </p>
                </div>
                <a
                  href="https://drive.google.com/file/d/1zUG9jgx7K4H0xUB2MhETWJ042GT4iAY-/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-accent-dark hover:text-teal-accent-hover transition-colors whitespace-nowrap"
                >
                  Open
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative flex-1 min-h-[260px] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <iframe
                  src="https://drive.google.com/file/d/1zUG9jgx7K4H0xUB2MhETWJ042GT4iAY-/preview"
                  title="7-Day DevOps Workshop Certificate"
                  loading="lazy"
                  className="w-full h-full min-h-[260px] border-0"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Education & Roadmap */}
        <div className="grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-6">
            <div className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-card">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-4">
                <GraduationCap className="w-4 h-4" />
                Education
              </div>
              <h3 className="text-lg font-bold text-navy mb-1">
                Bachelor of Technology (B.Tech)
              </h3>
              <p className="text-sm font-medium text-teal-accent-dark mb-3">
                Sagar Institute of Science, Technology &amp; Engineering, Bhopal
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-navy-muted bg-surface-soft border border-slate-200/80 px-3 py-1.5 rounded-lg">
                <Calendar className="w-3.5 h-3.5 text-teal-accent" />
                Graduated August 2025
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={80}>
            <div className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-card">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-4">
                <Target className="w-4 h-4" />
                Certification Roadmap
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {plannedCerts.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-xl p-4 bg-surface-soft border border-slate-200/80"
                  >
                    <p className="text-sm font-semibold text-navy leading-snug mb-1">
                      {cert.name}
                    </p>
                    <p className="text-xs text-navy-muted mb-2.5">
                      {cert.provider}
                    </p>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                        cert.status === 'In Progress'
                          ? 'bg-teal-accent-light text-teal-accent-dark border-teal-accent-border'
                          : 'bg-white text-navy-muted border-slate-200'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
