import React from 'react';
import { Code, GitBranch, Workflow, Container, Server, Cloud, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const workflowSteps = [
  { step: '01', icon: Code, title: 'Code', detail: 'Python · Bash · YAML' },
  { step: '02', icon: GitBranch, title: 'Source', detail: 'Git & GitHub' },
  { step: '03', icon: Workflow, title: 'CI/CD', detail: 'Jenkins · GitLab CI' },
  { step: '04', icon: Container, title: 'Package', detail: 'Docker · Trivy' },
  { step: '05', icon: Server, title: 'Deploy', detail: 'Kubernetes · Argo CD' },
  { step: '06', icon: Cloud, title: 'Monitor', detail: 'AWS · Grafana' },
];

const DevOpsWorkflow: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-surface-soft border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-2.5">
              Delivery Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight">
              From commit to monitored production.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {workflowSteps.map((item, index) => (
              <div key={item.title} className="relative flex flex-col">
                <div className="flex-1 bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-card hover:border-teal-accent-border transition-all duration-300 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-accent-light border border-teal-accent-border flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-teal-accent-dark" />
                    </div>
                    <span className="hidden lg:inline font-mono text-[11px] font-medium text-slate-400">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-navy mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-navy-muted leading-snug">
                    {item.detail}
                  </p>
                </div>

                {index < workflowSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-surface-soft border border-slate-200 items-center justify-center text-teal-accent"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DevOpsWorkflow;
