import React from 'react';
import type {
  CategoryKey,
  Language,
  PolicyFocusKey,
  YouthHubTab,
} from '../types/portal';
import type { NavPillarKey } from './Header';

interface CategoryNavigationProps {
  lang: Language;
  activeNavPillar: NavPillarKey | null;
  activeCategory: CategoryKey;
  youthHubTab: YouthHubTab;
  policyFocusFilter: PolicyFocusKey | 'all';
  onSelectYouthHubTab: (tab: YouthHubTab) => void;
  onSelectDecisionCategory: (category: CategoryKey) => void;
  onSelectPolicyFocus: (focus: PolicyFocusKey | 'all') => void;
}

const YOUTHHUB_SUB_ITEMS: { key: YouthHubTab; label: { mn: string; en: string } }[] = [
  { key: 'opportunities', label: { mn: 'OPPORTUNITIES', en: 'OPPORTUNITIES' } },
  { key: 'learn', label: { mn: 'LEARN', en: 'LEARN' } },
  { key: 'act', label: { mn: 'ACT', en: 'ACT' } },
  { key: 'impact', label: { mn: 'IMPACT', en: 'IMPACT' } },
  { key: 'university', label: { mn: 'UNIVERSITY', en: 'UNIVERSITY' } },
];

const DECISION_SUB_ITEMS: { key: CategoryKey; label: { mn: string; en: string } }[] = [
  { key: 'decision', label: { mn: 'DECISION COMMITTEE', en: 'DECISION COMMITTEE' } },
  { key: 'surveys', label: { mn: 'Санал асуулга', en: 'Surveys' } },
  { key: 'statistics', label: { mn: 'Залуусын Дата', en: 'Youth Data' } },
  { key: 'reports', label: { mn: 'Тайлан, Судалгаа', en: 'Reports' } },
  { key: 'participation', label: { mn: 'Байгууллагууд', en: 'Organizations' } },
];

const POLICY_SUB_ITEMS: { key: PolicyFocusKey | 'all'; label: { mn: string; en: string } }[] = [
  { key: 'all', label: { mn: 'Бүх хууль', en: 'All Policies' } },
  { key: 'under_18', label: { mn: '-18 насныханд', en: 'Under-18 Focus' } },
  { key: 'youth_18_25', label: { mn: '18–25 нас · Ажил', en: 'Ages 18–25' } },
  { key: 'young_families', label: { mn: 'Залуу гэр бүл', en: 'Young Families' } },
  { key: 'digital_education', label: { mn: 'Боловсрол & Цахим', en: 'Education & Digital' } },
];

export const CategoryNavigation: React.FC<CategoryNavigationProps> = ({
  lang,
  activeNavPillar,
  activeCategory,
  youthHubTab,
  policyFocusFilter,
  onSelectYouthHubTab,
  onSelectDecisionCategory,
  onSelectPolicyFocus,
}) => {
  if (!activeNavPillar) {
    return null;
  }

  return (
    <div
      data-testid="pillar-extended-bar"
      className="w-full bg-[#F3F1EC] border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1220px] mx-auto px-3 sm:px-4 py-2">
        <div className="flex items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar">
          {activeNavPillar === 'youthhub' &&
            YOUTHHUB_SUB_ITEMS.map((item) => {
              const active = youthHubTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectYouthHubTab(item.key)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0B132B] text-white'
                      : 'bg-white text-[#0B132B] border border-[#D8D3C8] hover:border-[#B72429]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}

          {activeNavPillar === 'decision' &&
            DECISION_SUB_ITEMS.map((item) => {
              const active = activeCategory === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectDecisionCategory(item.key)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0B132B] text-white'
                      : 'bg-white text-[#0B132B] border border-[#D8D3C8] hover:border-[#B72429]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}

          {activeNavPillar === 'policy' &&
            POLICY_SUB_ITEMS.map((item) => {
              const active = policyFocusFilter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectPolicyFocus(item.key)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0B132B] text-white'
                      : 'bg-white text-[#0B132B] border border-[#D8D3C8] hover:border-[#B72429]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
};
