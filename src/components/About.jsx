import React from 'react';
import { aboutData, personalInfo } from '../data/portfolioData';
import { DynamicIcon, CheckCircleIcon, CodeIcon, ServerIcon, BrainIcon, DatabaseIcon } from './Icons';

export const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Who I Am & What I Build
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Bridging core computer science fundamentals with enterprise Java backend architecture and artificial intelligence.
          </p>
        </div>

        {/* Two Column Layout: Main Story + Why Hire Krishna */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Story & Education Context */}
          <div className="lg:col-span-7 space-y-6 glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-color)]">
            <h3 className="text-xl font-bold text-[var(--text-main)] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)]" />
              Education & Engineering Background
            </h3>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {aboutData.whoIAm}
            </p>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {aboutData.specialization}
            </p>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {aboutData.problemSolvingStyle}
            </p>

            <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] space-y-2">
              <h4 className="text-xs font-bold text-[var(--accent-emerald)] uppercase tracking-wider">
                Work Ethic & Growth Mindset
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {aboutData.workEthic}
              </p>
            </div>
          </div>

          {/* Right Column: Recruiter Cheat Sheet ("Why Hire Krishna") */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-color)] space-y-6">
            <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center justify-between">
              <span>Recruiter Overview</span>
              <span className="text-xs font-normal text-[var(--accent-emerald)] px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                30-Sec Summary
              </span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-main)]">Target Role</h4>
                  <p className="text-xs text-[var(--text-muted)]">Junior Java Backend Developer / Software Engineering Intern</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-main)]">Core Tech Stack</h4>
                  <p className="text-xs text-[var(--text-muted)]">Java 17, Spring Boot, REST APIs, Microservices, Spring Data JPA, PostgreSQL, Gemini API</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-main)]">Problem Solving Proof</h4>
                  <p className="text-xs text-[var(--text-muted)]">100+ LeetCode problems solved using Java with verified Big-O complexity analysis</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-main)]">Academic Standing</h4>
                  <p className="text-xs text-[var(--text-muted)]">B.Tech CSE at Ambalika Institute (AKTU), 7.0+ CGPA, Expected Grad: 2027</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-main)]">Location & Availability</h4>
                  <p className="text-xs text-[var(--text-muted)]">Lucknow, India (Open to Remote & Onsite Opportunities)</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={personalInfo.resumePath}
                download="Krishna_Resume.pdf"
                className="w-full py-2.5 px-4 rounded-xl bg-[var(--border-color)] hover:bg-[var(--accent-emerald)] hover:text-white text-[var(--text-main)] text-xs font-semibold text-center block transition-all"
              >
                Download Official Resume (PDF)
              </a>
            </div>
          </div>

        </div>

        {/* 4 Technical Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {aboutData.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-[var(--border-color)] space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/20 flex items-center justify-center text-[var(--accent-emerald)]">
                <DynamicIcon name={pillar.icon} className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[var(--text-main)]">{pillar.title}</h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
