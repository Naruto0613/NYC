import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  LogIn,
  MessageSquarePlus,
  Plus,
  RotateCcw,
  Scale,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  Language,
  PolicyBill,
  PolicyFocusKey,
  PolicyStageKey,
  VotingEligibilityResult,
} from '../types/portal';
import {
  filterPolicyBillsByFocus,
  filterPolicyBillsByStage,
  formatNumber,
  getPolicyStageIndex,
  POLICY_STAGE_ORDER,
  sanitizeSafeUrl,
  UNDER_18_PUBLIC_ALIAS,
} from '../utils/portalLogic';
import {
  createPolicyComment,
  fetchPolicyComments,
  type MemberAgeGroup,
  type PolicyCommentRecord,
} from '../services/userService';
import { InlineWarningBanner } from './AlertSystem';
import { SafeImage } from './SafeImage';

interface PolicyTrackerSectionProps {
  lang: Language;
  bills: PolicyBill[];
  supportedBillIds: string[];
  concernedBillIds: string[];
  onToggleSupportBill: (billId: string) => void;
  onToggleConcernBill: (billId: string) => void;
  selectedBill: PolicyBill | null;
  onSelectBill: (bill: PolicyBill | null) => void;
  focusFilter: PolicyFocusKey | 'all';
  onFocusFilterChange: (focus: PolicyFocusKey | 'all') => void;
  currentUserUid?: string | null;
  currentUserName?: string | null;
  currentUserAgeGroup?: MemberAgeGroup;
  votingEligibility: VotingEligibilityResult;
  onRequireAuth?: () => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (billId: string) => void;
}

const FOCUS_META: {
  key: PolicyFocusKey | 'all';
  mn: string;
  en: string;
}[] = [
  { key: 'all', mn: 'Бүх хууль', en: 'All Laws' },
  { key: 'under_18', mn: '-18 насныханд', en: 'Under-18 Focus' },
  { key: 'youth_18_25', mn: '18–25 нас · Ажил', en: 'Ages 18–25 · Jobs' },
  { key: 'young_families', mn: 'Залуу гэр бүл', en: 'Young Families' },
  { key: 'digital_education', mn: 'Боловсрол & Цахим', en: 'Education & Digital' },
];

const STAGE_META: Record<PolicyStageKey, { mn: string; en: string }> = {
  proposed: { mn: 'Санал', en: 'Proposed' },
  discussion: { mn: 'Хэлэлцүүлэг', en: 'Discussed' },
  passed: { mn: 'Батлагдсан', en: 'Passed' },
  implementation: { mn: 'Хэрэгжилт', en: 'Implemented' },
  result: { mn: 'Үр дүн', en: 'Evaluated' },
};

export const PolicyTrackerSection: React.FC<PolicyTrackerSectionProps> = ({
  lang,
  bills,
  supportedBillIds,
  concernedBillIds,
  onToggleSupportBill,
  onToggleConcernBill,
  selectedBill,
  onSelectBill,
  focusFilter,
  onFocusFilterChange,
  currentUserUid = null,
  currentUserName = null,
  currentUserAgeGroup = '18_25',
  votingEligibility,
  onRequireAuth,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [stageFilter, setStageFilter] = useState<PolicyStageKey | 'all'>('all');
  const [commentInput, setCommentInput] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);
  const [commentsByBill, setCommentsByBill] = useState<
    Record<string, PolicyCommentRecord[]>
  >({});
  const [loadingComments, setLoadingComments] = useState(false);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!selectedBill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectBill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBill, onSelectBill]);

  const visibleBills = filterPolicyBillsByStage(
    filterPolicyBillsByFocus(bills, focusFilter),
    stageFilter
  );

  const lawChartData = useMemo(
    () =>
      visibleBills.slice(0, 6).map((b) => {
        const limit = isMobile ? 14 : 22;
        return {
          name:
            b.title[lang].length > limit
              ? `${b.title[lang].slice(0, limit - 2)}…`
              : b.title[lang],
          supporters: b.supportersCount,
          concerns: b.concernCount,
        };
      }),
    [visibleBills, lang, isMobile]
  );

  useEffect(() => {
    if (!selectedBill) return;
    let active = true;
    setLoadingComments(true);
    fetchPolicyComments(selectedBill.id)
      .then((records) => {
        if (active) {
          setCommentsByBill((prev) => ({ ...prev, [selectedBill.id]: records }));
        }
      })
      .finally(() => {
        if (active) setLoadingComments(false);
      });
    return () => {
      active = false;
    };
  }, [selectedBill]);

  const handleSubmitComment = async (e: React.FormEvent, billId: string) => {
    e.preventDefault();
    if (!currentUserUid || !votingEligibility.allowed) {
      setCommentError(
        votingEligibility.message?.[lang] ??
          (lang === 'mn'
            ? 'Зөвхөн бүртгэлтэй гишүүн сэтгэгдэл үлдээнэ.'
            : 'Registered members only.')
      );
      onRequireAuth?.();
      return;
    }
    const trimmed = commentInput.trim();
    if (!trimmed) return;

    setCommentError(null);
    setSubmittingComment(true);
    try {
      const publicAuthorName =
        currentUserAgeGroup === 'under_18'
          ? UNDER_18_PUBLIC_ALIAS
          : currentUserName || 'NYV Гишүүн';
      const created = await createPolicyComment({
        billId,
        authorUid: currentUserUid,
        authorName: publicAuthorName,
        ageGroup: currentUserAgeGroup,
        text: trimmed,
      });
      setCommentsByBill((prev) => ({
        ...prev,
        [billId]: [created, ...(prev[billId] ?? [])],
      }));
      setCommentInput('');
    } catch (err) {
      setCommentError(
        err instanceof Error
          ? err.message
          : lang === 'mn'
          ? 'Санал хадгалах үед алдаа гарлаа. Та бүртгэлээ шалгаад дахин оролдоно уу.'
          : 'Failed to submit feedback. Please check your account and try again.'
      );
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <section
      id="section-policy-tracker"
      aria-labelledby="heading-policy-tracker"
      className="w-full py-12 sm:py-16 nyv-canvas border-b border-[#D8D3C8]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        {/* Top Banner + Support vs Risk Visual Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          <div className="lg:col-span-7 bg-white border border-[#E2DFD7] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
            <div className="sm:col-span-5 min-h-[190px] overflow-hidden border-b sm:border-b-0 sm:border-r border-[#E2DFD7]">
              <SafeImage
                src="/src/assets/images/policy_parliament_youth_1796663246533.jpg"
                alt={
                  lang === 'mn'
                    ? 'Төрийн ордон ба залуучуудын иргэний оролцоо'
                    : 'Mongolian Parliament Square and youth citizens'
                }
                fallbackTitle="POLICY TRACKER"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
                  {lang === 'mn'
                    ? 'МОНГОЛ УЛСЫН ХУУЛЬ · -18 НАСНЫ ХЯНАЛТ'
                    : 'MONGOLIAN STATUTES · PROS & CONS'}
                </div>
                <h2
                  id="heading-policy-tracker"
                  className="font-serif text-[25px] sm:text-[30px] font-semibold leading-[1.15] tracking-tight text-[#0B132B] mb-2"
                >
                  POLICY TRACKER
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {lang === 'mn'
                    ? 'Энэ хууль танд ямар хамаатай вэ? Монгол Улсын хуулиудын 5 үе шат, залуус ба -18 насныханд үзүүлэх давуу, сул тал.'
                    : 'Why does this matter to you? 5-stage legislative pipeline with plain-language pros, changes, and under-18 impact.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl text-xs font-semibold text-[#475569] whitespace-nowrap">
                  <Scale className="w-4 h-4 text-[#B72429]" />
                  <span className="font-mono tabular-nums text-[#0B132B] font-bold">
                    {bills.length}
                  </span>
                  <span>{lang === 'mn' ? 'хууль' : 'laws'}</span>
                </div>

                {isAdmin && onAdminAdd && (
                  <button
                    type="button"
                    onClick={onAdminAdd}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{lang === 'mn' ? 'Хууль нэмэх' : 'Add Law'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Support vs Risk Comparison Chart */}
          <div className="lg:col-span-5 bg-[#0B132B] text-white border border-[#1E293B] rounded-2xl p-5 flex flex-col justify-between shadow-md">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#D4943A]">
                {lang === 'mn'
                  ? 'ХУУЛИЙН ДАВУУ VS СУЛ САНАЛ'
                  : 'LAW PROS VS RISK RATIO'}
              </span>
              <span className="font-mono text-[11px] text-white/65">
                {lang === 'mn' ? 'Оролцогчдын дүн' : 'Votes'}
              </span>
            </div>

            <div className="h-[190px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={lawChartData}
                  layout="vertical"
                  margin={{ top: 2, right: 12, left: 4, bottom: 2 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fill: '#94A3B8', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={isMobile ? 96 : 126}
                    tick={{ fill: '#F8FAFC', fontSize: isMobile ? 9.5 : 10.5, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B132B',
                      borderColor: '#334155',
                      color: '#FFFFFF',
                      fontSize: '11px',
                      borderRadius: '10px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10.5px' }} />
                  <Bar
                    dataKey="supporters"
                    name={lang === 'mn' ? 'Давуу талтай' : 'Support'}
                    stackId="a"
                    fill="#10B981"
                    radius={[0, 0, 0, 0]}
                    maxBarSize={16}
                  />
                  <Bar
                    dataKey="concerns"
                    name={lang === 'mn' ? 'Сул тал их' : 'Flag Risk'}
                    stackId="a"
                    fill="#B72429"
                    radius={[0, 4, 4, 0]}
                    maxBarSize={16}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Age & Topic Focus + 5-Stage Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-2 mb-8 border-b border-[#CFC9BC]">
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
            {FOCUS_META.map((item, idx) => {
              const active = focusFilter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onFocusFilterChange(item.key)}
                  className={`pb-2 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? 'text-[#B72429] border-[#B72429] font-bold'
                      : 'text-[#475569] border-transparent hover:text-[#0B132B]'
                  }`}
                >
                  <span className="font-mono text-[10.5px] opacity-75">0{idx + 1}</span>
                  <span>{item[lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0 pb-1">
            <label
              htmlFor="policy-stage-select"
              className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#475569]"
            >
              {lang === 'mn' ? 'Үе шат:' : 'Stage:'}
            </label>
            <select
              id="policy-stage-select"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value as PolicyStageKey | 'all')}
              className="h-8 px-2.5 text-xs font-bold text-[#0B132B] bg-white border border-[#CFC9BC] rounded-lg focus:outline-none focus:border-[#B72429]"
            >
              <option value="all">{lang === 'mn' ? 'Бүх үе шат' : 'All Stages'}</option>
              {POLICY_STAGE_ORDER.map((stage) => (
                <option key={stage} value={stage}>
                  {STAGE_META[stage][lang]}
                </option>
              ))}
            </select>
            {(focusFilter !== 'all' || stageFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  onFocusFilterChange('all');
                  setStageFilter('all');
                }}
                className="inline-flex items-center gap-1 h-8 px-2.5 text-xs font-bold text-[#B72429] bg-white border border-[#FECACA] rounded-lg hover:bg-[#FEF2F2]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'mn' ? 'Цэвэрлэх' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Bills Grid: Member Warning + 5-Stage Pipeline + Pros vs Cons + Under-18 Impact */}
        {!votingEligibility.allowed && (
          <div className="mb-6">
            <InlineWarningBanner
              testId="policy-auth-warning"
              severity="warning"
              title={
                lang === 'mn'
                  ? 'Анхаар: Зөвхөн бүртгэлтэй гишүүн хуульд санал өгнө'
                  : 'Notice: Verified Member Account Required to Vote on Policy'
              }
              message={
                votingEligibility.message?.[lang] ??
                (lang === 'mn'
                  ? 'Зөвхөн бүртгэлтэй гишүүн хуульд санал өгнө.'
                  : 'Registered members only.')
              }
              actionLabel={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Бүртгүүлэх / Нэвтрэх'
                    : 'Sign In / Register'
                  : lang === 'mn'
                  ? 'Баталгаажуулах'
                  : 'Complete Verification'
              }
              onAction={onRequireAuth}
            />
          </div>
        )}

        {visibleBills.length === 0 ? (
          <div className="bg-white border border-[#E2DFD7] rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-[#0B132B]">
              {lang === 'mn'
                ? 'Сонгосон шүүлтүүрт тохирох хууль олдсонгүй.'
                : 'No laws match your current stage or focus filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onFocusFilterChange('all');
                setStageFilter('all');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B132B] text-white text-xs font-bold rounded-xl hover:bg-[#B72429] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'mn' ? 'Бүх хуулийг харах' : 'Show all laws'}</span>
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleBills.map((bill) => {
            const isSupported = supportedBillIds.includes(bill.id);
            const isConcerned = concernedBillIds.includes(bill.id);
            const displaySupporters = bill.supportersCount;
            const displayConcerns = bill.concernCount;

            return (
              <article
                key={bill.id}
                data-testid={`policy-bill-${bill.id}`}
                className="flex flex-col bg-white border border-[#E2DFD7] rounded-2xl p-4 sm:p-7 shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#0B132B] transition-colors duration-150"
              >
                {/* Unboxed Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] mb-3 pb-3 border-b border-[#E2DFD7]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono font-bold text-[#B72429]">{bill.billCode}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0B132B]">{bill.institution[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        bill.under18Relevance === 'high' ? 'text-[#B72429]' : 'text-[#475569]'
                      }`}
                    >
                      {bill.targetAgeGroup[lang]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tabular-nums">{bill.updatedAt}</span>
                    {isAdmin && onAdminEdit && (
                      <button
                        type="button"
                        onClick={() => onAdminEdit(bill.id)}
                        aria-label="Edit law"
                        className="p-1 text-[#0B132B] hover:text-[#B72429]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* 5-Stage Legislative Pipeline Indicator */}
                <div className="mb-4">
                  <div className="grid grid-cols-5 gap-1">
                    {POLICY_STAGE_ORDER.map((stageKey, stageIdx) => {
                      const currentIdx = getPolicyStageIndex(bill.stage);
                      const reached = stageIdx <= currentIdx;
                      const isCurrent = stageIdx === currentIdx;
                      return (
                        <div key={stageKey} className="space-y-1 min-w-0">
                          <div
                            className={`h-1.5 rounded-full transition-colors ${
                              isCurrent
                                ? 'bg-[#EA580C]'
                                : reached
                                ? 'bg-[#0B132B]'
                                : 'bg-[#E2DFD7]'
                            }`}
                          />
                          <div
                            className={`text-[9px] sm:text-[10px] font-semibold truncate ${
                              isCurrent
                                ? 'text-[#EA580C] font-bold'
                                : reached
                                ? 'text-[#0B132B]'
                                : 'text-[#94A3B8]'
                            }`}
                          >
                            {STAGE_META[stageKey][lang]}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <h3 className="font-serif text-[20px] font-semibold leading-snug text-[#0B132B] mb-2">
                  {bill.title[lang]}
                </h3>

                <div className="mb-5">
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#EA580C] mb-0.5">
                    {lang === 'mn'
                      ? 'Энэ хууль танд ямар хамаатай вэ?'
                      : 'Why does this matter to you?'}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed line-clamp-2">
                    {bill.youthImpactSummary[lang]}
                  </p>
                </div>

                {/* Pros & Cons 2-Column Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                  {/* Pros */}
                  <div className="bg-[#ECFDF5]/65 border border-[#A7F3D0] rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#065F46] mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                      <span>{lang === 'mn' ? 'Давуу тал (Pros)' : 'Pros'}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {bill.pros.slice(0, 2).map((pro, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#0B132B] leading-relaxed"
                        >
                          <span className="font-mono font-bold text-[#059669] shrink-0">+</span>
                          <span>{pro[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cons */}
                  <div className="bg-[#FEF2F2]/65 border border-[#FECACA] rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#B72429] mb-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                      <span>{lang === 'mn' ? 'Сул тал (Cons)' : 'Cons'}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {bill.cons.slice(0, 2).map((con, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#0B132B] leading-relaxed"
                        >
                          <span className="font-mono font-bold text-[#B72429] shrink-0">−</span>
                          <span>{con[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Under-18 Specific Note */}
                <div className="bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl p-3.5 mb-5">
                  <div className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#B72429] mb-1">
                    {lang === 'mn'
                      ? '-18 насныханд нөлөөлөх байдал'
                      : 'Under-18 Impact'}
                  </div>
                  <p className="text-xs text-[#0B132B] leading-relaxed">
                    {bill.under18Impact[lang]}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-auto pt-4 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSupportBill(bill.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap ${
                        isSupported
                          ? 'bg-[#0B132B] text-white border-[#0B132B]'
                          : 'bg-white text-[#0B132B] border-[#E2DFD7] hover:border-[#0B132B]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span className="font-mono tabular-nums">
                        {formatNumber(displaySupporters, lang)}
                      </span>
                      <span>{lang === 'mn' ? 'Давуу талтай' : 'Support'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleConcernBill(bill.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap ${
                        isConcerned
                          ? 'bg-[#B72429] text-white border-[#B72429]'
                          : 'bg-white text-[#475569] border-[#E2DFD7] hover:border-[#B72429] hover:text-[#B72429]'
                      }`}
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                      <span className="font-mono tabular-nums">
                        {formatNumber(displayConcerns, lang)}
                      </span>
                      <span>{lang === 'mn' ? 'Сул тал их' : 'Flag Risk'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectBill(bill)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] hover:text-[#B72429] transition-colors whitespace-nowrap"
                  >
                    <span>
                      {lang === 'mn' ? 'Дэлгэрэнгүй' : 'Full Analysis'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B72429]" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        )}
      </div>

      {/* Policy Detail Modal: Complete Pros, Cons, Under-18 Analysis & Real Firestore Comments */}
      {selectedBill && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectBill(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/75 backdrop-blur-[2px] p-2.5 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div className="w-full max-w-3xl bg-white border border-[#E2DFD7] rounded-2xl shadow-xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-4 sm:px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between gap-4">
              <div className="text-xs text-white/80 min-w-0">
                <span className="font-mono font-bold text-[#D4943A]">
                  {selectedBill.billCode}
                </span>
                <span className="mx-1.5">·</span>
                <span className="font-semibold text-white">
                  {selectedBill.institution[lang]}
                </span>
                <span className="mx-1.5">·</span>
                <span className="font-semibold text-[#FCA5A5]">
                  {selectedBill.targetAgeGroup[lang]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectBill(null)}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 bg-[#FAF9F6]">
              <div>
                <h3
                  id="policy-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#0B132B] leading-snug mb-2"
                >
                  {selectedBill.title[lang]}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-3">
                  {selectedBill.details[lang]}
                </p>
                {sanitizeSafeUrl(selectedBill.sourceUrl) && (
                  <div className="mb-3">
                    <a
                      href={sanitizeSafeUrl(selectedBill.sourceUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#E2DFD7] hover:border-[#0B132B] text-xs font-bold text-[#0B132B] hover:text-[#B72429] rounded-xl transition-colors"
                    >
                      <span>
                        {lang === 'mn'
                          ? 'Албан ёсны эх сурвалж (legalinfo.mn / parliament.mn)'
                          : 'Official Source (legalinfo.mn / parliament.mn)'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B72429]" />
                    </a>
                  </div>
                )}
                <div className="bg-white border border-[#E2DFD7] rounded-xl p-3">
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-2">
                    {lang === 'mn' ? 'Хууль батлагдах 5 үе шат' : '5-Stage Policy Pipeline'}
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {POLICY_STAGE_ORDER.map((stageKey, stageIdx) => {
                      const currentIdx = getPolicyStageIndex(selectedBill.stage);
                      const reached = stageIdx <= currentIdx;
                      const isCurrent = stageIdx === currentIdx;
                      return (
                        <div key={stageKey} className="space-y-1">
                          <div
                            className={`h-2 rounded-full ${
                              isCurrent
                                ? 'bg-[#EA580C]'
                                : reached
                                ? 'bg-[#0B132B]'
                                : 'bg-[#E2DFD7]'
                            }`}
                          />
                          <div
                            className={`text-[10.5px] font-semibold truncate ${
                              isCurrent
                                ? 'text-[#EA580C] font-bold'
                                : reached
                                ? 'text-[#0B132B]'
                                : 'text-[#94A3B8]'
                            }`}
                          >
                            {STAGE_META[stageKey][lang]}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Under-18 Dedicated Impact Highlight */}
              <div className="bg-white border border-[#E2DFD7] rounded-xl p-4">
                <div className="text-xs font-extrabold text-[#B72429] mb-1.5">
                  {lang === 'mn'
                    ? '-18 насныханд (Өсвөр үе, ЕБС-ийн сурагчдад) үзүүлэх шууд нөлөө'
                    : 'Direct Impact on Under-18 Youth & Secondary Students'}
                </div>
                <p className="text-sm text-[#0B132B] leading-relaxed">
                  {selectedBill.under18Impact[lang]}
                </p>
              </div>

              {/* Full Side-by-Side Pros & Cons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[#A7F3D0] rounded-xl p-4 bg-[#ECFDF5]/60">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#065F46] mb-3 pb-2 border-b border-[#A7F3D0]">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>
                      {lang === 'mn' ? 'Хуулийн давуу талууд (Pros)' : 'Key Pros for Youth'}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {selectedBill.pros.map((pro, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0B132B] leading-relaxed"
                      >
                        <span className="font-mono font-bold text-[#059669] shrink-0">+</span>
                        <span>{pro[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#FECACA] rounded-xl p-4 bg-[#FEF2F2]/60">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#B72429] mb-3 pb-2 border-b border-[#FECACA]">
                    <AlertTriangle className="w-4 h-4 text-[#B72429]" />
                    <span>
                      {lang === 'mn'
                        ? 'Сул тал ба Анхаарах эрсдэл (Cons)'
                        : 'Cons, Gaps & Under-18 Risks'}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {selectedBill.cons.map((con, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0B132B] leading-relaxed"
                      >
                        <span className="font-mono font-bold text-[#B72429] shrink-0">−</span>
                        <span>{con[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Key Provisions */}
              <div>
                <div className="text-xs font-bold text-[#0B132B] mb-2">
                  {lang === 'mn' ? 'Гол зохицуулалтууд' : 'Key Provisions'}
                </div>
                <ul className="space-y-2">
                  {selectedBill.keyChanges.map((change, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-[#475569]"
                    >
                      <span className="font-mono text-xs font-bold text-[#B72429] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{change[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Firestore Citizen Feedback Box */}
              <div className="pt-4 border-t border-[#E2DFD7]">
                <div className="text-xs font-bold text-[#0B132B] mb-2.5 flex items-center gap-1.5">
                  <MessageSquarePlus className="w-4 h-4 text-[#B72429]" />
                  <span>
                    {lang === 'mn'
                      ? 'Энэ хуулийн давуу/сул талын талаарх таны санал (-18 ба Залуучууд)'
                      : 'Submit Youth & Under-18 Feedback on This Bill'}
                  </span>
                </div>

                {currentUserUid && votingEligibility.allowed ? (
                  <div className="space-y-2 mb-3">
                    {currentUserAgeGroup === 'under_18' && (
                      <div className="px-3 py-2 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg text-[11px] font-medium text-[#065F46]">
                        {lang === 'mn'
                          ? `-18 нууцлал идэвхтэй: таны жинхэнэ нэр нууцлагдаж "${UNDER_18_PUBLIC_ALIAS}" гэж харагдана.`
                          : `Under-18 protection active: posted publicly as "${UNDER_18_PUBLIC_ALIAS}".`}
                      </div>
                    )}
                    {commentError && (
                      <div
                        role="alert"
                        className="p-2.5 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-xs font-semibold text-[#B72429]"
                      >
                        {commentError}
                      </div>
                    )}
                    <form
                      onSubmit={(e) => handleSubmitComment(e, selectedBill.id)}
                      className="flex flex-col sm:flex-row gap-2"
                    >
                      <input
                        type="text"
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        placeholder={
                          lang === 'mn'
                            ? 'Сурагч, өсвөр үе болон залууст ямар нөлөөтэй вэ?'
                            : 'Share how this policy impacts under-18s or youth...'
                        }
                        className="flex-1 h-11 px-3.5 text-xs sm:text-sm bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                      <button
                        type="submit"
                        disabled={submittingComment}
                        className="px-4 h-11 bg-[#B72429] hover:bg-[#0B132B] disabled:opacity-60 text-white text-xs font-bold rounded-xl shrink-0 transition-colors"
                      >
                        {submittingComment
                          ? lang === 'mn'
                            ? 'Илгээж байна...'
                            : 'Posting...'
                          : lang === 'mn'
                          ? 'Илгээх'
                          : 'Submit'}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="p-3.5 bg-[#FFFDF5] border border-[#D4943A] border-l-4 rounded-xl flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-medium text-[#0B132B]">
                      {votingEligibility.message?.[lang] ??
                        (lang === 'mn'
                          ? 'Зөвхөн бүртгэлтэй гишүүн санал өгнө.'
                          : 'Registered members only.')}
                    </span>
                    {onRequireAuth && (
                      <button
                        type="button"
                        onClick={onRequireAuth}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>
                          {votingEligibility.reason === 'UNAUTHENTICATED'
                            ? lang === 'mn'
                              ? 'Бүртгүүлэх / Нэвтрэх'
                              : 'Sign In / Register'
                            : lang === 'mn'
                            ? 'Баталгаажуулах'
                            : 'Complete Verification'}
                        </span>
                      </button>
                    )}
                  </div>
                )}

                {loadingComments ? (
                  <div className="text-xs text-[#475569] py-2">
                    {lang === 'mn' ? 'Саналуудыг ачаалж байна...' : 'Loading comments...'}
                  </div>
                ) : (commentsByBill[selectedBill.id] ?? []).length > 0 ? (
                  <div className="space-y-2">
                    {(commentsByBill[selectedBill.id] ?? []).map((c) => (
                      <div
                        key={c.id}
                        className="p-3 bg-white border border-[#E2DFD7] rounded-xl text-xs"
                      >
                        <div className="flex items-center justify-between text-[#475569] mb-1">
                          <span className="font-bold text-[#0B132B]">
                            {c.authorName} ·{' '}
                            <span className="font-normal text-[#B72429]">
                              {c.ageGroup === 'under_18'
                                ? '-18 нас'
                                : c.ageGroup === '26_35'
                                ? '26–35 нас'
                                : '18–25 нас'}
                            </span>
                          </span>
                          <span className="font-mono text-[11px]">
                            {new Date(c.createdAtMs).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-[#0B132B]">{c.text}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
