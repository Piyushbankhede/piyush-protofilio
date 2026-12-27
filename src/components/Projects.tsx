import React, { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

type ProjectCategory =
  | 'All'
  | 'AWS & IaC'
  | 'CI/CD'
  | 'Kubernetes & GitOps'
  | 'DevSecOps'
  | 'Monitoring'
  | 'Automation';

interface Project {
  title: string;
  description: string;
  highlight?: string;
  tech: string[];
  category: Exclude<ProjectCategory, 'All'>;
  github: string;
  isRepoUrl: boolean;
  live?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: 'AWS CI/CD Pipeline with Terraform & Ansible',
    description:
      'End-to-end automated CI/CD pipeline integrating Jenkins, Terraform, Ansible, Docker, and Kubernetes with Helm-based deployments on AWS.',
    highlight: 'Achieved a 40% reduction in deployment time through full automation.',
    tech: ['AWS', 'Terraform', 'Ansible', 'Jenkins', 'Docker', 'Kubernetes', 'Helm'],
    category: 'AWS & IaC',
    github: 'https://github.com/Piyushbankhede/DevOps-project.git',
    isRepoUrl: true,
    featured: true,
  },
  {
    title: 'Microservices Deployment with EKS & Argo CD',
    description:
      'Streamlined microservices orchestration on Amazon EKS using GitOps workflows with Argo CD, Istio service mesh, and containerized workloads.',
    tech: ['Argo CD', 'Kubernetes', 'EKS', 'Istio', 'Docker'],
    category: 'Kubernetes & GitOps',
    github: 'https://github.com/Piyushbankhede/new_project.git',
    isRepoUrl: true,
    featured: true,
  },
  {
    title: 'Kubernetes Monitoring Stack',
    description:
      'Observability setup deploying Prometheus and Grafana to track metrics, resource health, and dashboards across Kubernetes clusters.',
    tech: ['Prometheus', 'Grafana', 'Kubernetes'],
    category: 'Monitoring',
    github: 'https://github.com/Piyushbankhede/kubernetes-monitoring.git',
    isRepoUrl: true,
    featured: true,
  },
  {
    title: 'DevSecOps Tic-Tac-Toe Pipeline',
    description:
      'Secure deployment workflow for a Python/Flask application featuring an automated DevSecOps pipeline, Docker packaging, and Kubernetes rollout.',
    tech: ['Jenkins', 'Docker', 'Python / Flask', 'Kubernetes'],
    category: 'DevSecOps',
    github: 'https://github.com/Piyushbankhede/devSecOps-tic-tac-toc.git',
    isRepoUrl: true,
  },
  {
    title: 'AWS Infrastructure as Code with Terraform',
    description:
      'Modular AWS infrastructure provisioning covering VPC networking, Application Load Balancer, Auto Scaling groups, and Security Groups.',
    tech: ['Terraform', 'AWS', 'VPC', 'ALB', 'Auto Scaling'],
    category: 'AWS & IaC',
    github: 'https://github.com/Piyushbankhede/terraform-project.git',
    isRepoUrl: true,
  },
  {
    title: 'Jenkins & Docker Image Automation',
    description:
      'Automated CI/CD pipeline triggered from GitHub to build, containerize, and publish Docker images to Docker Hub via Jenkins.',
    tech: ['Jenkins', 'Docker', 'GitHub'],
    category: 'CI/CD',
    github:
      'https://github.com/Piyushbankhede/Project-Docker-image-automation-using-Jenkins.git',
    isRepoUrl: true,
  },
  {
    title: 'AWS Resource Audit Shell Script',
    description:
      'Lightweight Bash automation script to inspect and list active AWS resources across services and regions for quick auditing.',
    tech: ['Bash', 'Shell Script', 'AWS'],
    category: 'Automation',
    github: 'https://github.com/Piyushbankhede/shellScript-project.git',
    isRepoUrl: true,
  },
  {
    title: 'Django ToDo App with Jenkins & Docker',
    description:
      'Containerized Django ToDo application packaged with Docker Compose and deployed on AWS using a Jenkins CI/CD pipeline.',
    tech: ['Django', 'Docker', 'Docker Compose', 'Jenkins', 'AWS'],
    category: 'CI/CD',
    github: 'https://github.com/Piyushbankhede',
    isRepoUrl: false,
  },
  {
    title: 'Ansible Server Configuration Automation',
    description:
      'Infrastructure configuration and automated deployment playbooks written in YAML to standardize Linux server provisioning.',
    tech: ['Ansible', 'Linux', 'YAML'],
    category: 'Automation',
    github: 'https://github.com/Piyushbankhede',
    isRepoUrl: false,
  },
];

const filters: ProjectCategory[] = [
  'All',
  'AWS & IaC',
  'CI/CD',
  'Kubernetes & GitOps',
  'DevSecOps',
  'Monitoring',
  'Automation',
];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 lg:py-24 bg-surface-soft scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-3">
                Projects
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
                Featured DevOps &amp; cloud automation work.
              </h2>
            </div>
            <p className="text-sm text-navy-muted">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>
        </Reveal>

        {/* Category Filters */}
        <Reveal delay={60}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 mb-10"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-navy text-white shadow-sm'
                      : 'bg-white text-navy-muted border border-slate-200/90 hover:border-teal-accent hover:text-navy'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.title} delay={(idx % 3) * 60}>
              <article className="group h-full flex flex-col bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-teal-accent-border hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-teal-accent-light text-teal-accent-dark text-[11px] font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-accent-dark">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-navy leading-snug mb-2.5 group-hover:text-teal-accent-dark transition-colors duration-200">
                  {project.title}
                </h3>

                <p className="text-sm text-navy-muted leading-relaxed mb-4">
                  {project.description}
                </p>

                {project.highlight && (
                  <p className="text-xs font-medium text-teal-accent-dark bg-teal-accent-light/70 border border-teal-accent-border rounded-lg px-3 py-2 mb-4">
                    {project.highlight}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-surface-soft border border-slate-200/70 text-xs font-mono text-navy-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-accent-dark transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    {project.isRepoUrl ? 'View Repository' : 'GitHub Profile'}
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-accent transition-colors" />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-teal-accent-dark hover:text-teal-accent-hover transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Footer GitHub CTA */}
        <Reveal delay={100}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/Piyushbankhede"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-teal-accent text-navy hover:text-teal-accent-dark font-semibold text-sm shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              Explore All Repositories on GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
