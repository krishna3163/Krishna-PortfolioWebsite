import React, { useState, useEffect } from 'react';
import { SearchIcon, XIcon, GithubIcon, CodeIcon, DownloadIcon, SparklesIcon, MoonIcon, SunIcon, MessageSquareIcon, UserIcon } from './Icons';
import { personalInfo, projectsData } from '../data/portfolioData';

export const CommandPalette = ({
  isOpen,
  onClose,
  onOpenRecruiter,
  onOpenResume,
  onOpenChat,
  onToggleTheme,
  theme
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or state trigger
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { id: 'recruiter', title: 'Open Recruiter Mode (30-Sec Pitch)', category: 'Actions', icon: '⚡', run: () => { onClose(); onOpenRecruiter(); } },
    { id: 'resume', title: 'View / Download PDF Resume', category: 'Actions', icon: '📄', run: () => { onClose(); onOpenResume(); } },
    { id: 'chat', title: 'Open Live Support & AI Chat', category: 'Actions', icon: '💬', run: () => { onClose(); onOpenChat(); } },
    { id: 'theme', title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, category: 'Actions', icon: theme === 'dark' ? '☀️' : '🌙', run: () => { onToggleTheme(); } },
    { id: 'github', title: 'Visit Krishna GitHub Profile', category: 'Links', icon: '🐙', run: () => window.open(personalInfo.github, '_blank') },
    { id: 'leetcode', title: 'Visit LeetCode Profile (100+ Solved)', category: 'Links', icon: '🧩', run: () => window.open(personalInfo.leetcode, '_blank') },
    { id: 'linkedin', title: 'Visit LinkedIn Profile', category: 'Links', icon: '💼', run: () => window.open(personalInfo.linkedin, '_blank') },
    { id: 'sec-about', title: 'Navigate to About Section', category: 'Sections', icon: '👤', run: () => { onClose(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'sec-skills', title: 'Navigate to Skills Matrix', category: 'Sections', icon: '🛠️', run: () => { onClose(); document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'sec-projects', title: 'Navigate to Flagship Projects', category: 'Sections', icon: '🚀', run: () => { onClose(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'sec-contact', title: 'Navigate to Contact Form', category: 'Sections', icon: '📬', run: () => { onClose(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); } },
    ...projectsData.map(p => ({
      id: `proj-${p.id}`,
      title: `Project Case Study: ${p.title}`,
      category: 'Projects',
      icon: '📁',
      run: () => { onClose(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }
    }))
  ];

  const filteredActions = actions.filter(act => 
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (act) => {
    if (act && act.run) {
      act.run();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="w-full max-w-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
          <SearchIcon className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. Recruiter, Resume, Spring Boot, GitHub)..."
            className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder-[var(--text-dim)] focus:outline-none"
          />
          <span className="text-[10px] font-mono px-2 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-dim)] shrink-0 ml-2">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-[var(--border-color)]/30">
          {filteredActions.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--text-muted)]">
              No command matching "<span className="text-[var(--accent-emerald)]">{query}</span>"
            </div>
          ) : (
            filteredActions.map((act, index) => (
              <button
                key={act.id}
                onClick={() => handleSelect(act)}
                className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between text-xs transition-all ${
                  index === selectedIndex ? 'bg-[var(--accent-emerald)]/15 border border-[var(--accent-emerald)]/30 text-[var(--text-main)]' : 'hover:bg-[var(--bg-card)] text-[var(--text-muted)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{act.icon}</span>
                  <span className="font-medium text-[var(--text-main)]">{act.title}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-dim)]">
                  {act.category}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 border-t border-[var(--border-color)] bg-[var(--bg-primary)] text-[10px] text-[var(--text-dim)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] font-mono text-[9px]">↵ Enter</kbd> to execute</span>
          </div>
          <span>Shortcut: <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] font-mono text-[9px]">Ctrl + K</kbd></span>
        </div>
      </div>
    </div>
  );
};
