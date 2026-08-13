import React from 'react';
import { XIcon, BookOpenIcon } from './Icons';

export const ArticleModal = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-emerald)]/40 transition-all"
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pb-4 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full badge-emerald text-xs font-semibold">
              {article.tag}
            </span>
            <span className="text-xs text-[var(--text-dim)]">{article.readTime}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
            {article.title}
          </h3>

          <p className="text-xs sm:text-sm text-[var(--text-muted)] italic">
            {article.summary}
          </p>
        </div>

        {/* Formatted Article Body */}
        <div className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed space-y-4 font-sans whitespace-pre-wrap">
          {article.content}
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-[var(--border-color)] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-semibold"
          >
            Close Article
          </button>
        </div>

      </div>
    </div>
  );
};
