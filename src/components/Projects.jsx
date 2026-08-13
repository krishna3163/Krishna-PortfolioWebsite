import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { GithubIcon, ExternalLinkIcon, LayersIcon, ChevronRightIcon, CheckCircleIcon } from './Icons';
import { ProjectModal } from './ProjectModal';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Featured Engineering Projects
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            What I've Built
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Production-focused backend systems, microservices architectures, AI model integrations, and mobile productivity applications.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover rounded-2xl border border-[var(--border-color)] overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 sm:p-8 space-y-5">
                
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full badge-emerald text-xs font-semibold">
                    {project.badge}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-dim)]">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[var(--text-main)] hover:text-[var(--accent-emerald)] transition-colors">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {project.shortDesc}
                </p>

                {/* Problem Solved Highlight */}
                <div className="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-1">
                  <span className="text-[11px] font-bold text-[var(--accent-emerald)] uppercase tracking-wider block">
                    Problem Solved:
                  </span>
                  <p className="text-xs text-[var(--text-main)] leading-relaxed line-clamp-2">
                    {project.problemSolved}
                  </p>
                </div>

                {/* Features Bullets preview */}
                <div className="space-y-1.5 pt-1">
                  {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 6).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 rounded-md text-[11px] font-medium text-[var(--text-dim)]">
                      +{project.technologies.length - 6} more
                    </span>
                  )}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="p-6 sm:px-8 py-4 bg-[var(--bg-secondary)]/80 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-emerald)] hover:text-emerald-400 transition-colors"
                >
                  <LayersIcon className="w-4 h-4" />
                  <span>View Case Study & Architecture</span>
                  <ChevronRightIcon className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
                      title="Live Demo / Profile Link"
                    >
                      <ExternalLinkIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
