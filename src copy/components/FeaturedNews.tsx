import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language, NewsItem } from '../types/portal';
import { SafeImage } from './SafeImage';

interface FeaturedNewsProps {
  lang: Language;
  slides: NewsItem[];
  onOpenArticle: (article: NewsItem) => void;
}

export const FeaturedNews: React.FC<FeaturedNewsProps> = ({
  lang,
  slides,
  onOpenArticle,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = slides[activeIndex] ?? slides[0];

  if (!current) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <article className="relative flex flex-col justify-end min-h-[450px] lg:min-h-[560px] h-full rounded-2xl overflow-hidden bg-black border border-black group">
      <SafeImage
        src={current.imageUrl}
        alt={current.title[lang]}
        fallbackTitle={current.title[lang]}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />

      {/* Measured editorial scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20"
      />

      {/* Top Slide Bar */}
      <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7">
        <div className="flex items-center gap-2.5 text-[11px]">
          <span className="font-bold tracking-[0.14em] uppercase text-[#F6EDDC]">
            {current.categoryLabel[lang]}
          </span>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <span className="font-mono tracking-wider text-white/80 tabular-nums">
            0{activeIndex + 1} / 0{slides.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label={lang === 'mn' ? 'Өмнөх мэдээ' : 'Previous featured story'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-black/65 text-white border border-white/20 hover:bg-[#B72429] hover:border-[#B72429] transition-colors duration-150"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={lang === 'mn' ? 'Дараагийн мэдээ' : 'Next featured story'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-black/65 text-white border border-white/20 hover:bg-[#B72429] hover:border-[#B72429] transition-colors duration-150"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Editorial Content */}
      <div className="relative z-10 mt-auto p-5 sm:p-8 lg:p-10 text-white">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#F6EDDC]/85 mb-3">
          <span className="font-mono tabular-nums">{current.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{current.author[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>
            {current.readMinutes} {lang === 'mn' ? 'мин унших' : 'min read'}
          </span>
        </div>

        <h1 className="font-serif text-[24px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.15] tracking-tight text-white mb-3.5 max-w-2xl [text-wrap:balance]">
          {current.title[lang]}
        </h1>

        <p className="text-xs sm:text-[15px] leading-relaxed text-white/80 max-w-xl mb-6 line-clamp-2">
          {current.summary[lang]}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/20">
          <button
            type="button"
            onClick={() => onOpenArticle(current)}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#B72429] hover:bg-white text-white hover:text-black text-xs font-bold rounded-full transition-colors duration-150 group/btn"
          >
            <span>{lang === 'mn' ? 'Дэлгэрэнгүй унших' : 'Read full article'}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5" />
          </button>

          {/* Hairline Pagination Indicators */}
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label={lang === 'mn' ? 'Онцлох мэдээний хуудас' : 'Featured news slides'}
          >
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`${lang === 'mn' ? 'Слайд' : 'Slide'} ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[3px] transition-all duration-200 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#B72429]'
                    : 'w-3.5 bg-white/35 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
