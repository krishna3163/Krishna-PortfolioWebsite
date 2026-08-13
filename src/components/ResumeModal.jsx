import React from 'react';
import { XIcon, DownloadIcon, ExternalLinkIcon, PrinterIcon, FileTextIcon } from './Icons';

export const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const resumeUrl = '/KrishnaResume84.pdf';

  const handlePrint = () => {
    const iframe = document.getElementById('resume-pdf-frame');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } else {
      window.open(resumeUrl, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl h-[90vh] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]">
              <FileTextIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[var(--text-main)]">
                Krishna Kumar – Official Resume
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Java Backend Developer & Computer Science Undergraduate ('27)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              download="Krishna_Kumar_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-semibold hover:opacity-90 transition-all shadow-md shadow-[var(--accent-emerald)]/20"
            >
              <DownloadIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Download PDF</span>
            </a>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] text-xs font-medium transition-all"
            >
              <PrinterIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
              title="Open in new tab"
            >
              <ExternalLinkIcon className="w-4 h-4" />
            </a>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Frame Viewer */}
        <div className="flex-1 bg-slate-900 overflow-hidden relative">
          <iframe
            id="resume-pdf-frame"
            src={`${resumeUrl}#toolbar=0&navpanes=0`}
            title="Krishna Kumar Resume PDF"
            className="w-full h-full border-none"
          />
        </div>
      </div>
    </div>
  );
};
