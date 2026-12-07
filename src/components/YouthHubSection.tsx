import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  MapPin,
  Plus,
  X,
} from 'lucide-react';
import type { Language, YouthHubItem, YouthHubTab } from '../types/portal';
import { filterYouthHubItems } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

const DEFAULT_GUIDE_IMAGES: Record<YouthHubTab, string> = {
  opportunities: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
  learn: '/src/assets/images/hub_debate_leadership_1796663246588.jpg',
  act: '/src/assets/images/hub_community_action_1796663245924.jpg',
  impact: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
};

interface YouthHubSectionProps {
  lang: Language;
  items: YouthHubItem[];
  activeTab: YouthHubTab;
  onSelectTab: (tab: YouthHubTab) => void;
  onToggleJoin: (itemId: string) => void;
  onAddHubItem: (newItem: YouthHubItem) => void;
  focusedItemId?: string | null;
}

const HUB_TABS: {
  key: YouthHubTab;
  title: string;
  subtitle: { mn: string; en: string };
}[] = [
  {
    key: 'opportunities',
    title: 'OPPORTUNITIES',
    subtitle: {
      mn: 'Тэтгэлэг · Тэмцээн · Грант',
      en: 'Scholarships · MUN · Grants',
    },
  },
  {
    key: 'learn',
    title: 'LEARN',
    subtitle: {
      mn: '1,000+ Сургууль · Ур чадвар',
      en: '1,000+ Unis · Skills · Debate',
    },
  },
  {
    key: 'act',
    title: 'ACT',
    subtitle: {
      mn: 'Сайн дур · Баг · Төсөл',
      en: 'Volunteer · Join · Build',
    },
  },
  {
    key: 'impact',
    title: 'IMPACT',
    subtitle: {
      mn: 'Бодит үр дүн · Орон нутаг',
      en: 'Projects · Audits · Impact',
    },
  },
];

export const YouthHubSection: React.FC<YouthHubSectionProps> = ({
  lang,
  items,
  activeTab,
  onSelectTab,
  onToggleJoin,
  onAddHubItem,
  focusedItemId = null,
}) => {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(focusedItemId);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [formType, setFormType] = useState<'act' | 'impact'>('act');
  const [titleInput, setTitleInput] = useState('');
  const [locationInput, setLocationInput] = useState('Улаанбаатар');
  const [summaryInput, setSummaryInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (focusedItemId) {
      setExpandedItemId(focusedItemId);
    }
  }, [focusedItemId]);

  const filteredItems = filterYouthHubItems(items, activeTab, 'all');

  const handleTabSwitch = (tab: YouthHubTab) => {
    onSelectTab(tab);
    setExpandedItemId(null);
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
      details: { mn: summaryInput.trim(), en: summaryInput.trim() },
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
    setExpandedItemId(created.id);
    setTitleInput('');
    setSummaryInput('');
    setFormError(null);
    setCreateModalOpen(false);
  };

  return (
    <section
      id="section-youthhub"
      aria-labelledby="heading-youthhub"
      className="w-full py-14 sm:py-18 bg-[#F6EDDC]/35 border-y border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        {/* Visual Editorial Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
          <div className="max-w-xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn' ? 'БОЛОМЖИЙН НЭГДСЭН ПОРТАЛ' : 'YOUTH OPPORTUNITY HUB'}
            </div>
            <h2
              id="heading-youthhub"
              className="font-serif text-[26px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-black mb-1.5"
            >
              YouthHub Mongolia
            </h2>
            <p className="text-sm text-[#667085]">
              {lang === 'mn'
                ? 'Карт бүр дээр дарж дэлгэрэнгүй мэдээлэл харна уу.'
                : 'Click any card to expand full details and university links.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://bnx-six.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B72429] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>
                {lang === 'mn'
                  ? '1,000+ Их сургууль (BNX)'
                  : '1,000+ Universities (BNX)'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                setFormType(activeTab === 'impact' ? 'impact' : 'act');
                setCreateModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black text-black hover:text-white border border-[#E6EAF0] hover:border-black text-xs font-bold rounded-xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#B72429]" />
              <span>
                {lang === 'mn'
                  ? 'Төсөл эхлүүлэх'
                  : 'Start Project'}
              </span>
            </button>
          </div>
        </div>

        {/* Vibrant 4-Pillar Tab Bar */}
        <div
          role="tablist"
          aria-label="YouthHub Mongolia pillars"
          className="grid grid-cols-2 lg:grid-cols-4 border border-[#E6EAF0] bg-white rounded-xs overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#E6EAF0] mb-8"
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
                className={`text-left px-4 py-4 sm:px-5 sm:py-4 transition-colors duration-150 relative ${
                  isActive
                    ? 'bg-[#B72429] text-white'
                    : 'bg-white text-black hover:bg-[#F6EDDC]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold tracking-[0.08em]">
                    {tab.title}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#F6EDDC]' : 'text-[#667085]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div
                  className={`text-xs truncate ${
                    isActive ? 'text-white/90' : 'text-[#667085]'
                  }`}
                >
                  {tab.subtitle[lang]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimal Architectural Items Grid — Clicking Any Item Expands Full Detailed View */}
        {filteredItems.length === 0 ? (
          <div className="border border-[#E6EAF0] rounded-xs p-10 text-center bg-white">
            <p className="text-sm font-semibold text-black mb-3">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => {
              const isExpanded = expandedItemId === item.id;

              if (isExpanded) {
                return (
                  <article
                    key={item.id}
                    data-testid={`expanded-hub-card-${item.id}`}
                    className="col-span-1 md:col-span-2 lg:col-span-3 bg-white border border-black border-t-2 border-t-[#B72429] rounded-xs p-6 sm:p-9 shadow-sm transition-all duration-200"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E6EAF0]">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
                        <span className="font-bold tracking-[0.06em] uppercase text-[#B72429]">
                          {item.subCategory[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.deadlineOrMetric[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.organization[lang]}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedItemId(null)}
                        aria-label={`${lang === 'mn' ? 'Хураах:' : 'Collapse:'} ${item.title[lang]}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#667085] hover:text-black transition-colors"
                      >
                        <ChevronUp className="w-4 h-4" />
                        <span>{lang === 'mn' ? 'Хураах' : 'Collapse'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-8 space-y-4">
                        <h3 className="font-serif text-[22px] sm:text-[26px] font-semibold leading-snug text-black">
                          {item.title[lang]}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-black leading-relaxed max-w-2xl">
                          {item.details ? item.details[lang] : item.summary[lang]}
                        </p>

                        {item.eligibility && (
                          <div className="pt-2">
                            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#667085] mb-1">
                              {lang === 'mn' ? 'ХАМРАХ ХҮРЭЭ ба ШАЛГУУР' : 'ELIGIBILITY & WHO CAN APPLY'}
                            </div>
                            <p className="text-sm text-black">{item.eligibility[lang]}</p>
                          </div>
                        )}

                        {item.highlights && item.highlights.length > 0 && (
                          <div className="pt-2">
                            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#667085] mb-2">
                              {lang === 'mn' ? 'ГОЛ ОНЦЛОХ МЭДЭЭЛЭЛ' : 'KEY DETAILS'}
                            </div>
                            <ul className="space-y-2">
                              {item.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-[#667085]"
                                >
                                  <span className="font-mono text-xs font-bold text-[#B72429] mt-0.5 tabular-nums">
                                    0{i + 1}
                                  </span>
                                  <span>{h[lang]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between bg-[#F6EDDC]/60 border border-[#E6EAF0] rounded-xs overflow-hidden">
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6EAF0]">
                          <SafeImage
                            src={item.imageUrl ?? DEFAULT_GUIDE_IMAGES[item.tab]}
                            alt={item.title[lang]}
                            fallbackTitle={item.title[lang]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 space-y-4">
                          <dl className="space-y-2.5 text-xs">
                            <div>
                              <dt className="text-[#667085] mb-0.5">
                                {lang === 'mn' ? 'Зохион байгуулагч' : 'Organization'}
                              </dt>
                              <dd className="font-semibold text-black">
                                {item.organization[lang]}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#667085] mb-0.5">
                                {lang === 'mn' ? 'Байршил' : 'Location'}
                              </dt>
                              <dd className="font-semibold text-black inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#B72429]" />
                                <span>{item.location[lang]}</span>
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#667085] mb-0.5">
                                {lang === 'mn' ? 'Хугацаа / Төлөв' : 'Timeline / Metric'}
                              </dt>
                              <dd className="font-mono font-semibold text-black tabular-nums">
                                {item.deadlineOrMetric[lang]}
                              </dd>
                            </div>
                          </dl>

                          <div className="space-y-2.5 pt-2 border-t border-[#E6EAF0]">
                            {item.externalUrl && (
                              <a
                                href={item.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#B72429] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors"
                              >
                                <span>
                                  {item.externalLabel
                                    ? item.externalLabel[lang]
                                    : 'Open External Link'}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => onToggleJoin(item.id)}
                              className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xs text-xs font-bold transition-colors ${
                                item.joined
                                  ? 'bg-white text-black border border-[#B72429]'
                                  : 'bg-black hover:bg-[#B72429] text-white'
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
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={item.id}
                  data-testid={`hub-card-${item.id}`}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a, button')) return;
                    setExpandedItemId(item.id);
                  }}
                  className="flex flex-col bg-white border border-[#E6EAF0] rounded-xs overflow-hidden hover:border-[#B72429] hover:shadow-sm cursor-pointer transition-all duration-150 group"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6EAF0] relative">
                    <SafeImage
                      src={item.imageUrl ?? DEFAULT_GUIDE_IMAGES[item.tab]}
                      alt={item.title[lang]}
                      fallbackTitle={item.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#667085] mb-2">
                      <span className="font-bold tracking-[0.04em] uppercase text-[#B72429] truncate">
                        {item.subCategory[lang]}
                      </span>
                      <span className="font-mono tabular-nums truncate shrink-0">
                        {item.deadlineOrMetric[lang]}
                      </span>
                    </div>

                    <h3 className="text-[15.5px] font-bold leading-snug text-black group-hover:text-[#B72429] transition-colors mb-1.5 line-clamp-2">
                      {item.title[lang]}
                    </h3>

                    <p className="text-xs text-[#667085] leading-relaxed mb-4 line-clamp-1">
                      {item.summary[lang]}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#E6EAF0] flex items-center justify-between gap-3 text-xs">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedItemId(item.id);
                        }}
                        aria-expanded={false}
                        className="inline-flex items-center gap-1 font-bold text-black group-hover:text-[#B72429] transition-colors"
                      >
                        <span>{lang === 'mn' ? 'Дэлгэрэнгүй' : 'Expand details'}</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>

                      {item.externalUrl ? (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-bold text-[#B72429] hover:underline shrink-0"
                        >
                          <span>bnx-six</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleJoin(item.id);
                          }}
                          className={`inline-flex items-center gap-1 font-semibold shrink-0 transition-colors ${
                            item.joined
                              ? 'text-[#B72429]'
                              : 'text-[#667085] hover:text-black'
                          }`}
                        >
                          {item.joined ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{lang === 'mn' ? 'Бүртгэгдсэн' : 'Saved'}</span>
                            </>
                          ) : (
                            <span>{item.actionLabel[lang]}</span>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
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
          <div className="w-full max-w-lg bg-white border border-[#E6EAF0] rounded-xs overflow-hidden">
            <div className="px-6 py-4 bg-[#F6EDDC]/50 border-b border-[#E6EAF0] flex items-center justify-between">
              <h3 id="hub-create-title" className="text-base font-bold text-black">
                {lang === 'mn'
                  ? 'Шинэ төсөл эхлүүлэх / Асуудал мэдээлэх'
                  : 'Start a Youth Project / Flag Community Issue'}
              </h3>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
                className="w-8 h-8 inline-flex items-center justify-center rounded-xs hover:bg-white text-black"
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
                  className={`py-2 px-3 rounded-xs text-xs font-bold border ${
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
                  className={`py-2 px-3 rounded-xs text-xs font-bold border ${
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
                  className="w-full h-10 px-3 text-sm border border-[#E6EAF0] rounded-xs focus:outline-none focus:border-[#B72429]"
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
                  className="w-full h-10 px-3 text-sm border border-[#E6EAF0] rounded-xs focus:outline-none focus:border-[#B72429]"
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
                  className="w-full p-3 text-sm border border-[#E6EAF0] rounded-xs focus:outline-none focus:border-[#B72429]"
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
                  className="px-5 py-2.5 bg-[#B72429] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors"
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
