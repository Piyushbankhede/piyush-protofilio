import React from 'react';
import { Briefcase, Calendar, Layers, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    period: 'Jan 2025 – Present',
    role: 'Technical Intern',
    organization: 'Linux World Pvt Ltd',
    badge: 'Current',
    icon: Briefcase,
    summary:
      'Hands-on internship focused on designing, provisioning, and automating AWS cloud infrastructure and container-based delivery pipelines.',
    responsibilities: [
      'Designed and deployed secure, scalable cloud infrastructures using AWS services including EC2, S3, RDS, VPC, Load Balancer, CloudWatch, and CloudTrail.',
      'Developed CI/CD pipelines using Jenkins and Ansible for automated testing and deployments.',
      'Automated application deployment using Docker and Kubernetes for improved resource utilization.',
      'Implemented Infrastructure as Code (IaC) with Terraform for consistent, repeatable provisioning.',
      'Collaborated using GitHub for version control, code tracking, and pull request workflows.',
    ],
    tags: ['AWS', 'Terraform', 'Jenkins', 'Ansible', 'Docker', 'Kubernetes', 'GitHub'],
  },
  {
    period: 'Oct 2024 – Present',
    role: 'DevOps Engineering & Cloud Projects',
    organization: 'Practical Applied Learning',
    icon: Layers,
    summary:
      'Building end-to-end infrastructure automation, GitOps workflows, monitoring stacks, and DevSecOps pipelines to reinforce real-world reliability skills.',
    responsibilities: [
      'Explored and implemented EKS cluster deployments with Istio service mesh, Argo CD, and Helm charts.',
      'Configured observability stacks using Prometheus and Grafana for Kubernetes workload monitoring.',
      'Built shell scripting and Ansible automation workflows for AWS resource auditing and server configuration.',
    ],
    tags: ['EKS', 'Argo CD', 'Istio', 'Helm', 'Prometheus', 'Grafana', 'Bash'],
  },
];

const Timeline: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-24 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-3">
              Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Practical experience &amp; engineering responsibilities.
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Vertical timeline rule */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-5 top-3 bottom-3 w-px bg-slate-200"
          />

          <div className="space-y-8">
            {experiences.map((item, idx) => (
              <Reveal key={item.role} delay={idx * 80}>
                <div className="relative sm:pl-14">
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex absolute left-[9px] top-6 w-[22px] h-[22px] rounded-full bg-white border-2 border-teal-accent items-center justify-center"
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        item.badge ? 'bg-teal-accent' : 'bg-slate-300'
                      }`}
                    />
                  </div>

                  <article className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-teal-accent-border transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          <h3 className="text-xl font-bold text-navy">
                            {item.role}
                          </h3>
                          {item.badge && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-accent-light text-teal-accent-dark border border-teal-accent-border">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-teal-accent-dark">
                          <item.icon className="w-4 h-4" />
                          <span>{item.organization}</span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-navy-muted bg-surface-soft border border-slate-200/80 px-3 py-1.5 rounded-lg self-start whitespace-nowrap">
                        <Calendar className="w-3.5 h-3.5 text-teal-accent" />
                        {item.period}
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-navy-muted leading-relaxed mb-5">
                      {item.summary}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {item.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-navy-muted leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-accent flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-surface-soft text-xs font-mono font-medium text-navy-muted border border-slate-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
