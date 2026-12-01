import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Plus, X } from 'lucide-react';
import type { Language, YouthHubItem, YouthHubTab } from '../types/portal';
import { filterYouthHubItems } from '../utils/portalLogic';

interface YouthHubSectionProps {
  lang: Language;
  items: YouthHubItem[];
  activeTab: YouthHubTab;
  onSelectTab: (tab: YouthHubTab) => void;
  onToggleJoin: (itemId: string) => void;
  onAddHubItem: (newItem: YouthHubItem) => void;
}

const HUB_TABS: {
  key: YouthHubTab;
  title: string;
  subtitle: { mn: string; en: string };
  subCategories: string[];
}[] = [
  {
    key: 'opportunities',
    title: 'OPPORTUNITIES',
    subtitle: {
      mn: 'Тэтгэлэг, тэмцээн, MUN, дадлага, хурал, грант',
      en: 'Scholarships, Competitions, MUN, Volunteering, Internships, Conferences, Youth programs, Grants',
    },
    subCategories: [
      'Scholarships',
      'Competitions',
      'MUN',
      'Volunteering',
      'Internships',
      'Conferences',
      'Youth programs',
      'Grants',
    ],
  },
  {
    key: 'learn',
    title: 'LEARN',
    subtitle: {
      mn: 'Судалгаа, манлайлал, мэтгэлцээн, илтгэх урлаг, төсөл, элсэлт',
      en: 'Research, Leadership, Debate, Public speaking, Project management, University application',
    },
    subCategories: [
      'Research',
      'Leadership',
      'Debate',
      'Public speaking',
      'Project management',
      'University application',
    ],
  },
  {
    key: 'act',
    title: 'ACT',
    subtitle: {
      mn: 'Сайн дурын ажил, төсөлд нэгдэх, төсөл эхлүүлэх, багийн гишүүн олох',
      en: 'Volunteer, Join a project, Start a project, Find teammates',
    },
    subCategories: ['Volunteer', 'Join a project', 'Start a project', 'Find teammates'],
  },
  {
    key: 'impact',
    title: 'IMPACT',
    subtitle: {
      mn: 'Залуучуудын төсөл, нөлөөллийн тайлан, орон нутгийн асуудал',
      en: 'Youth projects, Impact reports, Community problems',
    },
    subCategories: ['Youth projects', 'Impact reports', 'Community problems'],
  },
];

export const YouthHubSection: React.FC<YouthHubSectionProps> = ({
  lang,
  items,
  activeTab,
  onSelectTab,
  onToggleJoin,
  onAddHubItem,
}) => {
  const [subFilter, setSubFilter] = useState<string>('all');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [formType, setFormType] = useState<'act' | 'impact'>('act');
  const [titleInput, setTitleInput] = useState('');
  const [locationInput, setLocationInput] = useState('Улаанбаатар');
  const [summaryInput, setSummaryInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const currentTabConfig = HUB_TABS.find((t) => t.key === activeTab) ?? HUB_TABS[0];
  const filteredItems = filterYouthHubItems(items, activeTab, subFilter);

  const handleTabSwitch = (tab: YouthHubTab) => {
    onSelectTab(tab);
    setSubFilter('all');
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim() || !summaryInput.trim()) {
      setFormError(
        lang === 'mn'
          ? 'Гарчиг болон тайлбарыг бүрэн оруулна уу.'
          : 'Please provide both a title and a brief description.'
      );
      return;
    }

    const created: YouthHubItem = {
      id: `hub-custom-${Date.now()}`,
      tab: formType,
      subCategory:
        formType === 'act'
          ? { mn: 'Төсөл эхлүүлэх', en: 'Start a project' }
          : { mn: 'Орон нутгийн асуудал', en: 'Community problems' },
      title: { mn: titleInput.trim(), en: titleInput.trim() },
      organization: {
        mn: 'Иргэний санаачилга',
        en: 'Youth Community Submission',
      },
      summary: { mn: summaryInput.trim(), en: summaryInput.trim() },
      deadlineOrMetric: { mn: 'Шинээр нэмэгдсэн', en: 'Newly submitted' },
      location: { mn: locationInput, en: locationInput },
      actionLabel:
        formType === 'act'
          ? { mn: 'Төсөлд нэгдэх', en: 'Join project' }
          : { mn: 'Дэмжих', en: 'Support issue' },
      joined: false,
    };

    onAddHubItem(created);
    onSelectTab(formType);
    setSubFilter('all');
    setTitleInput('');
    setSummaryInput('');
    setFormError(null);
    setCreateModalOpen(false);
  };

  return (
    <section
      id="section-youthhub"
      aria-labelledby="heading-youthhub"
      className="w-full py-16 sm:py-20 bg-[#F6EDDC]/40 border-y border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn'
                ? 'ЗАЛУУЧУУДЫН БОЛОМЖИЙН НЭГДСЭН СИСТЕМ'
                : 'UNIFIED YOUTH OPPORTUNITY PORTAL'}
            </div>
            <h2
              id="heading-youthhub"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-black mb-2.5"
            >
              YouthHub Mongolia
            </h2>
            <p className="text-sm sm:text-[15px] text-[#667085] leading-relaxed">
              {lang === 'mn'
                ? 'Тэтгэлэг, тэмцээн, сургалтын нөөц, багийн хамтрагч болон бодит нөлөөллийн төслүүдийг нэг дор нэгтгэсэн үндэсний платформ.'
                : 'One national hub connecting youth opportunities, skill-building guides, collaborative projects, and measurable community impact.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setFormType(activeTab === 'impact' ? 'impact' : 'act');
              setCreateModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-black hover:bg-[#B72429] text-white text-xs font-bold rounded-xs transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>
              {lang === 'mn'
                ? 'Төсөл эхлүүлэх / Асуудал мэдээлэх'
                : 'Start a Project / Report Issue'}
            </span>
          </button>
        </div>

        {/* 4 Core YouthHub Pillars — High-Contrast Architectural Matrix */}
        <div
          role="tablist"
          aria-label="YouthHub Mongolia pillars"
          className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E6EAF0] rounded-xs divide-y lg:divide-y-0 lg:divide-x divide-[#E6EAF0] mb-6 overflow-hidden shadow-[0_6px_20px_-14px_rgba(0,0,0,0.08)]"
        >
          {HUB_TABS.map((tab, idx) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabSwitch(tab.key)}
                className={`text-left px-4 py-4 sm:px-5 sm:py-5 transition-colors duration-150 relative ${
                  isActive
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-[#F6EDDC]/45'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-[#B72429]"
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`text-xs font-extrabold tracking-[0.08em] ${
                      isActive ? 'text-[#F6EDDC]' : 'text-[#B72429]'
                    }`}
                  >
                    {tab.title}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-white/60' : 'text-[#667085]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div
                  className={`text-xs leading-snug line-clamp-2 ${
                    isActive ? 'text-white/80' : 'text-[#667085]'
                  }`}
                >
                  {tab.subtitle[lang]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Subcategory Minimal Filter Strip */}
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 mb-7 border-b border-[#E6EAF0]">
          <button
            type="button"
            onClick={() => setSubFilter('all')}
            className={`pb-2 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              subFilter === 'all'
                ? 'text-[#B72429] border-[#B72429]'
                : 'text-[#667085] border-transparent hover:text-black'
            }`}
          >
            {lang === 'mn' ? 'Бүгд' : 'All'}
          </button>
          {currentTabConfig.subCategories.map((sub) => {
            const active = subFilter === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSubFilter(sub)}
                className={`pb-2 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  active
                    ? 'text-[#B72429] border-[#B72429]'
                    : 'text-[#667085] border-transparent hover:text-black'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#E6EAF0] rounded-xs p-10 text-center">
            <p className="text-sm font-bold text-black mb-3">
              {lang === 'mn'
                ? 'Энэ ангилалд бүртгэл хараахан байхгүй байна.'
                : 'No entries in this filter yet.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setFormType(activeTab === 'impact' ? 'impact' : 'act');
                setCreateModalOpen(true);
              }}
              className="px-4 py-2 bg-[#B72429] text-white text-xs font-bold rounded-xs"
            >
              {lang === 'mn' ? 'Шинээр нэмэх' : 'Add entry'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col bg-white border border-[#E6EAF0] rounded-xs p-5 hover:border-black hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.18)] transition-all duration-200 group"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-3 pb-2.5 border-b border-[#E6EAF0]/70">
                  <span className="font-bold tracking-[0.04em] uppercase text-[#B72429] truncate">
                    {item.subCategory[lang]}
                  </span>
                  <span className="font-mono text-[#667085] truncate shrink-0">
                    {item.deadlineOrMetric[lang]}
                  </span>
                </div>

                <h3 className="text-[15.5px] font-bold leading-snug text-black group-hover:text-[#B72429] transition-colors mb-2 line-clamp-2">
                  {item.title[lang]}
                </h3>

                <p className="text-xs text-[#667085] leading-relaxed mb-5 line-clamp-3">
                  {item.summary[lang]}
                </p>

                <div className="mt-auto pt-3.5 border-t border-[#E6EAF0] space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#667085]">
                    <span className="font-medium truncate">{item.organization[lang]}</span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <MapPin className="w-3 h-3 text-[#B72429]" />
                      <span>{item.location[lang]}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleJoin(item.id)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xs text-xs font-bold transition-colors duration-150 ${
                      item.joined
                        ? 'bg-[#F6EDDC] text-black border border-[#B72429]'
                        : 'bg-white text-black border border-[#E6EAF0] hover:bg-black hover:text-white hover:border-black'
                    }`}
                  >
                    {item.joined ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B72429]" />
                        <span>
                          {lang === 'mn' ? 'Бүртгэгдсэн' : 'Saved / Joined'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>{item.actionLabel[lang]}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Start a Project / Report Community Problem Modal */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hub-create-title"
        >
          <div className="w-full max-w-lg bg-white border border-[#E6EAF0] rounded shadow-lg overflow-hidden">
            <div className="px-6 py-4 bg-[#F6EDDC] border-b border-[#E6EAF0] flex items-center justify-between">
              <h3 id="hub-create-title" className="text-base font-bold text-black">
                {lang === 'mn'
                  ? 'Шинэ төсөл эхлүүлэх / Асуудал мэдээлэх'
                  : 'Start a Youth Project / Flag Community Issue'}
              </h3>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
                className="w-8 h-8 inline-flex items-center justify-center rounded hover:bg-white text-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
              {formError && (
                <div role="alert" className="text-xs font-bold text-[#B72429]">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormType('act')}
                  className={`py-2 px-3 rounded text-xs font-bold border ${
                    formType === 'act'
                      ? 'bg-[#B72429] text-white border-[#B72429]'
                      : 'bg-white text-black border-[#E6EAF0]'
                  }`}
                >
                  ACT · {lang === 'mn' ? 'Төсөл эхлүүлэх' : 'Start a project'}
                </button>
                <button
                  type="button"
                  onClick={() => setFormType('impact')}
                  className={`py-2 px-3 rounded text-xs font-bold border ${
                    formType === 'impact'
                      ? 'bg-[#B72429] text-white border-[#B72429]'
                      : 'bg-white text-black border-[#E6EAF0]'
                  }`}
                >
                  IMPACT · {lang === 'mn' ? 'Асуудал мэдээлэх' : 'Community problem'}
                </button>
              </div>

              <div>
                <label htmlFor="hub-title" className="block text-xs font-bold text-black mb-1">
                  {lang === 'mn' ? 'Гарчиг' : 'Title'}
                </label>
                <input
                  id="hub-title"
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  placeholder={
                    formType === 'act'
                      ? lang === 'mn'
                        ? 'Ж.нь: Сумын номын сангийн сайн дурын баг'
                        : 'e.g. Rural school debate mentorship team'
                      : lang === 'mn'
                      ? 'Ж.нь: Сургуулийн орчны явган хүний гарц'
                      : 'e.g. School crosswalk lighting issue'
                  }
                  className="w-full h-10 px-3 text-sm border border-[#E6EAF0] rounded focus:outline-none focus:border-[#B72429]"
                />
              </div>

              <div>
                <label htmlFor="hub-location" className="block text-xs font-bold text-black mb-1">
                  {lang === 'mn' ? 'Байршил (Аймаг / Хот)' : 'Location'}
                </label>
                <input
                  id="hub-location"
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="w-full h-10 px-3 text-sm border border-[#E6EAF0] rounded focus:outline-none focus:border-[#B72429]"
                />
              </div>

              <div>
                <label htmlFor="hub-summary" className="block text-xs font-bold text-black mb-1">
                  {lang === 'mn' ? 'Тайлбар ба хэрэгцээ' : 'Description & Need'}
                </label>
                <textarea
                  id="hub-summary"
                  rows={3}
                  value={summaryInput}
                  onChange={(e) => setSummaryInput(e.target.value)}
                  className="w-full p-3 text-sm border border-[#E6EAF0] rounded focus:outline-none focus:border-[#B72429]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#667085]"
                >
                  {lang === 'mn' ? 'Болих' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#B72429] hover:bg-[#931B1F] text-white text-xs font-bold rounded"
                >
                  {lang === 'mn' ? 'Нийтлэх' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
