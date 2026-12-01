import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MessageSquarePlus,
  Scale,
  ThumbsUp,
  X,
} from 'lucide-react';
import type { Language, PolicyBill, PolicyStageKey } from '../types/portal';
import {
  filterPolicyBillsByStage,
  formatNumber,
  getPolicyStageIndex,
  POLICY_STAGE_ORDER,
} from '../utils/portalLogic';

interface PolicyTrackerSectionProps {
  lang: Language;
  bills: PolicyBill[];
  supportedBillIds: string[];
  onToggleSupportBill: (billId: string) => void;
  selectedBill: PolicyBill | null;
  onSelectBill: (bill: PolicyBill | null) => void;
}

const STAGE_META: Record<
  PolicyStageKey,
  { mn: string; en: string; shortMn: string; shortEn: string }
> = {
  proposed: {
    mn: 'Төсөл өргөн барьсан',
    en: 'Bill proposed',
    shortMn: 'Өргөн барьсан',
    shortEn: 'Proposed',
  },
  discussion: {
    mn: 'Хэлэлцүүлэг',
    en: 'Discussion',
    shortMn: 'Хэлэлцүүлэг',
    shortEn: 'Discussion',
  },
  passed: {
    mn: 'Батлагдсан',
    en: 'Passed',
    shortMn: 'Батлагдсан',
    shortEn: 'Passed',
  },
  implementation: {
    mn: 'Хэрэгжилт',
    en: 'Implementation',
    shortMn: 'Хэрэгжилт',
    shortEn: 'Implementation',
  },
  result: {
    mn: 'Үр дүн',
    en: 'Result',
    shortMn: 'Үр дүн',
    shortEn: 'Result',
  },
};

export const PolicyTrackerSection: React.FC<PolicyTrackerSectionProps> = ({
  lang,
  bills,
  supportedBillIds,
  onToggleSupportBill,
  selectedBill,
  onSelectBill,
}) => {
  const [stageFilter, setStageFilter] = useState<PolicyStageKey | 'all'>('all');
  const [commentInput, setCommentInput] = useState('');
  const [commentsByBill, setCommentsByBill] = useState<
    Record<string, { author: string; text: string; createdAt: string }[]>
  >({});

  const visibleBills = filterPolicyBillsByStage(bills, stageFilter);

  const handleSubmitComment = (e: React.FormEvent, billId: string) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    setCommentsByBill((prev) => ({
      ...prev,
      [billId]: [
        ...(prev[billId] ?? []),
        {
          author: lang === 'mn' ? 'Иргэний санал' : 'Youth Citizen Input',
          text: trimmed,
          createdAt: lang === 'mn' ? 'Дөнгөж сая' : 'Just now',
        },
      ],
    }));
    setCommentInput('');
  };

  return (
    <section
      id="section-policy-tracker"
      aria-labelledby="heading-policy-tracker"
      className="w-full py-16 sm:py-20 bg-white"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn'
                ? 'УИХ БА ЗАСГИЙН ГАЗРЫН ЗАЛУУЧУУДЫН ХУУЛЬ, БОДЛОГЫН ХЯНАЛТ'
                : 'PARLIAMENT & CABINET YOUTH LEGISLATION PIPELINE'}
            </div>
            <h2
              id="heading-policy-tracker"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-black mb-2.5"
            >
              National Youth Policy Tracker
            </h2>
            <p className="text-sm sm:text-[15px] text-[#667085] leading-relaxed">
              {lang === 'mn'
                ? 'УИХ болон Засгийн газрын залуучуудтай холбоотой хуулийн төслүүдийг 5 шатлалаар хянаж, залуучуудад ойлгомжтой хэлээр тайлбарлана.'
                : 'Tracking youth-related legislation from proposal through real-world results with clear, plain-language youth impact summaries.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#F6EDDC]/65 border border-[#E6EAF0] rounded-xs text-xs font-semibold text-[#667085]">
            <Scale className="w-4 h-4 text-[#B72429]" />
            <span className="font-mono tabular-nums text-black font-bold">
              {bills.length}
            </span>
            <span>
              {lang === 'mn' ? 'хууль, тогтоол хяналтад байна' : 'active bills tracked'}
            </span>
          </div>
        </div>

        {/* 5-Stage Minimal Filter Strip */}
        <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-2 mb-8 border-b border-[#E6EAF0]">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`pb-2 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              stageFilter === 'all'
                ? 'text-[#B72429] border-[#B72429]'
                : 'text-[#667085] border-transparent hover:text-black'
            }`}
          >
            {lang === 'mn' ? 'Бүх үе шат' : 'All Stages'}
          </button>

          {POLICY_STAGE_ORDER.map((stage, idx) => {
            const active = stageFilter === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => setStageFilter(stage)}
                className={`pb-2 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                  active
                    ? 'text-[#B72429] border-[#B72429]'
                    : 'text-[#667085] border-transparent hover:text-black'
                }`}
              >
                <span className="font-mono text-[10.5px] opacity-75">0{idx + 1}</span>
                <span>{STAGE_META[stage].en}</span>
              </button>
            );
          })}
        </div>

        {/* Bills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleBills.map((bill) => {
            const stageIndex = getPolicyStageIndex(bill.stage);
            const isSupported = supportedBillIds.includes(bill.id);
            const displaySupporters = bill.supportersCount + (isSupported ? 1 : 0);

            return (
              <article
                key={bill.id}
                className="flex flex-col bg-white border border-[#E6EAF0] rounded-xs p-6 sm:p-7 hover:border-black hover:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.16)] transition-all duration-200"
              >
                {/* Unboxed Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085] mb-3 pb-3 border-b border-[#E6EAF0]/70">
                  <div>
                    <span className="font-mono font-bold text-[#B72429]">{bill.billCode}</span>
                    <span className="mx-1.5">·</span>
                    <span className="font-semibold text-black">{bill.institution[lang]}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums">{bill.updatedAt}</span>
                </div>

                <h3 className="font-serif text-[20px] font-semibold leading-snug text-black mb-5">
                  {bill.title[lang]}
                </h3>

                {/* Architectural 5-Stage Numbered Stepper */}
                <div className="mb-6">
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                    {POLICY_STAGE_ORDER.map((step, idx) => {
                      const completed = idx < stageIndex;
                      const current = idx === stageIndex;
                      return (
                        <div key={step} className="space-y-2">
                          <div className="flex items-center gap-1">
                            <span
                              className={`w-5 h-5 inline-flex items-center justify-center font-mono text-[10px] font-bold rounded-xs shrink-0 ${
                                current
                                  ? 'bg-[#B72429] text-white'
                                  : completed
                                  ? 'bg-black text-white'
                                  : 'bg-[#F6EDDC]/65 text-[#667085]'
                              }`}
                            >
                              {completed ? <Check className="w-3 h-3" /> : idx + 1}
                            </span>
                            <div
                              className={`h-[2px] flex-1 ${
                                current
                                  ? 'bg-[#B72429]'
                                  : completed
                                  ? 'bg-black'
                                  : 'bg-[#E6EAF0]'
                              }`}
                            />
                          </div>
                          <div
                            className={`text-[10.5px] leading-tight truncate ${
                              current
                                ? 'font-bold text-[#B72429]'
                                : completed
                                ? 'font-semibold text-black'
                                : 'text-[#667085]'
                            }`}
                            title={STAGE_META[step].en}
                          >
                            {lang === 'mn' ? STAGE_META[step].shortMn : STAGE_META[step].shortEn}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Plain-Language Youth Impact Note */}
                <div className="bg-[#F6EDDC]/70 border border-[#E6EAF0] border-t-2 border-t-[#B72429] rounded-xs p-4 sm:p-5 mb-5">
                  <div className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#B72429] mb-1.5">
                    {bill.youthImpactTitle[lang]}
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-black leading-relaxed">
                    {bill.youthImpactSummary[lang]}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-auto pt-4 border-t border-[#E6EAF0] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleSupportBill(bill.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs text-xs font-bold border transition-colors ${
                      isSupported
                        ? 'bg-[#B72429] text-white border-[#B72429]'
                        : 'bg-white text-black border-[#E6EAF0] hover:border-black'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span className="font-mono tabular-nums">
                      {formatNumber(displaySupporters, lang)}
                    </span>
                    <span>{lang === 'mn' ? 'Дэмжих' : 'Support'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectBill(bill)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-black hover:text-[#B72429] transition-colors"
                  >
                    <span>
                      {lang === 'mn'
                        ? 'Дэлгэрэнгүй / Тайлбар үзэх'
                        : 'Details & Plain Guide'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B72429]" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Policy Detail Modal */}
      {selectedBill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div className="w-full max-w-2xl bg-white border border-[#E6EAF0] rounded shadow-lg max-h-[88vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-[#F6EDDC] border-b border-[#E6EAF0] flex items-center justify-between gap-4">
              <div className="text-xs text-[#667085]">
                <span className="font-mono font-bold text-[#B72429]">
                  {selectedBill.billCode}
                </span>
                <span className="mx-1.5">·</span>
                <span className="font-semibold text-black">
                  {selectedBill.institution[lang]}
                </span>
                <span className="mx-1.5">·</span>
                <span className="tabular-nums">{selectedBill.updatedAt}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectBill(null)}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
                className="w-8 h-8 inline-flex items-center justify-center rounded hover:bg-white text-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <h3
                id="policy-modal-title"
                className="text-xl font-bold text-black leading-snug"
              >
                {selectedBill.title[lang]}
              </h3>

              {/* Full 5-Step Stage Timeline */}
              <div className="border border-[#E6EAF0] rounded p-4">
                <div className="text-xs font-bold text-black mb-3">
                  {lang === 'mn' ? 'Хууль тогтоох 5 шатлал' : '5-Stage Legislative Pipeline'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {POLICY_STAGE_ORDER.map((step, idx) => {
                    const currentIdx = getPolicyStageIndex(selectedBill.stage);
                    const done = idx < currentIdx;
                    const active = idx === currentIdx;
                    return (
                      <div
                        key={step}
                        className={`p-2.5 rounded border text-xs ${
                          active
                            ? 'bg-[#B72429] text-white border-[#B72429]'
                            : done
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-[#667085] border-[#E6EAF0]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-[10px]">0{idx + 1}</span>
                          {done && <Check className="w-3.5 h-3.5" />}
                          {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <div className="font-bold leading-tight">
                          {STAGE_META[step][lang]}
                        </div>
                        <div className="text-[10px] opacity-80 mt-0.5">
                          {STAGE_META[step].en}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Plain Language Explainer */}
              <div className="bg-[#F6EDDC] border border-[#E6EAF0] rounded p-4">
                <div className="text-xs font-extrabold text-[#B72429] mb-1.5">
                  {selectedBill.youthImpactTitle[lang]}
                </div>
                <p className="text-sm text-black leading-relaxed mb-3">
                  {selectedBill.youthImpactSummary[lang]}
                </p>
                <p className="text-xs text-[#667085] leading-relaxed">
                  {selectedBill.details[lang]}
                </p>
              </div>

              {/* Key Changes */}
              <div>
                <div className="text-xs font-bold text-black mb-2">
                  {lang === 'mn' ? 'Гол өөрчлөлтүүд' : 'Key Provisions'}
                </div>
                <ul className="space-y-2">
                  {selectedBill.keyChanges.map((change, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-black"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#B72429] shrink-0 mt-0.5" />
                      <span>{change[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Citizen Feedback Box */}
              <div className="pt-4 border-t border-[#E6EAF0]">
                <div className="text-xs font-bold text-black mb-2 flex items-center gap-1.5">
                  <MessageSquarePlus className="w-4 h-4 text-[#B72429]" />
                  <span>
                    {lang === 'mn'
                      ? 'Төсөлд өгөх залуучуудын санал'
                      : 'Submit Youth Feedback on This Bill'}
                  </span>
                </div>

                <form
                  onSubmit={(e) => handleSubmitComment(e, selectedBill.id)}
                  className="flex gap-2 mb-3"
                >
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder={
                      lang === 'mn'
                        ? 'Энэ хуулийн талаарх саналаа бичнэ үү...'
                        : 'Share how this policy impacts students or youth...'
                    }
                    className="flex-1 h-10 px-3 text-xs sm:text-sm border border-[#E6EAF0] rounded focus:outline-none focus:border-[#B72429]"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 bg-[#B72429] hover:bg-[#931B1F] text-white text-xs font-bold rounded shrink-0 transition-colors"
                  >
                    {lang === 'mn' ? 'Илгээх' : 'Submit'}
                  </button>
                </form>

                {(commentsByBill[selectedBill.id] ?? []).length > 0 && (
                  <div className="space-y-2">
                    {(commentsByBill[selectedBill.id] ?? []).map((c, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-[#F6EDDC]/60 border border-[#E6EAF0] rounded text-xs"
                      >
                        <div className="flex items-center justify-between text-[#667085] mb-1">
                          <span className="font-bold text-black">{c.author}</span>
                          <span>{c.createdAt}</span>
                        </div>
                        <p className="text-black">{c.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
