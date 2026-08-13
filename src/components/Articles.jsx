import React, { useState } from 'react';
import { articlesData } from '../data/portfolioData';
import { BookOpenIcon, ChevronRightIcon } from './Icons';
import { ArticleModal } from './ArticleModal';

export const Articles = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="articles" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-xs font-semibold uppercase tracking-wider">
            Technical Insights
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Technical Articles & Notes ✍️
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Short, focused technical write-ups demonstrating backend architectural patterns, Spring Security, and AI integration.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articlesData.map((article) => (
            <div
              key={article.id}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-[var(--border-color)] space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full badge-emerald text-[11px] font-semibold">
                    {article.tag}
                  </span>
                  <span className="text-xs text-[var(--text-dim)] font-medium">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text-main)] hover:text-[var(--accent-emerald)] transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <button
                onClick={() => setSelectedArticle(article)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-emerald)] hover:text-emerald-400 transition-colors pt-2"
              >
                <BookOpenIcon className="w-4 h-4" />
                <span>Read Full Technical Guide</span>
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Reader Modal */}
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </section>
  );
};
