import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ClipboardList,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Language, VotingEligibilityResult, YouthVoiceOption } from '../types/portal';
import { calculateVoiceDistribution, formatNumber } from '../utils/portalLogic';

interface CivicHeroProps {
  lang: Language;
  voiceOptions: YouthVoiceOption[];
  hasVotedVoice: boolean;
  userName: string | null;
  votingEligibility: VotingEligibilityResult;
  onOpenSurveys: () => void;
  onOpenVoiceModal: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const CivicHero: React.FC<CivicHeroProps> = ({
  lang,
  voiceOptions,
  hasVotedVoice,
  userName,
  votingEligibility,
  onOpenSurveys,
  onOpenVoiceModal,
  onOpenAuth,
}) => {
  const distribution = calculateVoiceDistribution(voiceOptions);
  const chartData = distribution.items.map((item) => ({
    name: item.label[lang],
    value: item.votes,
    percentage: item.percentage,
    color: item.color,
  }));

  return (
    <section
      aria-label={lang === 'mn' ? 'NYV Үндсэн танилцуулга' : 'NYV Platform Hero'}
      className="relative w-full nyv-navy-hero text-white border-b border-[#1E293B] overflow-hidden"
    >
      <div className="relative z-10 max-w-[1160px] mx-auto px-4 py-7 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left 7 Columns: Compact Architectural Navy Hero */}
          <div className="lg:col-span-7">
            <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#D4943A] mb-2">
              {lang === 'mn'
                ? 'NYV · ҮНДЭСНИЙ ЗАЛУУЧУУДЫН ДУУ ХООЛОЙ'
                : 'NYV · NATIONAL YOUTH VOICE MONGOLIA'}
            </div>

            <h1 className="font-serif text-[26px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-white text-balance mb-3">
              {lang === 'mn'
                ? 'Залуучуудын дуу хоолой — бодлого ба бодит өгөгдлийн гүүр'
                : 'Turning Mongolian youth voices into clear data and action'}
            </h1>

            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-xl mb-5">
              {lang === 'mn'
                ? 'Санал асуулга, 100 их сургуулийн хөтөч болон хуулийн хяналтыг нэгтгэсэн үндэсний нээлттэй тавцан.'
                : 'A focused civic consultation portal connecting open youth surveys, 100 university profiles, and plain-language policy tracking.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenVoiceModal}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#B72429] hover:bg-[#931B1F] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
              >
                <span>{lang === 'mn' ? 'Саналаа хэлэх' : 'Share Voice'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenSurveys}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 bg-white/8 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
              >
                <ClipboardList className="w-4 h-4 text-[#D4943A] shrink-0" />
                <span>{lang === 'mn' ? 'Санал асуулга' : 'Surveys'}</span>
              </button>

              {!userName ? (
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#D4943A] hover:bg-white text-[#0B132B] text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>{lang === 'mn' ? 'Бүртгүүлэх' : 'Register'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-white/8 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4 text-[#D4943A] shrink-0" />
                  <span className="max-w-[140px] truncate">{userName}</span>
                </button>
              )}
            </div>

            {!votingEligibility.allowed && (
              <div
                role="alert"
                data-testid="hero-voting-notice"
                className="mt-4 inline-flex flex-wrap items-center gap-2 px-3 py-2 rounded-lg bg-[#D4943A]/15 border border-[#D4943A]/40 text-[11.5px] text-[#FAEED8]"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#D4943A] shrink-0" />
                <span>
                  {lang === 'mn'
                    ? 'Зөвхөн бүртгэл баталгаажуулж нэвтэрсэн гишүүн санал өгөх эрхтэй.'
                    : 'Only registered and signed-in members can vote.'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAuth(
                      votingEligibility.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
                    )
                  }
                  className="font-bold text-[#D4943A] hover:underline"
                >
                  {votingEligibility.reason === 'UNAUTHENTICATED'
                    ? lang === 'mn'
                      ? 'Бүртгүүлэх →'
                      : 'Register →'
                    : lang === 'mn'
                    ? 'Баталгаажуулах →'
                    : 'Verify →'}
                </button>
              </div>
            )}
          </div>

          {/* Right 5 Columns: Minimal Live Voice Snapshot */}
          <aside
            aria-label={lang === 'mn' ? 'Шууд залуучуудын санал' : 'Live Youth Pulse Snapshot'}
            className="lg:col-span-5 bg-white/[0.05] backdrop-blur-sm text-white rounded-xl p-4 sm:p-5 border border-white/15"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/15">
              <span className="text-[10px] font-mono font-bold tracking-[0.12em] uppercase text-[#D4943A]">
                {lang === 'mn' ? 'ШУУД ИНДЕКС · NYV' : 'LIVE INDEX · NYV'}
              </span>
              <span className="font-mono text-xs text-white/75 tabular-nums">
                {formatNumber(distribution.totalVotes, lang)}{' '}
                {lang === 'mn' ? 'санал' : 'votes'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[104px_1fr] gap-4 items-center mb-3.5">
              <div className="relative w-[104px] h-[104px] mx-auto shrink-0">
                {distribution.totalVotes === 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-[4px] rounded-full border-[14px] border-white/10 pointer-events-none"
                  />
                )}
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={33}
                      outerRadius={48}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`hero-cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [
                        formatNumber(Number(value ?? 0), lang),
                        lang === 'mn' ? 'Санал' : 'Votes',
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
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-mono text-sm font-extrabold text-white tabular-nums leading-none">
                    {formatNumber(distribution.totalVotes, lang)}
                  </span>
                  <span className="text-[9px] text-white/65 mt-0.5">
                    {lang === 'mn' ? 'Нийт' : 'Total'}
                  </span>
                </div>
              </div>

              <ul className="space-y-1.5 min-w-0">
                {distribution.items.slice(0, 4).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 text-[11px] pb-1 border-b border-white/10 last:border-b-0"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-2 h-2 rounded-sm shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate text-white/90 font-medium">
                        {item.label[lang]}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-white tabular-nums shrink-0">
                      {item.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenVoiceModal}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 bg-white/10 hover:bg-[#B72429] text-white text-xs font-bold rounded-lg border border-white/15 transition-colors"
            >
              <span>
                {hasVotedVoice
                  ? lang === 'mn'
                    ? 'Таны санал бүртгэгдсэн · Дэлгэрэнгүй'
                    : 'Vote Recorded · View Breakdown'
                  : votingEligibility.allowed
                  ? lang === 'mn'
                    ? 'Одоо санал өгөх'
                    : 'Cast Your Vote Now'
                  : lang === 'mn'
                  ? 'Нэвтэрч санал өгөх'
                  : 'Sign In to Vote'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
};
