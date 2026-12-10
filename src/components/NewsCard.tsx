import React from 'react';
import { ArrowRight, Edit3 } from 'lucide-react';
import type { Language, NewsItem } from '../types/portal';
import { SafeImage } from './SafeImage';

interface NewsCardProps {
  lang: Language;
  item: NewsItem;
  onSelect: (item: NewsItem) => void;
  isAdmin?: boolean;
  onAdminEdit?: (newsId: string) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  lang,
  item,
  onSelect,
  isAdmin = false,
  onAdminEdit,
}) => {
  return (
    <article className="flex flex-col bg-white border border-[#E2DFD7] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#0B132B] transition-colors duration-150 group">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E2DFD7] relative">
        <SafeImage
          src={item.imageUrl}
          alt={item.title[lang]}
          fallbackTitle={item.title[lang]}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {isAdmin && onAdminEdit && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAdminEdit(item.id);
            }}
            aria-label="Edit news"
            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 bg-[#0B132B]/90 text-[#D4943A] hover:bg-[#B72429] hover:text-white text-[11px] font-bold rounded-lg transition-colors"
          >
            <Edit3 className="w-3 h-3" />
            <span>{lang === 'mn' ? 'Засах' : 'Edit'}</span>
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-[11px] text-[#64748B] mb-2.5">
          <span className="font-bold tracking-[0.04em] uppercase text-[#B72429]">
            {item.categoryLabel[lang]}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{item.publishedAt}</span>
        </div>

        <h3 className="font-serif text-[18px] font-semibold leading-snug text-[#0B132B] group-hover:text-[#B72429] transition-colors mb-2 line-clamp-2">
          {item.title[lang]}
        </h3>

        <p className="text-xs text-[#475569] leading-relaxed line-clamp-2 mb-5">
          {item.summary[lang]}
        </p>

        <div className="mt-auto pt-3.5 border-t border-[#E2DFD7]">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] hover:text-[#B72429] transition-colors"
          >
            <span>{lang === 'mn' ? 'Дэлгэрэнгүй' : 'Read article'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B72429] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
