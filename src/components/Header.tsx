import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, User, X } from 'lucide-react';
import type { CategoryKey, Language, YouthHubTab } from '../types/portal';
import { NyvEmblem } from './NyvEmblem';

interface NavDropdownItem {
  label: { mn: string; en: string };
  category: CategoryKey;
  youthHubTab?: YouthHubTab;
}

interface NavPillar {
  id: 'youthhub' | 'decision' | 'policy';
  label: string;
  category: CategoryKey;
  items: NavDropdownItem[];
}

interface HeaderProps {
  lang: Language;
  activeCategory: CategoryKey;
  onSelectCategory: (category: CategoryKey) => void;
  onSelectYouthHubTab: (tab: YouthHubTab) => void;
  onToggleLanguage: (lang: Language) => void;
  onOpenAccount: () => void;
  userName: string | null;
}

const THREE_PILLARS: NavPillar[] = [
  {
    id: 'youthhub',
    label: 'YouthHub Mongolia',
    category: 'youthhub',
    items: [
      {
        label: { mn: 'OPPORTUNITIES · Боломжууд', en: 'OPPORTUNITIES · Scholarships & MUN' },
        category: 'youthhub',
        youthHubTab: 'opportunities',
      },
      {
        label: { mn: 'LEARN · Суралцах, ур чадвар', en: 'LEARN · Research, Debate & Skills' },
        category: 'youthhub',
        youthHubTab: 'learn',
      },
      {
        label: { mn: 'ACT · Төсөл, сайн дурын ажил', en: 'ACT · Volunteer, Start Project & Team' },
        category: 'youthhub',
        youthHubTab: 'act',
      },
      {
        label: { mn: 'IMPACT · Нөлөөлөл ба асуудал', en: 'IMPACT · Projects & Community Issues' },
        category: 'youthhub',
        youthHubTab: 'impact',
      },
    ],
  },
  {
    id: 'decision',
    label: 'National Youth Decision Platform',
    category: 'decision',
    items: [
      {
        label: { mn: 'Шууд асуулт · Youth Data Pulse', en: 'Live Youth Questions & Data' },
        category: 'decision',
      },
      {
        label: { mn: 'Олон нийтийн санал асуулга', en: 'National Youth Surveys' },
        category: 'surveys',
      },
      {
        label: { mn: 'Дата ба Статистик (Dashboard)', en: 'Youth Analytics Dashboard' },
        category: 'statistics',
      },
      {
        label: { mn: 'Mongolia Youth Report 2027', en: 'Mongolia Youth Report 2027' },
        category: 'reports',
      },
    ],
  },
  {
    id: 'policy',
    label: 'National Youth Policy Tracker',
    category: 'policy',
    items: [
      {
        label: { mn: 'Бүх хууль, бодлогын явц', en: 'All Tracked Youth Bills' },
        category: 'policy',
      },
      {
        label: { mn: 'Энэ хууль танд ямар хамаатай вэ?', en: 'Plain-Language Youth Impact' },
        category: 'policy',
      },
    ],
  },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  activeCategory,
  onSelectCategory,
  onSelectYouthHubTab,
  onToggleLanguage,
  onOpenAccount,
  userName,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isPillarActive = (pillar: NavPillar) => {
    if (pillar.id === 'youthhub') return activeCategory === 'youthhub';
    if (pillar.id === 'decision') {
      return (
        activeCategory === 'decision' ||
        activeCategory === 'surveys' ||
        activeCategory === 'statistics' ||
        activeCategory === 'reports'
      );
    }
    return activeCategory === 'policy';
  };

  const handlePillarClick = (pillar: NavPillar) => {
    onSelectCategory(pillar.category);
    setOpenDropdown(null);
  };

  const handleSubItemClick = (item: NavDropdownItem) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (item.youthHubTab) {
      onSelectYouthHubTab(item.youthHubTab);
    }
    onSelectCategory(item.category);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xs border-b border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-3 sm:px-4 h-16 lg:h-[70px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Mobile Menu Trigger + Brand Wordmark */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'mn' ? 'Цэс нээх' : 'Toggle menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 text-black hover:bg-[#F6EDDC] rounded-xs transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 group"
            aria-label="National Youth Voice"
          >
            <NyvEmblem className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <span className="text-[11px] sm:text-[13.5px] font-extrabold tracking-[0.015em] sm:tracking-[0.04em] text-black whitespace-nowrap truncate">
              NATIONAL YOUTH VOICE
            </span>
          </a>
        </div>

        {/* Center 3-Section Institutional Navigation (ONLY 3 ITEMS) */}
        <nav
          aria-label={lang === 'mn' ? 'Үндсэн цэс' : 'Primary navigation'}
          className="hidden lg:flex items-center justify-center gap-8 xl:gap-10"
        >
          {THREE_PILLARS.map((pillar) => {
            const active = isPillarActive(pillar);
            const isOpen = openDropdown === pillar.id;

            return (
              <div
                key={pillar.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(pillar.id)}
                onMouseLeave={() =>
                  setOpenDropdown((prev) => (prev === pillar.id ? null : prev))
                }
              >
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handlePillarClick(pillar)}
                    aria-current={active ? 'page' : undefined}
                    className={`py-2 text-[13px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 border-b-[1.5px] ${
                      active
                        ? 'text-[#B72429] border-[#B72429]'
                        : 'text-black/85 border-transparent hover:text-black'
                    }`}
                  >
                    {pillar.label}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === pillar.id ? null : pillar.id))
                    }
                    aria-label={`${pillar.label} submenu`}
                    aria-expanded={isOpen}
                    className="p-0.5 text-[#667085] hover:text-[#B72429] transition-colors"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#B72429]' : ''
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1.5 z-50 min-w-[270px]">
                    <div className="bg-white border border-[#E6EAF0] rounded-xs shadow-sm py-1">
                      {pillar.items.map((sub, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSubItemClick(sub)}
                          className="w-full text-left px-4 py-2.5 text-[12.5px] font-medium text-black hover:bg-[#F6EDDC]/70 hover:text-[#B72429] transition-colors duration-150 whitespace-nowrap"
                        >
                          {sub.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Minimal Language Switcher & User Account */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            className="inline-flex items-center text-[11px] font-bold tracking-wider shrink-0"
            role="group"
            aria-label={lang === 'mn' ? 'Хэл сонгох' : 'Language selector'}
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('mn')}
              className={`px-1.5 sm:px-2 py-1 rounded-xs transition-colors duration-150 whitespace-nowrap ${
                lang === 'mn'
                  ? 'bg-[#B72429] text-white'
                  : 'text-[#667085] hover:text-black'
              }`}
            >
              MN
            </button>
            <span className="text-[#E6EAF0] mx-0.5" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-1.5 sm:px-2 py-1 rounded-xs transition-colors duration-150 whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#B72429] text-white'
                  : 'text-[#667085] hover:text-black'
              }`}
            >
              EN
            </button>
          </div>

          <div className="hidden sm:block w-px h-4 bg-[#E6EAF0]" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label={lang === 'mn' ? 'Хэрэглэгчийн бүртгэл' : 'User account'}
            className="inline-flex items-center justify-center gap-1.5 w-8 h-8 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1.5 rounded-xs text-black hover:bg-[#F6EDDC] transition-colors duration-150 shrink-0"
          >
            <User className="w-4 h-4 text-[#B72429] shrink-0" />
            <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap max-w-[90px] truncate">
              {userName || (lang === 'mn' ? 'Нэвтрэх' : 'Account')}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (ONLY 3 Pillars) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E6EAF0] bg-white px-4 py-4 max-h-[75vh] overflow-y-auto">
          <div className="space-y-4">
            {THREE_PILLARS.map((pillar) => (
              <div key={pillar.id} className="border-b border-[#E6EAF0] pb-3 last:border-b-0">
                <button
                  type="button"
                  onClick={() => {
                    handlePillarClick(pillar);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-sm font-bold text-[#B72429] mb-2"
                >
                  {pillar.label}
                </button>
                <div className="grid grid-cols-1 gap-1">
                  {pillar.items.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSubItemClick(item)}
                      className="text-left px-2.5 py-2 text-xs font-medium text-black hover:bg-[#F6EDDC] hover:text-[#B72429] rounded-xs transition-colors"
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
