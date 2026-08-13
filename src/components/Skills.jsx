import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import { DynamicIcon } from './Icons';
import { CodingProfileDashboard } from './CodingProfileDashboard';

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Tech Stack' },
    { id: 'languages', label: 'Languages' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'database', label: 'Databases' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'tools', label: 'Tools & DevOps' },
    { id: 'core', label: 'CS Fundamentals' },
  ];

  const filteredCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="py-20 relative bg-[var(--bg-secondary)]/40 border-y border-[var(--border-color)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Tech Stack & Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Skills & Technical Proficiency
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Practical hands-on tools, frameworks, and Computer Science fundamentals applied in production-focused projects.
          </p>
        </div>

        {/* Live Coding Profiles (LeetCode + GitHub Stats) */}
        <CodingProfileDashboard />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6 border-t border-[var(--border-color)]/60">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-[var(--accent-emerald)] text-white shadow-md shadow-[var(--accent-emerald)]/20'
                  : 'glass-panel text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Category Grid */}
        <div className="space-y-10">
          {filteredCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2 pb-2 border-b border-[var(--border-color)]">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
                {category.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="glass-panel glass-panel-hover p-4 rounded-xl border border-[var(--border-color)] flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/20 flex items-center justify-center text-[var(--accent-emerald)] shrink-0">
                      <DynamicIcon name={skill.icon} className="w-5 h-5" />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[var(--text-main)]">{skill.name}</h4>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          skill.level === 'Advanced'
                            ? 'badge-emerald'
                            : 'badge-indigo'
                        }`}>
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-normal">
                        {skill.detail}
                      </p>
                    </div>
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
