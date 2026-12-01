import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Language, NewsItem } from '../types/portal';
import { SafeImage } from './SafeImage';

interface NewsCardProps {
  lang: Language;
  item: NewsItem;
  onSelect: (item: NewsItem) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ lang, item, onSelect }) => {
  return (
    <article className="flex flex-col bg-white border border-[#E6EAF0] rounded-xs overflow-hidden hover:border-black hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.16)] transition-all duration-200 group">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E6EAF0]">
        <SafeImage
          src={item.imageUrl}
          alt={item.title[lang]}
          fallbackTitle={item.title[lang]}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-[11px] text-[#667085] mb-2.5">
          <span className="font-bold tracking-[0.04em] uppercase text-[#B72429]">
            {item.categoryLabel[lang]}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{item.publishedAt}</span>
        </div>

        <h3 className="font-serif text-[18px] font-semibold leading-snug text-black group-hover:text-[#B72429] transition-colors mb-2.5 line-clamp-2">
          {item.title[lang]}
        </h3>

        <p className="text-xs sm:text-sm text-[#667085] leading-relaxed line-clamp-3 mb-5">
          {item.summary[lang]}
        </p>

        <div className="mt-auto pt-3.5 border-t border-[#E6EAF0]">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-black hover:text-[#B72429] transition-colors"
          >
            <span>{lang === 'mn' ? 'Дэлгэрэнгүй унших' : 'Read article'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B72429] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
