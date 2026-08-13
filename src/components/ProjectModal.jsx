import React from 'react';
import { XIcon, GithubIcon, ExternalLinkIcon, CheckCircleIcon, ServerIcon, CpuIcon, LayersIcon, SparklesIcon, AlertTriangleIcon, BookOpenIcon } from './Icons';

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Modal Header & Badges */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full badge-emerald text-xs font-semibold">
              {project.badge}
            </span>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              {project.category}
            </span>
            <span className="px-2.5 py-0.5 rounded text-[10px] uppercase font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Technical Case Study
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
            {project.title}
          </h3>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            {project.shortDesc}
          </p>
        </div>

        {/* Case Study Grid: Problem vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Problem */}
          <div className="p-4 rounded-xl glass-panel border-l-4 border-l-rose-500 space-y-1 bg-rose-500/5">
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangleIcon className="w-4 h-4 text-rose-400" />
              The Engineering Problem
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
              {project.problemSolved}
            </p>
          </div>

          {/* Solution */}
          <div className="p-4 rounded-xl glass-panel border-l-4 border-l-[var(--accent-emerald)] space-y-1 bg-emerald-500/5">
            <h4 className="text-xs font-bold text-[var(--accent-emerald)] uppercase tracking-wider flex items-center gap-1.5">
              <SparklesIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              Technical Solution & Approach
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
              {project.solution || project.shortDesc}
            </p>
          </div>
        </div>

        {/* Architecture & Flow Section */}
        {project.architecture && (
          <div className="space-y-3 glass-panel p-5 rounded-xl border border-[var(--border-color)]">
            <h4 className="text-sm font-bold text-[var(--text-main)] flex items-center gap-2">
              <LayersIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              {project.architecture.type} & Topology
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {project.architecture.components.map((comp, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
                  {comp}
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs font-mono text-emerald-300/90">
              <span className="text-slate-500 font-sans block text-[10px] uppercase tracking-wider mb-1">Execution Pipeline:</span>
              {project.architecture.flow}
            </div>
          </div>
        )}

        {/* API Endpoints Preview */}
        {project.endpointsPreview && project.endpointsPreview.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[var(--text-main)] flex items-center gap-2">
              <CpuIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              Key API Endpoints & Contract Signatures
            </h4>

            <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[var(--bg-card)] text-[var(--text-muted)] border-b border-[var(--border-color)]">
                  <tr>
                    <th className="p-3">HTTP / Method</th>
                    <th className="p-3">Endpoint / Signature</th>
                    <th className="p-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {project.endpointsPreview.map((ep, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-card)]/50">
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                          ep.method === 'GET' ? 'bg-blue-500/20 text-blue-400' :
                          ep.method === 'POST' ? 'bg-emerald-500/20 text-emerald-400' :
                          ep.method === 'PUT' ? 'bg-amber-500/20 text-amber-400' : 'bg-purple-500/20 text-purple-400'
                        }`}>
                          {ep.method}
                        </span>
                      </td>
                      <td className="p-3 text-[var(--accent-emerald)] font-semibold">{ep.path}</td>
                      <td className="p-3 text-[var(--text-muted)] font-sans">{ep.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Key Features List */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-[var(--text-main)]">Key Engineering Highlights</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.keyFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[var(--text-muted)] p-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)]">
                <CheckCircleIcon className="w-4 h-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges & What I Learned Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Challenges */}
          {project.challenges && (
            <div className="space-y-2 p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangleIcon className="w-4 h-4 text-amber-400" />
                Engineering Challenges
              </h4>
              <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                {project.challenges.map((ch, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-amber-400 mt-0.5">•</span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* What I Learned */}
          {project.whatILearned && (
            <div className="space-y-2 p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpenIcon className="w-4 h-4 text-indigo-400" />
                What I Learned
              </h4>
              <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                {project.whatILearned.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-indigo-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Technologies Badges */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-[var(--text-dim)] uppercase tracking-wider">Full Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-semibold hover:opacity-90 transition-all shadow-lg shadow-[var(--accent-emerald)]/20"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View Source Code on GitHub</span>
          </a>

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold hover:border-[var(--accent-emerald)] transition-all"
            >
              <ExternalLinkIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>Live Profile / Demo</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
