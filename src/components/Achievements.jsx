import React from 'react';
import { achievementsData } from '../data/portfolioData';
import { DynamicIcon } from './Icons';

export const Achievements = () => {
  return (
    <section id="achievements" className="py-20 relative bg-[var(--bg-secondary)]/40 border-y border-[var(--border-color)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Verified Milestones
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Achievements & Competencies 🏆
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Technical milestones, problem-solving progress, and practical engineering accomplishments.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsData.map((achieve, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-[var(--border-color)] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/20 flex items-center justify-center text-[var(--accent-emerald)]">
                  <DynamicIcon name={achieve.icon} className="w-6 h-6" />
                </div>

                <h3 className="text-base font-bold text-[var(--text-main)]">
                  {achieve.title}
                </h3>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {achieve.description}
                </p>
              </div>

              <div className="pt-2 text-[10px] font-semibold text-[var(--accent-emerald)] uppercase tracking-wider">
                Verified Benchmark
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
