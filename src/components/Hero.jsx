import React from 'react';
import { personalInfo, statsData } from '../data/portfolioData';
import { 
  DownloadIcon, 
  ChevronRightIcon, 
  MailIcon, 
  GithubIcon, 
  LinkedinIcon, 
  LeetcodeIcon, 
  PhoneIcon, 
  MapPinIcon,
  SparklesIcon,
  FileTextIcon
} from './Icons';
import { InteractiveTerminal } from './InteractiveTerminal';

export const Hero = ({ onOpenRecruiter, onOpenResume, onOpenChat }) => {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Glow background accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--accent-emerald)]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status pill badge & Recruiter trigger */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-emerald text-xs font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] animate-ping" />
                <span>{personalInfo.statusBadge}</span>
              </div>

              <button
                onClick={onOpenRecruiter}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition-all"
              >
                <span>⚡ Recruiter Mode</span>
              </button>
            </div>

            {/* Main Title & Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-main)] leading-[1.15]">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-emerald)] via-[var(--accent-teal)] to-cyan-400">Krishna</span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-[var(--accent-emerald)] tracking-wide">
                {personalInfo.title}
              </p>
            </div>

            {/* Core Pitch Statement */}
            <blockquote className="p-4 rounded-xl glass-panel border-l-4 border-l-[var(--accent-emerald)] text-sm sm:text-base text-[var(--text-muted)] italic leading-relaxed">
              "{personalInfo.bioHeadline}"
            </blockquote>

            {/* Short Bio */}
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {personalInfo.shortIntro}
            </p>

            {/* Location & Quick Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-dim)] font-medium">
              <div className="flex items-center gap-1.5">
                <MapPinIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MailIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
                <span>{personalInfo.email}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenRecruiter}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white font-semibold text-sm shadow-lg shadow-[var(--accent-emerald)]/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>⚡ Recruiter 30-Sec View</span>
                <ChevronRightIcon className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-emerald)]/50 font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <FileTextIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
                <span>View Resume PDF</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] font-semibold text-sm transition-all"
              >
                <span>Browse Projects</span>
              </a>
            </div>

            {/* Social Links Bar */}
            <div className="pt-4 flex items-center gap-3">
              <span className="text-xs font-semibold text-[var(--text-dim)] uppercase tracking-wider">Profiles:</span>
              
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
                title="GitHub: github.com/krishna3163"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
                title="LinkedIn: linkedin.com/in/krishna0858"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
                title="LeetCode: 100+ Solved"
              >
                <LeetcodeIcon className="w-4 h-4 text-amber-400" />
              </a>
            </div>

          </div>

          {/* Right Column: Live Interactive REST Terminal & CLI */}
          <div className="lg:col-span-5">
            <InteractiveTerminal 
              onOpenResume={onOpenResume}
              onOpenChat={onOpenChat}
              onOpenRecruiter={onOpenRecruiter}
            />
          </div>

        </div>

        {/* Quick Stats Counter Bar */}
        <div className="mt-16 pt-8 border-t border-[var(--border-color)]/60 grid grid-cols-2 md:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-2xl border border-[var(--border-color)] text-center space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-emerald)] to-cyan-400">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-[var(--text-main)]">{stat.label}</div>
              <div className="text-[11px] text-[var(--text-dim)]">{stat.subtext}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
