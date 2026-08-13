import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { MailIcon, PhoneIcon, MapPinIcon, SendIcon, CheckCircleIcon, GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(''), 2000);
  };

  return (
    <section id="contact" className="py-20 relative bg-[var(--bg-secondary)]/40 border-t border-[var(--border-color)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Let's Build Something Useful
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] font-medium">
            "Have a project, internship opportunity, or interesting problem? Let's talk."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel p-6 rounded-2xl border border-[var(--border-color)] space-y-4">
              <h3 className="text-lg font-bold text-[var(--text-main)]">Direct Contact Information</h3>
              
              {/* Email */}
              <div className="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] flex items-center justify-center shrink-0">
                    <MailIcon className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[10px] uppercase font-bold text-[var(--text-dim)]">Email</div>
                    <a href={`mailto:${personalInfo.email}`} className="text-xs font-semibold text-[var(--text-main)] hover:text-[var(--accent-emerald)] transition-colors truncate block">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-color)] text-[10px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all shrink-0"
                >
                  {copiedField === 'email' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              {/* Phone */}
              <div className="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] flex items-center justify-center shrink-0">
                    <PhoneIcon className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[10px] uppercase font-bold text-[var(--text-dim)]">Phone</div>
                    <a href={`tel:${personalInfo.phone}`} className="text-xs font-semibold text-[var(--text-main)] hover:text-[var(--accent-emerald)] transition-colors truncate block">
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-color)] text-[10px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all shrink-0"
                >
                  {copiedField === 'phone' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              {/* Location */}
              <div className="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] flex items-center justify-center shrink-0">
                  <MapPinIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-[var(--text-dim)]">Location</div>
                  <div className="text-xs font-semibold text-[var(--text-main)]">
                    {personalInfo.location}
                  </div>
                </div>
              </div>

            </div>

            {/* Social Profiles Grid */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover p-4 rounded-xl border border-[var(--border-color)] text-center space-y-1 block"
              >
                <GithubIcon className="w-5 h-5 text-[var(--text-main)] mx-auto" />
                <div className="text-xs font-bold text-[var(--text-main)]">GitHub</div>
                <div className="text-[10px] text-[var(--text-dim)]">krishna3163</div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover p-4 rounded-xl border border-[var(--border-color)] text-center space-y-1 block"
              >
                <LinkedinIcon className="w-5 h-5 text-blue-400 mx-auto" />
                <div className="text-xs font-bold text-[var(--text-main)]">LinkedIn</div>
                <div className="text-[10px] text-[var(--text-dim)]">krishna0858</div>
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover p-4 rounded-xl border border-[var(--border-color)] text-center space-y-1 block"
              >
                <LeetcodeIcon className="w-5 h-5 text-amber-400 mx-auto" />
                <div className="text-xs font-bold text-[var(--text-main)]">LeetCode</div>
                <div className="text-[10px] text-[var(--text-dim)]">100+ Solved</div>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-color)]">
            {submitted ? (
              <div className="p-8 text-center space-y-3 animate-in fade-in duration-300">
                <CheckCircleIcon className="w-12 h-12 text-[var(--accent-emerald)] mx-auto" />
                <h3 className="text-xl font-bold text-[var(--text-main)]">Message Received!</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  Thank you for reaching out. Krishna will respond to your message promptly at <span className="font-semibold text-[var(--text-main)]">{personalInfo.email}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-[var(--text-main)]">Send a Direct Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[var(--text-muted)]">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hiring Manager / Recruiter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[var(--text-muted)]">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Developer Internship Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">Message *</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Write your message or project details here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white text-xs font-bold shadow-lg shadow-[var(--accent-emerald)]/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  <SendIcon className="w-4 h-4" />
                  <span>Send Message to Krishna</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
