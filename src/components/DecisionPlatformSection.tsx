import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Edit3,
  Plus,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  DecisionPulseQuestion,
  Language,
  PolicyBill,
  RegionalAnalyticsSet,
  VotingEligibilityResult,
} from '../types/portal';
import { BASE_ANALYTICS } from '../data/nyvData';
import { formatNumber } from '../utils/portalLogic';
import { InlineWarningBanner } from './AlertSystem';

interface DecisionPlatformSectionProps {
  lang: Language;
  questions: DecisionPulseQuestion[];
  bills?: PolicyBill[];
  analytics?: RegionalAnalyticsSet;
  votingEligibility: VotingEligibilityResult;
  onRequireAuth: (mode?: 'login' | 'register') => void;
  onVotePulse: (questionId: string, optionId: string) => void;
  onOpenReport2027: () => void;
  onJumpToFullAnalytics?: () => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (questionId: string) => void;
}

export const DecisionPlatformSection: React.FC<DecisionPlatformSectionProps> = ({
  lang,
  questions,
  bills = [],
  analytics,
  votingEligibility,
  onRequireAuth,
  onVotePulse,
  onOpenReport2027,
  onJumpToFullAnalytics,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [activeChartQId, setActiveChartQId] = useState<string>(questions[0]?.id ?? '');
  const [rightChartMode, setRightChartMode] = useState<'priorities' | 'laws'>('laws');
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const activeAnalytics = analytics ?? BASE_ANALYTICS;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeQuestion = useMemo(
    () => questions.find((q) => q.id === activeChartQId) ?? questions[0],
    [questions, activeChartQId]
  );

  const activeChartData = useMemo(() => {
    if (!activeQuestion) return [];
    const total = activeQuestion.options.reduce((s, o) => s + o.votes, 0);
    return activeQuestion.options.map((opt, idx) => {
      const pct = total > 0 ? Math.round((opt.votes / total) * 100) : 0;
      const isSelected = activeQuestion.votedOptionId === opt.id;
      return {
        id: opt.id,
        label: opt.label[lang],
        shortLabel:
          opt.label[lang].length > 26
            ? `${opt.label[lang].slice(0, 24)}…`
            : opt.label[lang],
        votes: opt.votes,
        percent: pct,
        percentText: `${pct}%`,
        isSelected,
        fill: isSelected ? '#D4943A' : idx === 0 ? '#B72429' : '#38BDF8',
      };
    });
  }, [activeQuestion, lang]);

  const priorityBarData = useMemo(
    () =>
      activeAnalytics.youthPriorities.map((p, idx) => ({
        name: p.topic[lang],
        percent: p.percent,
        percentText: `${p.percent}%`,
        fill: idx === 0 ? '#B72429' : idx === 1 ? '#D4943A' : '#38BDF8',
      })),
    [activeAnalytics, lang]
  );

  const lawComparisonData = useMemo(() => {
    return bills.slice(0, 5).map((bill) => ({
      name:
        bill.title[lang].length > 16
          ? `${bill.title[lang].slice(0, 15)}…`
          : bill.title[lang],
      support: bill.supportersCount,
      risk: bill.concernCount,
    }));
  }, [bills, lang]);

  const effectiveRightMode =
    rightChartMode === 'laws' && lawComparisonData.length > 0 ? 'laws' : 'priorities';

  const totalAllPulseVotes = useMemo(
    () =>
      questions.reduce(
        (sum, q) => sum + q.options.reduce((s, o) => s + o.votes, 0),
        0
      ),
    [questions]
  );

  return (
    <section
      id="section-decision-platform"
      aria-labelledby="heading-decision-platform"
      className="w-full py-12 sm:py-16 nyv-canvas text-[#0B132B] border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        {/* Top Section Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div className="max-w-xl">
            <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn'
                ? 'NYV · ШУУД ГРАФИК БА САНАЛ'
                : 'NYV · LIVE CONSENSUS CHARTS'}
            </div>
            <h2
              id="heading-decision-platform"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.12] tracking-tight text-[#0B132B] mb-1.5"
            >
              DECISION COMMITTEE
            </h2>
            <p className="text-sm text-[#475569]">
              {lang === 'mn'
                ? 'NYV оролцогчдын дундах шууд санал ба үндэсний тэргүүлэх чиглэл — 0-ээс эхэлсэн бодит тоолуур.'
                : 'Among NYV respondents — live consensus charts starting from zero.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAdmin && onAdminAdd && (
              <button
                type="button"
                onClick={onAdminAdd}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Асуулт нэмэх' : 'Add Poll'}</span>
              </button>
            )}

            {onJumpToFullAnalytics && (
              <button
                type="button"
                onClick={onJumpToFullAnalytics}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E2DFD7] hover:border-[#0B132B] text-[#0B132B] text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
              >
                <TrendingUp className="w-4 h-4 text-[#B72429]" />
                <span>
                  {lang === 'mn' ? '5 Дата график' : '5 Analytics Charts'}
                </span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenReport2027}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4" />
              <span>{lang === 'mn' ? 'Тайлан үзэх' : 'Official Reports'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* PROMINENT SPOTLIGHT CHART STAGE */}
        <div
          data-testid="decision-charts-spotlight"
          className="bg-[#0B132B] text-white border border-[#1E293B] rounded-2xl p-4 sm:p-8 mb-8 shadow-lg"
        >
          {/* Spotlight Header & Question Switcher Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/15">
            <div>
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#D4943A] mb-1">
                {lang === 'mn'
                  ? 'ШУУД САНАЛЫН ДҮН ШИНЖИЛГЭЭ'
                  : 'LIVE CONSENSUS VISUALIZATION'}
              </div>
              <div className="text-xs text-white/75 font-mono tabular-nums">
                {lang === 'mn'
                  ? `Нийт идэвхтэй санал: ${formatNumber(totalAllPulseVotes, lang)}`
                  : `Total active votes: ${formatNumber(totalAllPulseVotes, lang)}`}
              </div>
            </div>

            <div
              role="tablist"
              aria-label={lang === 'mn' ? 'График асуулт сонгох' : 'Select chart question'}
              className="flex flex-wrap items-center gap-2"
            >
              {questions.map((q, idx) => {
                const active = activeQuestion?.id === q.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveChartQId(q.id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#B72429] text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    0{idx + 1} · {q.topic[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Chart Focal Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left 7 Cols: Interactive Live Consensus Bar Chart for Active Question */}
            <div className="lg:col-span-7 bg-[#131C38] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#38BDF8]">
                    {activeQuestion?.topic[lang]}
                  </span>
                  <span className="font-mono text-[11px] text-white/70 tabular-nums">
                    {activeQuestion
                      ? `${formatNumber(
                          activeQuestion.options.reduce((s, o) => s + o.votes, 0),
                          lang
                        )} ${lang === 'mn' ? 'санал' : 'votes'}`
                      : ''}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug mb-4">
                  {activeQuestion?.question[lang]}
                </h3>
              </div>

              <div className="h-[225px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={activeChartData}
                    layout="vertical"
                    margin={{ top: 4, right: 44, left: 6, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.1)"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      unit="%"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="shortLabel"
                      width={isMobile ? 105 : 165}
                      tick={{ fill: '#F8FAFC', fontSize: isMobile ? 10.5 : 11.5, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(_value, _name, props) => {
                        const row = props.payload;
                        return [
                          `${row.percent}% (${formatNumber(row.votes, lang)})`,
                          lang === 'mn' ? 'Дэмжлэг' : 'Support',
                        ];
                      }}
                      contentStyle={{
                        backgroundColor: '#0B132B',
                        borderColor: '#334155',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        borderRadius: '10px',
                      }}
                      itemStyle={{ color: '#FFFFFF' }}
                      labelStyle={{ color: '#D4943A', fontWeight: 700 }}
                    />
                    <Bar dataKey="percent" radius={[0, 8, 8, 0]} maxBarSize={28}>
                      {activeChartData.map((entry) => (
                        <Cell key={entry.id} fill={entry.fill} />
                      ))}
                      <LabelList
                        dataKey="percentText"
                        position="right"
                        style={{
                          fill: '#FFFFFF',
                          fontSize: '12px',
                          fontWeight: 700,
                          fontFamily: 'JetBrains Mono, monospace',
                        }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/70">
                <span>
                  {lang === 'mn'
                    ? 'Доорх картуудаас санал өгөхөд шууд шинэчлэгдэнэ.'
                    : 'Vote in the cards below to update live.'}
                </span>
                <span className="font-mono text-[#38BDF8]">
                  {activeQuestion?.audience[lang]}
                </span>
              </div>
            </div>

            {/* Right 5 Cols: Switchable Chart — Law Consensus Ratio OR Top Priorities */}
            <div className="lg:col-span-5 bg-[#131C38] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#D4943A]">
                    {effectiveRightMode === 'laws'
                      ? lang === 'mn'
                        ? 'ХУУЛИЙН ДЭМЖЛЭГ БА ЭРСДЭЛ'
                        : 'LAWS: SUPPORT VS RISK'
                      : lang === 'mn'
                      ? 'ТЭРГҮҮЛЭХ ЧИГЛЭЛҮҮД'
                      : 'NATIONAL PRIORITIES'}
                  </span>

                  {lawComparisonData.length > 0 && (
                    <div className="inline-flex bg-white/10 rounded-lg p-0.5 text-[10px] font-bold">
                      <button
                        type="button"
                        onClick={() => setRightChartMode('laws')}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          effectiveRightMode === 'laws'
                            ? 'bg-[#D4943A] text-[#0B132B]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {lang === 'mn' ? 'Хууль' : 'Laws'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRightChartMode('priorities')}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          effectiveRightMode === 'priorities'
                            ? 'bg-[#D4943A] text-[#0B132B]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {lang === 'mn' ? 'Чиглэл' : 'Topics'}
                      </button>
                    </div>
                  )}
                </div>

                <h3 className="font-serif text-lg font-semibold text-white leading-snug mb-4">
                  {effectiveRightMode === 'laws'
                    ? lang === 'mn'
                      ? 'Монгол Улсын хуулийн давуу vs сул санал'
                      : 'Mongolian Laws: Support vs Flagged Risks'
                    : lang === 'mn'
                    ? 'Бодлогын 4 гол чиглэлийн дэмжлэг'
                    : 'Top 4 Youth Policy Priorities'}
                </h3>
              </div>

              <div className="h-[225px] w-full">
                {effectiveRightMode === 'laws' ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={lawComparisonData}
                      margin={{ top: 8, right: 8, left: -16, bottom: 4 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.1)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: '#CBD5E1', fontSize: 10 }}
                        axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
                        tickLine={false}
                        interval={0}
                        tickFormatter={(v: string) =>
                          v.length > 10 ? `${v.slice(0, 9)}…` : v
                        }
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: '#94A3B8', fontSize: 10.5 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0B132B',
                          borderColor: '#334155',
                          color: '#FFFFFF',
                          fontSize: '12px',
                          borderRadius: '10px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px', color: '#CBD5E1' }} />
                      <Bar
                        dataKey="support"
                        name={lang === 'mn' ? 'Давуу талтай' : 'Support'}
                        fill="#10B981"
                        radius={[4, 4, 0, 0]}
                        maxBarSize={20}
                      />
                      <Bar
                        dataKey="risk"
                        name={lang === 'mn' ? 'Сул тал их' : 'Flag Risk'}
                        fill="#B72429"
                        radius={[4, 4, 0, 0]}
                        maxBarSize={20}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={priorityBarData}
                      margin={{ top: 18, right: 8, left: -18, bottom: 4 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.1)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: '#CBD5E1', fontSize: 10.5 }}
                        axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
                        tickLine={false}
                        interval={0}
                        tickFormatter={(v: string) =>
                          v.length > 12 ? `${v.slice(0, 11)}…` : v
                        }
                      />
                      <YAxis
                        domain={[0, 100]}
                        unit="%"
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        formatter={(value) => [
                          `${value ?? 0}%`,
                          lang === 'mn' ? 'Дэмжлэг' : 'Priority share',
                        ]}
                        contentStyle={{
                          backgroundColor: '#0B132B',
                          borderColor: '#334155',
                          color: '#FFFFFF',
                          fontSize: '12px',
                          borderRadius: '10px',
                        }}
                        itemStyle={{ color: '#FFFFFF' }}
                      />
                      <Bar dataKey="percent" radius={[6, 6, 0, 0]} maxBarSize={40}>
                        {priorityBarData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.fill} />
                        ))}
                        <LabelList
                          dataKey="percentText"
                          position="top"
                          style={{
                            fill: '#FFFFFF',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            fontFamily: 'JetBrains Mono, monospace',
                          }}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/75">
                <span>
                  {lang === 'mn'
                    ? '21 аймаг, 9 дүүргийн нэгтгэл'
                    : '21 provinces & 9 districts'}
                </span>
                <span className="font-mono font-bold text-[#D4943A] tabular-nums">
                  {formatNumber(activeAnalytics.kpis.participants, lang)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Interactive Pulse Voting Cards */}
        {!votingEligibility.allowed && (
          <div className="mb-6">
            <InlineWarningBanner
              testId="decision-voting-warning"
              severity="warning"
              title={
                lang === 'mn'
                  ? 'Анхаар: Зөвхөн бүртгэлтэй гишүүн санал өгөх эрхтэй'
                  : 'Notice: Registered Member Account Required to Vote'
              }
              message={
                votingEligibility.message?.[lang] ??
                (lang === 'mn'
                  ? 'Зөвхөн бүртгэлтэй гишүүн санал өгнө.'
                  : 'Registered members only.')
              }
              actionLabel={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Бүртгүүлэх'
                    : 'Register'
                  : lang === 'mn'
                  ? 'Баталгаажуулах'
                  : 'Complete Setup'
              }
              onAction={() =>
                onRequireAuth(
                  votingEligibility.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
                )
              }
              secondaryActionLabel={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Нэвтрэх'
                    : 'Sign In'
                  : undefined
              }
              onSecondaryAction={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? () => onRequireAuth('login')
                  : undefined
              }
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {questions.map((q, qIdx) => {
            const totalVotes = q.options.reduce((sum, o) => sum + o.votes, 0);
            const hasVoted = Boolean(q.votedOptionId);
            const isHighlightedInChart = activeQuestion?.id === q.id;

            return (
              <article
                key={q.id}
                className={`flex flex-col bg-white border rounded-2xl p-4 sm:p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)] transition-all duration-150 ${
                  isHighlightedInChart
                    ? 'border-[#B72429] shadow-md'
                    : 'border-[#E2DFD7] hover:border-[#0B132B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-3 pb-2.5 border-b border-[#E2DFD7]">
                  <button
                    type="button"
                    onClick={() => setActiveChartQId(q.id)}
                    className="font-bold tracking-[0.06em] uppercase text-[#B72429] hover:underline text-left"
                  >
                    0{qIdx + 1} · {q.topic[lang]}
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="text-[#475569] font-mono tabular-nums">
                      {formatNumber(totalVotes, lang)}
                    </span>
                    {isAdmin && onAdminEdit && (
                      <button
                        type="button"
                        onClick={() => onAdminEdit(q.id)}
                        aria-label="Edit poll"
                        className="p-1 text-[#0B132B] hover:text-[#B72429] rounded"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-serif text-[19px] font-semibold leading-snug text-[#0B132B] mb-5">
                  {q.question[lang]}
                </h3>

                <div className="space-y-2.5 flex-1">
                  {q.options.map((opt) => {
                    const pct =
                      totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                    const isSelected = q.votedOptionId === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={hasVoted}
                        onClick={() => {
                          onVotePulse(q.id, opt.id);
                          setActiveChartQId(q.id);
                        }}
                        className={`w-full text-left px-3.5 py-3 rounded-xl border transition-colors duration-150 relative overflow-hidden ${
                          isSelected
                            ? 'border-[#B72429] bg-white'
                            : hasVoted
                            ? 'border-[#E2DFD7] bg-[#FAF9F6] cursor-default'
                            : 'border-[#E2DFD7] bg-white hover:bg-[#FAF9F6] hover:border-[#B72429]'
                        }`}
                      >
                        {hasVoted && (
                          <span
                            aria-hidden="true"
                            className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                              isSelected ? 'bg-[#B72429]/12' : 'bg-[#0B132B]/8'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3 text-xs">
                          <span className="font-semibold text-[#0B132B] flex items-center gap-1.5">
                            {isSelected && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                            )}
                            <span>{opt.label[lang]}</span>
                          </span>
                          {hasVoted ? (
                            <span
                              className={`font-mono font-bold tabular-nums shrink-0 ${
                                isSelected ? 'text-[#B72429]' : 'text-[#475569]'
                              }`}
                            >
                              {pct}%
                            </span>
                          ) : (
                            <span className="text-[#475569] font-semibold shrink-0">
                              {votingEligibility.allowed
                                ? lang === 'mn'
                                  ? 'Санал өгөх'
                                  : 'Vote'
                                : lang === 'mn'
                                ? 'Нэвтэрч санал өгөх'
                                : 'Sign in to vote'}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E2DFD7] text-[11px] text-[#475569] flex items-center justify-between gap-2">
                  <span className="truncate">{q.audience[lang]}</span>
                  <button
                    type="button"
                    onClick={() => setActiveChartQId(q.id)}
                    className={`font-semibold shrink-0 ${
                      isHighlightedInChart
                        ? 'text-[#B72429]'
                        : 'text-[#0B132B] hover:text-[#B72429]'
                    }`}
                  >
                    {isHighlightedInChart
                      ? lang === 'mn'
                        ? 'График дээр харагдаж байна'
                        : 'Shown in chart'
                      : lang === 'mn'
                      ? 'Графикаар харах ↑'
                      : 'View in chart ↑'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
