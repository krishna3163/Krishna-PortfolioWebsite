import React from 'react';
import { XIcon, GithubIcon, ExternalLinkIcon, DownloadIcon, CheckCircleIcon, CodeIcon, ServerIcon, MailIcon, PhoneIcon } from './Icons';
import { personalInfo, projectsData } from '../data/portfolioData';

export const RecruiterModeModal = ({ isOpen, onClose, onOpenResume, onOpenContact }) => {
  if (!isOpen) return null;

  const top3Projects = projectsData.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-[var(--bg-secondary)] border border-[var(--accent-emerald)]/30 rounded-2xl shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] border border-[var(--accent-emerald)]/20">
              ⚡
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-[var(--text-main)]">
                  Recruiter Mode
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase border border-emerald-500/30">
                  Fast 30-Sec View
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Everything a technical recruiter or hiring manager needs in one place.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* 30-Second Summary Card */}
        <div className="p-4 sm:p-5 rounded-xl glass-panel border border-[var(--accent-emerald)]/30 bg-[var(--accent-emerald)]/5 space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="text-sm font-extrabold text-[var(--accent-emerald)] flex items-center gap-1.5">
              <span>⏱️</span> 30-Second Candidate Pitch
            </h4>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {personalInfo.statusBadge}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed font-medium">
            <strong>{personalInfo.name}</strong> is a Computer Science undergraduate (AKTU '27) specializing in 
            <strong> Java Backend Development, Spring Boot Microservices, REST API design, and AI integration</strong>. 
            Proven problem solver with <strong>100+ LeetCode problems solved</strong> in Java. Built flagship healthcare microservices integrated with Google Gemini AI.
          </p>
        </div>

        {/* Top 3 Flagship Projects */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[var(--text-dim)] uppercase tracking-wider flex items-center justify-between">
            <span>🏆 Top 3 Flagship Projects</span>
            <span className="text-[10px] text-[var(--text-muted)]">Production Code & Specs</span>
          </h4>

          <div className="grid grid-cols-1 gap-3">
            {top3Projects.map((proj) => (
              <div 
                key={proj.id}
                className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--accent-emerald)]/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[var(--text-main)]">{proj.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--accent-emerald)] font-medium">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2">
                    {proj.solution || proj.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.technologies.slice(0, 5).map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)] font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-emerald)] text-xs font-semibold text-[var(--text-main)] shrink-0 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
                  <span>Repo</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills Summary */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-[var(--text-dim)] uppercase tracking-wider">⚡ Core Competencies</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: "Java 17 & OOP", sub: "Spring Boot, Security" },
              { label: "PostgreSQL & SQL", sub: "Data JPA, Schema Design" },
              { label: "REST APIs & Microservices", sub: "Jackson, Postman, DTOs" },
              { label: "AI & Gemini API", sub: "LLM Prompting & Triage" },
            ].map((s, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-center">
                <p className="text-xs font-bold text-[var(--accent-emerald)]">{s.label}</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fast Actions / Links */}
        <div className="pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenResume();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-bold hover:opacity-90 transition-all shadow-md shadow-[var(--accent-emerald)]/20"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Resume PDF</span>
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-emerald)] text-xs font-semibold text-[var(--text-main)] transition-all"
            >
              <GithubIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-emerald)] text-xs font-semibold text-[var(--text-main)] transition-all"
            >
              <CodeIcon className="w-4 h-4 text-amber-400" />
              <span>LeetCode (100+)</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
            >
              <MailIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
