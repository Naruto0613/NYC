import React, { useState } from 'react';
import { ArrowRight, Edit3, Plus } from 'lucide-react';
import type { Language, NewsCategoryKey, NewsItem } from '../types/portal';
import { filterNewsByCategory } from '../utils/portalLogic';
import { NewsCard } from './NewsCard';
import { SafeImage } from './SafeImage';

interface NewsSectionProps {
  lang: Language;
  items: NewsItem[];
  onOpenArticle: (item: NewsItem) => void;
  onViewAll?: () => void;
  showViewAll?: boolean;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (newsId: string) => void;
}

const NEWS_FILTERS: { key: NewsCategoryKey; label: { mn: string; en: string } }[] = [
  { key: 'all', label: { mn: 'Бүгд', en: 'All' } },
  { key: 'national', label: { mn: 'Үндэсний мэдээ', en: 'National' } },
  { key: 'youth', label: { mn: 'Залуучууд', en: 'Youth' } },
  { key: 'education', label: { mn: 'Боловсрол', en: 'Education' } },
  { key: 'society', label: { mn: 'Нийгэм', en: 'Society' } },
  { key: 'international', label: { mn: 'Олон улсын мэдээ', en: 'International' } },
];

export const NewsSection: React.FC<NewsSectionProps> = ({
  lang,
  items,
  onOpenArticle,
  onViewAll,
  showViewAll = true,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategoryKey>('all');
  const filtered = filterNewsByCategory(items, selectedCategory);
  const leadArticle = filtered[0];
  const gridArticles = filtered.slice(1);

  return (
    <section
      id="section-news"
      aria-labelledby="heading-news"
      className="w-full py-14 sm:py-18 bg-[#F3F1EC] border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div>
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn' ? 'БОДЛОГЫН МЭДЭЭ БА ТОЙМ' : 'POLICY BRIEFINGS & UPDATES'}
            </div>
            <h2
              id="heading-news"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-[#0B132B]"
            >
              {lang === 'mn' ? 'Мэдээ, мэдээлэл' : 'News & Briefings'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && onAdminAdd && (
              <button
                type="button"
                onClick={onAdminAdd}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Мэдээ нэмэх' : 'Add News'}</span>
              </button>
            )}

            {showViewAll && onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B72429] hover:underline whitespace-nowrap"
              >
                <span>{lang === 'mn' ? 'Бүх мэдээг харах' : 'View all news'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive News Category Minimal Filter Tabs */}
        <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-2 mb-8 border-b border-[#D8D3C8]">
          {NEWS_FILTERS.map((f) => {
            const active = selectedCategory === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setSelectedCategory(f.key)}
                className={`pb-2 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  active
                    ? 'text-[#B72429] border-[#B72429]'
                    : 'text-[#475569] border-transparent hover:text-[#0B132B]'
                }`}
              >
                {f.label[lang]}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E2DFD7] rounded-2xl p-8 text-center">
            <p className="text-sm font-semibold text-[#0B132B]">
              {lang === 'mn' ? 'Энэ ангилалд мэдээ олдсонгүй.' : 'No articles in this category yet.'}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Secondary Article */}
            {leadArticle && (
              <article className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E2DFD7] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#0B132B] transition-colors duration-150 group relative">
                <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E2DFD7] relative">
                  <SafeImage
                    src={leadArticle.imageUrl}
                    alt={leadArticle.title[lang]}
                    fallbackTitle={leadArticle.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {isAdmin && onAdminEdit && (
                    <button
                      type="button"
                      onClick={() => onAdminEdit(leadArticle.id)}
                      aria-label="Edit news"
                      className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 bg-[#0B132B]/90 text-[#D4943A] hover:bg-[#B72429] hover:text-white text-[11px] font-bold rounded-lg transition-colors"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>{lang === 'mn' ? 'Засах' : 'Edit'}</span>
                    </button>
                  )}
                </div>
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs text-[#64748B] mb-3">
                    <span className="font-bold tracking-[0.06em] uppercase text-[11px] text-[#B72429]">
                      {leadArticle.categoryLabel[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] tabular-nums">{leadArticle.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.author[lang]}</span>
                  </div>
                  <h3 className="font-serif text-[22px] sm:text-[26px] font-semibold leading-snug text-[#0B132B] group-hover:text-[#B72429] transition-colors mb-3">
                    {leadArticle.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-6 max-w-2xl line-clamp-2">
                    {leadArticle.summary[lang]}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(leadArticle)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl transition-colors duration-150"
                    >
                      <span>{lang === 'mn' ? 'Дэлгэрэнгүй унших' : 'Read full story'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Three-Column News Grid */}
            {gridArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridArticles.map((item) => (
                  <NewsCard
                    key={item.id}
                    lang={lang}
                    item={item}
                    onSelect={onOpenArticle}
                    isAdmin={isAdmin}
                    onAdminEdit={onAdminEdit}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
