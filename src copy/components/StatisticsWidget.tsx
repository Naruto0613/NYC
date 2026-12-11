import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Language, NewsItem, YouthVoiceOption } from '../types/portal';
import { calculateVoiceDistribution, formatNumber } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

interface StatisticsWidgetProps {
  lang: Language;
  weeklyNews: NewsItem;
  voiceOptions: YouthVoiceOption[];
  hasVotedVoice: boolean;
  onOpenArticle: (article: NewsItem) => void;
  onOpenVoiceModal: () => void;
}

export const StatisticsWidget: React.FC<StatisticsWidgetProps> = ({
  lang,
  weeklyNews,
  voiceOptions,
  hasVotedVoice,
  onOpenArticle,
  onOpenVoiceModal,
}) => {
  const distribution = calculateVoiceDistribution(voiceOptions);

  const chartData = distribution.items.map((item) => ({
    name: item.label[lang],
    value: item.votes,
    percentage: item.percentage,
    color: item.color,
  }));

  return (
    <aside
      aria-label={lang === 'mn' ? 'Баруун талын мэдээлэл' : 'Featured sidebar widgets'}
      className="flex flex-col justify-between border border-[#E6EAF0] border-t-2 border-t-[#B72429] rounded-2xl overflow-hidden bg-white divide-y divide-[#E6EAF0] h-full"
    >
      {/* 1. Weekly Featured News */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between text-xs mb-3.5">
          <h2 className="font-bold tracking-[0.08em] uppercase text-[10.5px] text-[#B72429]">
            {lang === 'mn' ? 'Долоо хоногийн онцлох' : 'Weekly Highlight'}
          </h2>
          <span className="font-mono text-[11px] text-[#667085] tabular-nums">
            {weeklyNews.publishedAt}
          </span>
        </div>

        <div className="flex gap-3.5 items-start group">
          <div className="w-24 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-[#E6EAF0]">
            <SafeImage
              src={weeklyNews.imageUrl}
              alt={weeklyNews.title[lang]}
              fallbackTitle={weeklyNews.title[lang]}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] font-bold leading-snug text-black line-clamp-3 mb-2">
              {weeklyNews.title[lang]}
            </h3>
            <button
              type="button"
              onClick={() => onOpenArticle(weeklyNews)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#B72429] hover:underline"
            >
              <span>{lang === 'mn' ? 'Дэлгэрэнгүй' : 'Read more'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Youth Statistics Widget (Donut Chart) */}
      <div className="p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2 mb-4">
          <h2 className="text-[11px] font-bold tracking-[0.08em] uppercase text-black">
            {lang === 'mn' ? 'Залуучуудын статистик' : 'Youth Statistics'}
          </h2>
          <span className="text-[11px] text-[#667085]">
            {lang === 'mn' ? 'Шууд өгөгдөл' : 'Live data'}
          </span>
        </div>

        <div className="grid grid-cols-[124px_1fr] gap-4 items-center">
          <div className="relative w-[124px] h-[124px] mx-auto">
            {distribution.totalVotes === 0 && (
              <div
                aria-hidden="true"
                className="absolute inset-[4px] rounded-full border-[18px] border-[#EAE7DF] pointer-events-none"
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
                  innerRadius={40}
                  outerRadius={58}
                  paddingAngle={2}
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [
                    formatNumber(Number(value ?? 0), lang),
                    lang === 'mn' ? 'Санал' : 'Votes',
                  ]}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E6EAF0',
                    fontSize: '12px',
                    borderRadius: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[16px] font-extrabold text-black tabular-nums leading-none">
                {formatNumber(distribution.totalVotes, lang)}
              </span>
              <span className="text-[10px] text-[#667085] mt-1">
                {lang === 'mn' ? 'Нийт' : 'Total'}
              </span>
            </div>
          </div>

          <ul className="space-y-1.5 min-w-0">
            {distribution.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 text-xs py-0.5 border-b border-[#E6EAF0]/50 last:border-b-0"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span className="text-black font-medium truncate">
                    {item.label[lang]}
                  </span>
                </div>
                <span className="text-black font-mono text-[11px] font-semibold tabular-nums shrink-0">
                  {item.percentage}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Youth Voice Interactive Widget */}
      <div className="bg-[#F6EDDC] p-5 sm:p-6 mt-auto">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#B72429]">
            {lang === 'mn' ? 'Залуучуудын дуу хоолой' : 'Youth Voice Poll'}
          </span>
          <span className="font-mono text-[10.5px] text-black/70 tabular-nums">
            {formatNumber(distribution.totalVotes, lang)} {lang === 'mn' ? 'санал' : 'votes'}
          </span>
        </div>
        <h2 className="font-serif text-[17px] font-semibold leading-snug text-black mb-4">
          {lang === 'mn'
            ? 'Таны хувьд Монголын залуучуудын хамгийн чухал асуудал юу вэ?'
            : 'In your view, what is the most urgent priority for Mongolian youth?'}
        </h2>
        <button
          type="button"
          onClick={onOpenVoiceModal}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#B72429] hover:bg-black text-white text-xs font-bold rounded-full transition-colors duration-150"
        >
          <span>
            {hasVotedVoice
              ? lang === 'mn'
                ? 'Санал өгсөн · Дүн харах'
                : 'Voted · View Breakdown'
              : lang === 'mn'
              ? 'Санал өгөх'
              : 'Cast Your Vote'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
