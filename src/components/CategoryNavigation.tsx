import React from 'react';
import type { CategoryKey, Language } from '../types/portal';

interface CategoryNavigationProps {
  lang: Language;
  activeCategory: CategoryKey;
  onSelectCategory: (category: CategoryKey) => void;
}

const CATEGORIES: { key: CategoryKey; label: { mn: string; en: string } }[] = [
  { key: 'home', label: { mn: 'НҮҮР', en: 'HOME' } },
  { key: 'youthhub', label: { mn: 'YOUTHHUB MONGOLIA', en: 'YOUTHHUB MONGOLIA' } },
  { key: 'decision', label: { mn: 'DECISION PLATFORM', en: 'DECISION PLATFORM' } },
  { key: 'policy', label: { mn: 'POLICY TRACKER', en: 'POLICY TRACKER' } },
  { key: 'news', label: { mn: 'МЭДЭЭ', en: 'NEWS' } },
  { key: 'surveys', label: { mn: 'САНАЛ АСУУЛГА', en: 'SURVEYS' } },
  { key: 'statistics', label: { mn: 'СТАТИСТИК', en: 'STATISTICS' } },
  { key: 'reports', label: { mn: 'ТАЙЛАН, МАТЕРИАЛ', en: 'REPORTS 2027' } },
];

export const CategoryNavigation: React.FC<CategoryNavigationProps> = ({
  lang,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <nav
      aria-label={lang === 'mn' ? 'Ангиллын цэс' : 'Category navigation'}
      className="w-full bg-white border-b border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => onSelectCategory(cat.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-3.5 text-[11.5px] font-bold tracking-[0.06em] whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#B72429] text-[#B72429]'
                    : 'border-transparent text-[#667085] hover:text-black'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
