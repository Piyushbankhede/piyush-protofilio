import React from 'react';
import { Cloud, GitBranch, Layers, Activity, Briefcase } from 'lucide-react';
import Reveal from './Reveal';

const highlights = [
  {
    icon: Briefcase,
    title: '1 Year Experience',
    description: 'Practical hands-on delivery across 2 internships in cloud and DevOps.',
  },
  {
    icon: Cloud,
    title: 'AWS & IaC',
    description: 'Provisioning EC2, S3, RDS, VPC, and load balancers with Terraform and CloudFormation.',
  },
  {
    icon: GitBranch,
    title: 'CI/CD & Orchestration',
    description: 'Automated build, test, and release workflows using Jenkins, Docker, and Kubernetes.',
  },
  {
    icon: Activity,
    title: 'Monitoring & Reliability',
    description: 'Proactive system visibility using Prometheus, Grafana, and AWS CloudWatch.',
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-24 bg-surface-soft scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-3">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Turning complex infrastructure into reliable, automated systems.
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-base sm:text-[17px] text-navy-muted leading-relaxed">
              I am a DevOps Engineer with <span className="font-semibold text-navy">1 year of practical experience through 2 internships</span>, focused on designing dependable cloud infrastructure and automating software delivery from code commit to production.
            </p>
            <p className="text-base sm:text-[17px] text-navy-muted leading-relaxed">
              My core work spans AWS cloud architecture, CI/CD automation, containerization and orchestration with Docker and Kubernetes, and Infrastructure as Code using Terraform and Ansible. I prioritize repeatable deployments, security hygiene, and clear observability so teams can ship faster with confidence.
            </p>

            <div className="pt-3 flex flex-wrap gap-2.5">
              {[
                { icon: Cloud, label: 'Cloud Infrastructure' },
                { icon: Layers, label: 'Container Orchestration' },
                { icon: GitBranch, label: 'CI/CD Automation' },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200/90 text-sm font-medium text-navy shadow-sm"
                >
                  <item.icon className="w-4 h-4 text-teal-accent" />
                  {item.label}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Highlight Grid */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-teal-accent-border transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-teal-accent-light border border-teal-accent-border flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-teal-accent-dark" />
                  </div>
                  <h3 className="text-base font-semibold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-navy-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
