import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { CodeIcon, DownloadIcon, GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

export const Footer = () => {
  return (
    <footer className="py-12 bg-[var(--bg-primary)] border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/30 flex items-center justify-center text-[var(--accent-emerald)]">
              <CodeIcon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[var(--text-main)]">
                Krishna Kumar
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                Java Backend Developer & AI Enthusiast
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs font-medium text-[var(--text-muted)]">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-emerald)] transition-colors flex items-center gap-1.5"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-emerald)] transition-colors flex items-center gap-1.5"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-emerald)] transition-colors flex items-center gap-1.5"
            >
              <LeetcodeIcon className="w-4 h-4 text-amber-400" />
              <span>LeetCode</span>
            </a>
          </div>

          {/* Download Resume Action */}
          <a
            href={personalInfo.resumePath}
            download="Krishna_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-emerald)] transition-all"
          >
            <DownloadIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            <span>Download Resume PDF</span>
          </a>

        </div>

        <div className="pt-6 border-t border-[var(--border-color)]/40 text-center text-xs text-[var(--text-dim)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © {new Date().getFullYear()} Krishna Kumar. All rights reserved.
          </div>
          <div>
            Designed & Built with React, Tailwind CSS & Clean Code Principles.
          </div>
        </div>
      </div>
    </footer>
  );
};
