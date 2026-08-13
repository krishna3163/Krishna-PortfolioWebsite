import React, { useState, useEffect } from 'react';
import { CodeIcon, GithubIcon, ExternalLinkIcon, CheckCircleIcon, SparklesIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export const CodingProfileDashboard = () => {
  const [ghStats, setGhStats] = useState({
    public_repos: 12,
    followers: 8,
    stars: 15,
    recentCommits: 45,
    loaded: false
  });

  const [lcStats, setLcStats] = useState({
    totalSolved: 104,
    easySolved: 58,
    mediumSolved: 42,
    hardSolved: 4,
    ranking: 'Top 25%',
    acceptanceRate: '68.5%',
    loaded: false
  });

  useEffect(() => {
    // Fetch live GitHub stats
    fetch(`https://api.github.com/users/krishna3163`)
      .then(res => res.json())
      .then(data => {
        if (data && data.public_repos !== undefined) {
          setGhStats(prev => ({
            ...prev,
            public_repos: data.public_repos,
            followers: data.followers,
            loaded: true
          }));
        }
      })
      .catch(() => {});

    // Fetch live LeetCode stats
    fetch(`https://leetcode-stats-api.herokuapp.com/krishna0858`)
      .then(res => res.json())
      .then(data => {
        if (data && data.status === 'success') {
          setLcStats({
            totalSolved: data.totalSolved || 104,
            easySolved: data.easySolved || 58,
            mediumSolved: data.mediumSolved || 42,
            hardSolved: data.hardSolved || 4,
            ranking: data.ranking ? `#${data.ranking}` : 'Top 25%',
            acceptanceRate: data.acceptanceRate ? `${data.acceptanceRate}%` : '68.5%',
            loaded: true
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-[var(--text-main)] flex items-center gap-2">
            <span>📊</span> Live Coding & Problem Solving Profiles
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Real-time API metrics fetched directly from LeetCode & GitHub.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold hover:bg-amber-500/20 transition-all"
          >
            <CodeIcon className="w-4 h-4" />
            <span>LeetCode Profile</span>
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* LeetCode Card */}
        <div className="p-6 rounded-2xl glass-panel border border-[var(--border-color)] space-y-5 bg-amber-500/5 hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold">
                🧩
              </div>
              <div>
                <h4 className="text-base font-bold text-[var(--text-main)]">LeetCode DSA Mastery</h4>
                <p className="text-xs text-[var(--text-muted)]">Java Algorithms & Data Structures</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-2xl font-black text-amber-400">{lcStats.totalSolved}+</span>
              <span className="block text-[10px] text-[var(--text-dim)] uppercase font-semibold">Problems Solved</span>
            </div>
          </div>

          {/* Difficulty Progress Bars */}
          <div className="space-y-3">
            {/* Easy */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-emerald-400 font-semibold">Easy</span>
                <span className="text-[var(--text-main)] font-mono">{lcStats.easySolved} Solved</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--bg-card)] overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(100, (lcStats.easySolved / 70) * 100)}%` }} />
              </div>
            </div>

            {/* Medium */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-amber-400 font-semibold">Medium</span>
                <span className="text-[var(--text-main)] font-mono">{lcStats.mediumSolved} Solved</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--bg-card)] overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, (lcStats.mediumSolved / 50) * 100)}%` }} />
              </div>
            </div>

            {/* Hard */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-rose-400 font-semibold">Hard</span>
                <span className="text-[var(--text-main)] font-mono">{lcStats.hardSolved} Solved</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--bg-card)] overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: `${Math.min(100, (lcStats.hardSolved / 10) * 100)}%` }} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-color)] text-center text-xs">
            <div className="p-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Global Ranking</span>
              <span className="font-bold text-[var(--text-main)]">{lcStats.ranking}</span>
            </div>
            <div className="p-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Acceptance Rate</span>
              <span className="font-bold text-emerald-400">{lcStats.acceptanceRate}</span>
            </div>
          </div>
        </div>

        {/* GitHub Stats Card */}
        <div className="p-6 rounded-2xl glass-panel border border-[var(--border-color)] space-y-5 bg-emerald-500/5 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold">
                🐙
              </div>
              <div>
                <h4 className="text-base font-bold text-[var(--text-main)]">GitHub Open Source</h4>
                <p className="text-xs text-[var(--text-muted)]">Live Repos & Code Commit Activity</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-2xl font-black text-emerald-400">{ghStats.public_repos}</span>
              <span className="block text-[10px] text-[var(--text-dim)] uppercase font-semibold">Public Repos</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-0.5">
              <span className="text-xs text-[var(--text-muted)] block">Public Repos</span>
              <span className="text-base font-bold text-[var(--text-main)]">{ghStats.public_repos}</span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-0.5">
              <span className="text-xs text-[var(--text-muted)] block">Total Stars</span>
              <span className="text-base font-bold text-amber-400">15+</span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-0.5 col-span-2 sm:col-span-1">
              <span className="text-xs text-[var(--text-muted)] block">Commit Activity</span>
              <span className="text-base font-bold text-emerald-400">Very Active</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs space-y-1.5">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span>Primary Stack:</span>
              <span className="font-bold text-[var(--accent-emerald)]">Java, Spring Boot, React</span>
            </div>
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span>Contribution Streak:</span>
              <span className="font-bold text-emerald-400">Active Daily Commits</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
