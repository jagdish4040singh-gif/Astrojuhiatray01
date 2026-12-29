import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ASTROLOGY_ARTICLES,
  type AstrologyArticle,
} from '../data/articlesData';
import type { Language } from '../types/astrology';

interface ArticlesSectionProps {
  lang: Language;
}

export function ArticlesSection({ lang }: ArticlesSectionProps) {
  const [selectedArticle, setSelectedArticle] =
    useState<AstrologyArticle | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <section
      id="articles"
      className="mx-auto max-w-[1160px] px-5 py-16 md:py-24"
    >
      <div className="mx-auto mb-10 max-w-[680px] text-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
          {lang === 'hi' ? 'वैदिक लेख व ज्ञान' : 'Vedic Articles & Essays'}
        </p>
        <h2 className="font-display mt-2 text-[clamp(1.9rem,3.3vw,2.65rem)] font-bold tracking-[-0.02em] text-[#2c2822]">
          {lang === 'hi'
            ? 'ज्योतिष को गहराई से समझें'
            : 'Thoughtful Astrology Reads'}
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#615b50]">
          {lang === 'hi'
            ? 'राहु-केतु महादशा, लक्ष्मीनारायण योग, सूर्य-शनि संतुलन और कुंडली के 12 भावों पर सरल व सारगर्भित लेख।'
            : 'Concise essays covering lunar nodes, planetary balance, classical yogas, and birth chart fundamentals.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {ASTROLOGY_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="flex flex-col rounded-[22px] border border-[var(--line)] bg-white/90 p-6 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#d4c356] sm:p-7"
          >
            <div className="flex items-center justify-between gap-3 text-xs text-[#615b50]">
              <p className="font-semibold text-[#6e5900]">
                {lang === 'hi' ? article.category.hi : article.category.en}
                <span aria-hidden="true" className="mx-2 text-[#b8ae96]">·</span>
                <span className="font-medium text-[#615b50]">
                  {lang === 'hi' ? article.readTime.hi : article.readTime.en}
                </span>
              </p>
              <span className="tabular-nums font-bold text-[#6e5900]">
                {article.number}
              </span>
            </div>

            <h3 className="font-display mt-3 text-[21px] leading-[1.3] font-bold text-[#2c2822]">
              {lang === 'hi' ? article.title.hi : article.title.en}
            </h3>

            <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.72] text-[#5c564b]">
              {lang === 'hi' ? article.excerpt.hi : article.excerpt.en}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-4">
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-bold text-[#2c2822] transition-colors hover:text-[#6e5900]"
              >
                <BookOpen className="h-4 w-4 text-[#6e5900]" />
                <span>{lang === 'hi' ? 'पूरा लेख पढ़ें' : 'Read Article'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="flex max-h-[88vh] w-full max-w-[660px] flex-col overflow-hidden rounded-[24px] border border-[#e4d77e] bg-[#fcfbf5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] bg-white px-6 py-5">
              <div>
                <p className="text-xs font-semibold text-[#6e5900]">
                  {lang === 'hi'
                    ? selectedArticle.category.hi
                    : selectedArticle.category.en}{' '}
                  ·{' '}
                  {lang === 'hi'
                    ? selectedArticle.readTime.hi
                    : selectedArticle.readTime.en}
                </p>
                <h3
                  id="article-modal-title"
                  className="font-display mt-1 text-2xl leading-snug font-bold text-[#2c2822]"
                >
                  {lang === 'hi'
                    ? selectedArticle.title.hi
                    : selectedArticle.title.en}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label={lang === 'hi' ? 'बंद करें' : 'Close article'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[#2c2822] hover:bg-[#fff8cf]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6 text-[15.5px] leading-[1.85] text-[#433e36]">
              {selectedArticle.paragraphs.map((p, idx) => (
                <p key={idx}>{lang === 'hi' ? p.hi : p.en}</p>
              ))}

              <div className="mt-5 rounded-2xl border border-[#e4d77e] bg-[#fff8cf]/70 p-4 text-[14px] font-medium leading-relaxed text-[#2c2822]">
                <span className="font-bold text-[#6e5900]">
                  {lang === 'hi' ? 'मुख्य सार: ' : 'Key Reflection: '}
                </span>
                {lang === 'hi'
                  ? selectedArticle.keyInsight.hi
                  : selectedArticle.keyInsight.en}
              </div>
            </div>

            <div className="flex justify-end border-t border-[var(--line)] bg-white px-6 py-4">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="min-h-[42px] rounded-full bg-[#2c2822] px-6 py-2 text-sm font-bold text-[#f1e135] hover:bg-[#1f1c17]"
              >
                {lang === 'hi' ? 'लेख बंद करें' : 'Close Reader'}
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
