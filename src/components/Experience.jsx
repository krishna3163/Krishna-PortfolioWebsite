import React from 'react';
import { experienceData } from '../data/portfolioData';
import { CheckCircleIcon, MapPinIcon } from './Icons';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-[var(--bg-secondary)]/40 border-y border-[var(--border-color)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Hands-on Track Record
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Experience & Practical Work
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Project engineering experience, technical training, algorithmic practice, and system builds.
          </p>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experienceData.map((exp, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-color)] space-y-4 relative"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--border-color)]">
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-main)] flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)]" />
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--accent-emerald)]">{exp.organization}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-dim)]">
                  <span className="px-2.5 py-1 rounded-md bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono">
                    {exp.period}
                  </span>
                  <div className="flex items-center gap-1 text-[var(--text-muted)]">
                    <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Accomplishment Bullets */}
              <div className="space-y-2.5 pt-1">
                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--text-muted)]">
                    <CheckCircleIcon className="w-4 h-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{bullet}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
