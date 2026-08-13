import React from 'react';
import { educationData } from '../data/portfolioData';
import { BookOpenIcon, CheckCircleIcon, MapPinIcon } from './Icons';

export const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Academic Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Education 🎓
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Degree, university affiliation, core computer science subjects, and academic performance.
          </p>
        </div>

        {/* Education Highlight Card */}
        <div className="max-w-4xl mx-auto glass-panel p-6 sm:p-10 rounded-2xl border border-[var(--border-color)] space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
            <div className="space-y-1.5">
              <span className="px-3 py-1 rounded-full badge-emerald text-xs font-semibold">
                Undergraduate Degree
              </span>
              <h3 className="text-2xl font-extrabold text-[var(--text-main)] pt-1">
                {educationData.degree}
              </h3>
              <p className="text-base font-bold text-[var(--accent-emerald)]">
                {educationData.institution}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Affiliated with {educationData.university}
              </p>
            </div>

            <div className="space-y-2 text-left sm:text-right">
              <div className="inline-block px-3 py-1 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--accent-emerald)]">
                CGPA: {educationData.cgpa}
              </div>
              <p className="text-xs font-medium text-[var(--text-muted)]">
                {educationData.graduation}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-dim)] justify-start sm:justify-end">
                <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                <span>{educationData.location}</span>
              </div>
            </div>
          </div>

          {/* Relevant Coursework */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[var(--text-main)] flex items-center gap-2">
              <BookOpenIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              Relevant Coursework & CS Disciplines
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {educationData.coursework.map((course, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-2 hover:border-[var(--accent-emerald)]/40 transition-colors"
                >
                  <CheckCircleIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)] shrink-0" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
