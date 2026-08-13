import React from 'react';
import { CpuIcon, SparklesIcon, BookOpenIcon, CheckCircleIcon } from './Icons';

export const NowBuilding = () => {
  return (
    <section className="py-12 sm:py-16 relative border-t border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[var(--text-main)] flex items-center gap-2">
                <span>🔨</span> Currently Building & Learning
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Live snapshot of active technical projects and skill progression (Updated August 2026).
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold self-start sm:self-auto">
            🟢 Active Engineering Focus
          </span>
        </div>

        {/* 3 Active Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Card 1: Building */}
          <div className="p-5 rounded-2xl glass-panel border border-[var(--border-color)] hover:border-[var(--accent-emerald)]/40 transition-all space-y-3 relative overflow-hidden group">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20 flex items-center justify-center">
              <CpuIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-emerald)]">Building Right Now</span>
              <h3 className="text-base font-bold text-[var(--text-main)] mt-0.5">
                AI Healthcare Microservices
              </h3>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Architecting modular Java Spring Boot microservice endpoints integrated with Google Gemini AI for automated preliminary medical triage.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">Spring Boot 3</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">Gemini AI</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">PostgreSQL</span>
            </div>
          </div>

          {/* Card 2: Learning */}
          <div className="p-5 rounded-2xl glass-panel border border-[var(--border-color)] hover:border-indigo-500/40 transition-all space-y-3 relative overflow-hidden group">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <BookOpenIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Current Learning Roadmap</span>
              <h3 className="text-base font-bold text-[var(--text-main)] mt-0.5">
                System Design & Caching
              </h3>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Deep-diving into distributed system patterns, Redis caching layers, API Gateway rate-limiting, and high-concurrency Java tuning.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">System Design</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">Redis</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">Kafka Concepts</span>
            </div>
          </div>

          {/* Card 3: Open To */}
          <div className="p-5 rounded-2xl glass-panel border border-[var(--border-color)] hover:border-amber-500/40 transition-all space-y-3 relative overflow-hidden group">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
              <SparklesIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Hiring Availability</span>
              <h3 className="text-base font-bold text-[var(--text-main)] mt-0.5">
                Backend / Software Internships
              </h3>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Available immediately for Software Engineering & Java Backend internships. Eager to solve real distributed challenges.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">Backend Intern</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">SDE Intern</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-card)] text-[var(--text-dim)]">AI/ML Developer</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
