import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { MoonIcon, SunIcon, MenuIcon, XIcon, DownloadIcon, CodeIcon, ShieldIcon, SearchIcon, SparklesIcon, FileTextIcon, UserIcon } from './Icons';

export const Navbar = ({
  theme,
  toggleTheme,
  onOpenAuth,
  onOpenRecruiter,
  onOpenCommandPalette,
  onOpenResume,
  onOpenVisitorProfile,
  currentUser
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Articles', href: '#articles' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[var(--bg-primary)]/85 backdrop-blur-md border-b border-[var(--border-color)] shadow-lg'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-[var(--text-main)] hover:text-[var(--accent-emerald)] transition-colors"
        >
          <div className="w-9 h-9 rounded-lg bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/30 flex items-center justify-center text-[var(--accent-emerald)]">
            <CodeIcon className="w-5 h-5" />
          </div>
          <span>
            Krishna<span className="text-[var(--accent-emerald)]">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-1.5 text-xs xl:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--border-color)]/30 rounded-lg transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Recruiter Mode Button */}
          <button
            onClick={onOpenRecruiter}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all shadow-sm"
            title="30-Second Recruiter Pitch"
          >
            <span>⚡</span>
            <span>Recruiter Mode</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
            title="Search or Run Command (Ctrl + K)"
          >
            <SearchIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-color)]">
              Ctrl+K
            </kbd>
          </button>

          {/* Resume PDF Button */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-emerald)] transition-all"
          >
            <FileTextIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            <span>Resume</span>
          </button>

          {/* User Account / Auth Button */}
          {currentUser ? (
            <button
              onClick={onOpenVisitorProfile}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-xl bg-[var(--accent-emerald)]/15 border border-[var(--accent-emerald)]/40 text-[var(--text-main)] hover:bg-[var(--accent-emerald)]/25 transition-all"
            >
              <div className="w-5 h-5 rounded-full bg-[var(--accent-emerald)] text-white flex items-center justify-center text-[10px]">
                {(currentUser.name || 'U').charAt(0).toUpperCase()}
              </div>
              <span className="max-w-[80px] truncate">{currentUser.name || 'User'}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white shadow-md shadow-[var(--accent-emerald)]/20 hover:opacity-95 transition-all"
            >
              <ShieldIcon className="w-3.5 h-3.5" />
              <span>Login / Signup</span>
            </button>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
          >
            {theme === 'dark' ? (
              <SunIcon className="w-4 h-4 text-amber-400" />
            ) : (
              <MoonIcon className="w-4 h-4 text-indigo-500" />
            )}
          </button>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenRecruiter}
            className="px-2.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold"
          >
            ⚡ Pitch
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]"
          >
            {theme === 'dark' ? <SunIcon className="w-4 h-4 text-amber-400" /> : <MoonIcon className="w-4 h-4 text-indigo-500" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 px-4 pt-3 pb-6 bg-[var(--bg-secondary)] border-b border-[var(--border-color)] shadow-2xl flex flex-col gap-2 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--border-color)]/30 rounded-lg transition-all"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-3 border-t border-[var(--border-color)] space-y-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenRecruiter(); }}
              className="w-full py-2.5 px-4 text-xs font-bold rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center gap-2"
            >
              <span>⚡</span>
              <span>Open Recruiter 30-Sec View</span>
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
              className="w-full py-2.5 px-4 text-xs font-semibold rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] flex items-center justify-center gap-2"
            >
              <FileTextIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>View / Download Resume</span>
            </button>

            {currentUser ? (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenVisitorProfile(); }}
                className="w-full py-2.5 px-4 text-xs font-bold rounded-xl bg-[var(--accent-emerald)]/15 text-[var(--text-main)] border border-[var(--accent-emerald)]/40 flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
                <span>Hi, {currentUser.name || 'User'}</span>
              </button>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                className="w-full py-2.5 px-4 text-xs font-semibold rounded-xl bg-[var(--accent-emerald)] text-white flex items-center justify-center gap-2"
              >
                <ShieldIcon className="w-4 h-4" />
                <span>Login / Signup Account</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
