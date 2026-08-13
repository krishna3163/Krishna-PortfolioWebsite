import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { MoonIcon, SunIcon, MenuIcon, XIcon, DownloadIcon, CodeIcon, ShieldIcon } from './Icons';

export const Navbar = ({ theme, toggleTheme, onOpenAuth, currentUser }) => {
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
    { name: 'Achievements', href: '#achievements' },
    { name: 'Articles', href: '#articles' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[var(--bg-primary)]/85 backdrop-blur-md border-b border-[var(--border-color)] shadow-lg'
          : 'py-5 bg-transparent'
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
        <div className="hidden md:flex items-center gap-3">
          {/* User Login / Signup Status Button */}
          <button
            onClick={onOpenAuth}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-emerald)] transition-all"
          >
            <ShieldIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            <span>{currentUser ? `Hi, ${currentUser.name || 'Verified'}` : 'Login / Signup'}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <SunIcon className="w-4 h-4 text-amber-400" />
            ) : (
              <MoonIcon className="w-4 h-4 text-indigo-500" />
            )}
          </button>

          {/* Download Resume Button */}
          <a
            href={personalInfo.resumePath}
            download="Krishna_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white shadow-md shadow-[var(--accent-emerald)]/20 hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenAuth}
            className="p-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--accent-emerald)]"
          >
            <ShieldIcon className="w-4 h-4" />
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
              onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)]"
            >
              <ShieldIcon className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>{currentUser ? `User: ${currentUser.email}` : 'Login / Signup'}</span>
            </button>

            <a
              href={personalInfo.resumePath}
              download="Krishna_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-xl bg-[var(--accent-emerald)] text-white shadow-md"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
