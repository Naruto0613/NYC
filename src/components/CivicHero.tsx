import React from 'react';
import {
  ArrowRight,
  BarChart3,
  GraduationCap,
  LogIn,
  Scale,
  UserPlus,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Language, YouthVoiceOption } from '../types/portal';
import { calculateVoiceDistribution, formatNumber } from '../utils/portalLogic';
import type { NavPillarKey } from './Header';

interface CivicHeroProps {
  lang: Language;
  voiceOptions: YouthVoiceOption[];
  hasVotedVoice: boolean;
  userName: string | null;
  onSelectPillar: (pillar: NavPillarKey) => void;
  onOpenDecisionCharts: () => void;
  onOpenVoiceModal: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const CivicHero: React.FC<CivicHeroProps> = ({
  lang,
  voiceOptions,
  hasVotedVoice,
  userName,
  onSelectPillar,
  onOpenDecisionCharts,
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
      aria-label={lang === 'mn' ? 'NYV Үндсэн тавцан' : 'NYV Civic Platform Hero'}
      className="relative w-full bg-[#0B132B] text-white border-b border-[#1E293B] overflow-hidden"
    >
      {/* Architectural Forum Background Photo + Rich Navy Scrim */}
      <img
        src="/src/assets/images/nyv_hero_forum_1796134360031.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#0B132B]/96 via-[#0B132B]/90 to-[#16213E]/95 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Platform Identity, Concise Subtitle, CTAs & 3 Core Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#D4943A] mb-3">
                {lang === 'mn'
                  ? 'NATIONAL YOUTH VOICE · МОНГОЛ УЛС'
                  : 'NATIONAL YOUTH VOICE · MONGOLIA'}
              </div>

              <h1 className="font-serif text-[30px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.1] tracking-tight text-white text-balance mb-4">
                {lang === 'mn'
                  ? 'Залуусын санал, их сургуулийн дата ба хуулийн шинжилгээ'
                  : 'Youth consensus data, 100 universities & real legislation analysis'}
              </h1>

              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-xl mb-7">
                {lang === 'mn'
                  ? '5 орны 100 их сургуулийн элсэлт, шууд саналын график ба Монгол Улсын хуулийн давуу, сул талыг нэг дор.'
                  : 'Admissions data for 100 universities, live voting charts, and Mongolian youth law pros & cons.'}
              </p>

              {/* Primary CTA Row */}
              <div className="flex flex-wrap items-center gap-3 mb-9">
                <button
                  type="button"
                  onClick={onOpenDecisionCharts}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#B72429] hover:bg-[#931B1F] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap shadow-sm"
                >
                  <BarChart3 className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'mn'
                      ? 'Decision Committee графикууд'
                      : 'Explore Decision Charts'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                {!userName ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('register')}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4943A] hover:bg-white text-[#0B132B] text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap"
                    >
                      <UserPlus className="w-4 h-4 shrink-0" />
                      <span>{lang === 'mn' ? 'Бүртгүүлэх' : 'Register'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('login')}
                      className="inline-flex items-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap"
                    >
                      <LogIn className="w-4 h-4 text-[#D4943A] shrink-0" />
                      <span>{lang === 'mn' ? 'Нэвтрэх' : 'Sign In'}</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="inline-flex items-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap"
                  >
                    <span>
                      {lang === 'mn' ? `Гишүүн: ${userName}` : `Member: ${userName}`}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#D4943A]" />
                  </button>
                )}
              </div>
            </div>

            {/* 3 Core Architectural Pillar Switchers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={() => onSelectPillar('youthhub')}
                className="text-left p-4 bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 hover:border-[#D4943A] rounded-xl transition-all group"
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#D4943A] mb-1.5">
                  <span>01 · YOUTHHUB</span>
                  <GraduationCap className="w-4 h-4 text-white/80 group-hover:text-[#D4943A]" />
                </div>
                <div className="text-sm font-bold text-white mb-0.5">
                  {lang === 'mn' ? '100 Их сургууль' : '100 Universities'}
                </div>
                <div className="text-xs text-white/65">
                  {lang === 'mn' ? 'US · CN · MN · KR · DE' : 'US · CN · MN · KR · DE'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectPillar('decision')}
                className="text-left p-4 bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 hover:border-[#D4943A] rounded-xl transition-all group"
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#D4943A] mb-1.5">
                  <span>02 · DECISION</span>
                  <BarChart3 className="w-4 h-4 text-white/80 group-hover:text-[#D4943A]" />
                </div>
                <div className="text-sm font-bold text-white mb-0.5">
                  {lang === 'mn' ? 'Шууд дата & график' : 'Consensus Charts'}
                </div>
                <div className="text-xs text-white/65">
                  {lang === 'mn' ? 'Бодит санал & 5 тайлан' : 'Live voting & analytics'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectPillar('policy')}
                className="text-left p-4 bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 hover:border-[#D4943A] rounded-xl transition-all group"
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#D4943A] mb-1.5">
                  <span>03 · POLICY</span>
                  <Scale className="w-4 h-4 text-white/80 group-hover:text-[#D4943A]" />
                </div>
                <div className="text-sm font-bold text-white mb-0.5">
                  {lang === 'mn' ? 'Хуулийн давуу & сул' : 'Mongolian Laws'}
                </div>
                <div className="text-xs text-white/65">
                  {lang === 'mn' ? '-18 насны хяналт' : 'Under-18 legal lens'}
                </div>
              </button>
            </div>
          </div>

          {/* Right 5 Columns: High-Contrast Live Youth Pulse Card */}
          <aside
            aria-label={lang === 'mn' ? 'Шууд залуучуудын санал' : 'Live Youth Pulse Snapshot'}
            className="lg:col-span-5 bg-[#131C38]/95 backdrop-blur-md text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-white/15 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15">
                <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#D4943A]">
                  {lang === 'mn' ? 'ЗАЛУУЧУУДЫН ШУУД ИНДЕКС' : 'LIVE YOUTH PRIORITY PULSE'}
                </span>
                <span className="font-mono text-xs text-white/75 tabular-nums">
                  {formatNumber(distribution.totalVotes, lang)}{' '}
                  {lang === 'mn' ? 'санал' : 'votes'}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-[22px] font-semibold leading-snug text-white mb-5">
                {lang === 'mn'
                  ? 'Монголын залуучуудын хамгийн тулгамдсан асуудал юу вэ?'
                  : 'What is the most urgent priority for Mongolian youth?'}
              </h2>

              <div className="grid grid-cols-[136px_1fr] gap-4 items-center mb-6">
                <div className="relative w-[136px] h-[136px] mx-auto">
                  {distribution.totalVotes === 0 && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-[4px] rounded-full border-[20px] border-white/10 pointer-events-none"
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
                        innerRadius={44}
                        outerRadius={64}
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
                    <span className="font-mono text-base font-extrabold text-white tabular-nums leading-none">
                      {formatNumber(distribution.totalVotes, lang)}
                    </span>
                    <span className="text-[10px] text-white/65 mt-1">
                      {lang === 'mn' ? 'Нийт' : 'Total'}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 min-w-0">
                  {distribution.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-xs pb-1.5 border-b border-white/10 last:border-b-0"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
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
            </div>

            <button
              type="button"
              onClick={onOpenVoiceModal}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#B72429] hover:bg-[#D4943A] hover:text-[#0B132B] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
            >
              <span>
                {hasVotedVoice
                  ? lang === 'mn'
                    ? 'Таны санал бүртгэгдсэн · Дэлгэрэнгүй'
                    : 'Vote Recorded · View Breakdown'
                  : lang === 'mn'
                  ? 'Одоо санал өгөх'
                  : 'Cast Your Vote Now'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
};
