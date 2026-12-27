import React from 'react';
import {
  Cloud,
  GitBranch,
  FileCode2,
  Activity,
  Terminal,
  Wrench,
} from 'lucide-react';
import Reveal from './Reveal';

interface SkillCategory {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Cloud',
    subtitle: 'Public cloud platforms & core services',
    icon: Cloud,
    skills: ['AWS', 'Azure', 'GCP'],
  },
  {
    title: 'DevOps',
    subtitle: 'Containers, orchestration & delivery',
    icon: GitBranch,
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD', 'Argo CD'],
  },
  {
    title: 'Infrastructure as Code',
    subtitle: 'Automated provisioning & configuration',
    icon: FileCode2,
    skills: ['Terraform', 'Ansible', 'CloudFormation'],
  },
  {
    title: 'Monitoring',
    subtitle: 'Metrics, dashboards & observability',
    icon: Activity,
    skills: ['Prometheus', 'Grafana', 'CloudWatch'],
  },
  {
    title: 'Programming & Scripting',
    subtitle: 'Automation scripts & declarative configs',
    icon: Terminal,
    skills: ['Python', 'Bash', 'YAML'],
  },
  {
    title: 'Tools',
    subtitle: 'Version control, OS & DevSecOps utilities',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Linux', 'Helm', 'SonarQube', 'Trivy'],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 lg:py-24 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-3">
                Technical Skills
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
                Tools &amp; technologies across the delivery lifecycle.
              </h2>
            </div>
            <p className="text-sm text-navy-muted max-w-xs">
              Organized by domain for quick scanning across cloud, automation, and reliability stacks.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.title} delay={idx * 60}>
              <div className="group h-full bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-teal-accent-border transition-all duration-300">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-accent-light border border-teal-accent-border flex items-center justify-center flex-shrink-0 group-hover:bg-teal-accent group-hover:border-teal-accent transition-colors duration-300">
                      <category.icon className="w-5 h-5 text-teal-accent-dark group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-navy leading-snug">
                        {category.title}
                      </h3>
                      <p className="text-xs text-navy-muted mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-surface-soft border border-slate-200/80 text-sm font-medium text-navy hover:border-teal-accent hover:bg-teal-accent-light/60 hover:text-teal-accent-dark transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
