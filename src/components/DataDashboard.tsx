import React, { useState } from 'react';
import { Info } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Language, RegionFilterKey } from '../types/portal';
import { BASE_ANALYTICS } from '../data/nyvData';
import { buildAnalyticsForRegion, formatNumber } from '../utils/portalLogic';

interface DataDashboardProps {
  lang: Language;
  extraParticipants: number;
}

const REGIONS: { key: RegionFilterKey; label: { mn: string; en: string } }[] = [
  { key: 'all', label: { mn: 'Улсын хэмжээнд (Бүх бүс)', en: 'National (All Regions)' } },
  { key: 'ulaanbaatar', label: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' } },
  { key: 'central', label: { mn: 'Төвийн бүс', en: 'Central Region' } },
  { key: 'khangai', label: { mn: 'Хангайн бүс', en: 'Khangai Region' } },
  { key: 'western', label: { mn: 'Баруун бүс', en: 'Western Region' } },
  { key: 'eastern', label: { mn: 'Зүүн бүс', en: 'Eastern Region' } },
];

export const DataDashboard: React.FC<DataDashboardProps> = ({
  lang,
  extraParticipants,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilterKey>('all');
  const dataset = buildAnalyticsForRegion(BASE_ANALYTICS, selectedRegion);

  const totalParticipants = dataset.kpis.participants + extraParticipants;

  const regionalChartData = dataset.regionalDistribution.map((r) => ({
    name: r.name[lang],
    participants: r.participants,
  }));

  const educationChartData = dataset.educationStats.map((item) => ({
    name: item.name[lang],
    value: item.value,
    color: item.color,
  }));

  return (
    <section
      id="section-analytics"
      aria-labelledby="heading-analytics"
      className="w-full py-16 sm:py-20 bg-[#F6EDDC]/35 border-y border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn' ? 'СУДАЛГАА БА ДАТА ШИНЖИЛГЭЭ' : 'NATIONAL RESEARCH DASHBOARD'}
            </div>
            <h2
              id="heading-analytics"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-black"
            >
              {lang === 'mn'
                ? 'Залуучуудын өгөгдөл ба статистик'
                : 'Youth Data & Analytics'}
            </h2>
          </div>

          {/* Region Filter Control */}
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="analytics-region-select"
              className="text-xs font-semibold text-[#667085]"
            >
              {lang === 'mn' ? 'Бүс нутаг:' : 'Region:'}
            </label>
            <select
              id="analytics-region-select"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as RegionFilterKey)}
              className="h-9 px-3 text-xs font-bold text-black bg-white border border-[#E6EAF0] rounded-xs hover:border-black focus:outline-none focus:border-[#B72429]"
            >
              {REGIONS.map((r) => (
                <option key={r.key} value={r.key}>
                  {r.label[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subtle Demonstration Data Notice */}
        <div className="flex items-center gap-2.5 px-4 py-2.5 mb-7 bg-white border border-[#E6EAF0] rounded-xs text-xs text-black">
          <Info className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
          <span>
            {lang === 'mn'
              ? 'Тайлбар: Доорх үзүүлэлтүүд нь NYV платформын өгөгдөл дүрслэлийг харуулах туршилтын жишээ өгөгдөл (Demonstration Data) болно.'
              : 'Notice: Metrics and visualizations below represent demonstration sample data until connected to official live survey datasets.'}
          </span>
        </div>

        {/* Unified 4-Column Institutional KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E6EAF0] border-t-2 border-t-[#B72429] rounded-xs divide-y lg:divide-y-0 lg:divide-x divide-[#E6EAF0] mb-7 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.08)]">
          <div className="p-5 sm:p-6">
            <div className="text-[11px] font-semibold text-[#667085] mb-1.5">
              {lang === 'mn' ? 'Нийт бүртгэлтэй оролцогчид' : 'Total Registered Participants'}
            </div>
            <div className="text-[28px] sm:text-[32px] font-extrabold text-black tabular-nums font-mono leading-tight">
              {formatNumber(totalParticipants, lang)}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-[11px] font-semibold text-[#667085] mb-1.5">
              {lang === 'mn' ? 'Идэвхтэй ба дууссан судалгаа' : 'Completed & Active Surveys'}
            </div>
            <div className="text-[28px] sm:text-[32px] font-extrabold text-[#B72429] tabular-nums font-mono leading-tight">
              {formatNumber(dataset.kpis.completedSurveys, lang)}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-[11px] font-semibold text-[#667085] mb-1.5">
              {lang === 'mn' ? 'Хамрагдсан аймаг, дүүрэг' : 'Represented Provinces / Districts'}
            </div>
            <div className="text-[28px] sm:text-[32px] font-extrabold text-black tabular-nums font-mono leading-tight">
              {formatNumber(dataset.kpis.representedProvinces, lang)}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-[11px] font-semibold text-[#667085] mb-1.5">
              {lang === 'mn' ? 'Нийт судалгааны тайлан' : 'Published Research Reports'}
            </div>
            <div className="text-[28px] sm:text-[32px] font-extrabold text-black tabular-nums font-mono leading-tight">
              {formatNumber(dataset.kpis.researchReports, lang)}
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Age Distribution (Bar Chart) */}
        <div className="lg:col-span-4 bg-white border border-[#E6EAF0] rounded-xs p-5 sm:p-6">
          <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E6EAF0]">
            <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-black">
              {lang === 'mn' ? 'Насны бүлгийн хуваарилалт' : 'Age Distribution'}
            </h3>
            <span className="font-mono text-[11px] text-[#667085]">%</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataset.ageDistribution} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" vertical={false} />
                <XAxis dataKey="group" tick={{ fill: '#000000', fontSize: 12 }} axisLine={{ stroke: '#E6EAF0' }} tickLine={false} />
                <YAxis tick={{ fill: '#667085', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  formatter={(value) => [`${value ?? 0}%`, lang === 'mn' ? 'Эзлэх хувь' : 'Share']}
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E6EAF0', fontSize: '12px', borderRadius: '2px' }}
                />
                <Bar dataKey="share" fill="#B72429" radius={[2, 2, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Regional Distribution (Horizontal Bar Chart) */}
        <div className="lg:col-span-4 bg-white border border-[#E6EAF0] rounded-xs p-5 sm:p-6">
          <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E6EAF0]">
            <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-black">
              {lang === 'mn' ? 'Бүс нутгийн оролцоо' : 'Regional Distribution'}
            </h3>
            <span className="text-[11px] text-[#667085]">
              {lang === 'mn' ? 'Оролцогч' : 'Respondents'}
            </span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={regionalChartData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#667085', fontSize: 11 }} axisLine={{ stroke: '#E6EAF0' }} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={95}
                  tick={{ fill: '#000000', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [formatNumber(Number(value ?? 0), lang), lang === 'mn' ? 'Хүн' : 'Participants']}
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E6EAF0', fontSize: '12px', borderRadius: '2px' }}
                />
                <Bar dataKey="participants" fill="#000000" radius={[0, 2, 2, 0]} maxBarSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Education Statistics (Donut Chart) */}
        <div className="lg:col-span-4 bg-white border border-[#E6EAF0] rounded-xs p-5 sm:p-6">
          <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E6EAF0]">
            <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-black">
              {lang === 'mn' ? 'Боловсролын түвшин' : 'Education Statistics'}
            </h3>
            <span className="font-mono text-[11px] text-[#667085]">%</span>
          </div>
          <div className="grid grid-cols-[140px_1fr] gap-3 items-center h-[220px]">
            <div className="h-[150px] w-[140px] mx-auto">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={educationChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={38}
                    outerRadius={58}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {educationChartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value ?? 0}%`, lang === 'mn' ? 'Хувь' : 'Share']}
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E6EAF0', fontSize: '12px', borderRadius: '2px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-2">
              {educationChartData.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-2 h-2 rounded-xs shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate text-black font-medium">{item.name}</span>
                  </span>
                  <span className="font-mono font-bold text-[#667085] tabular-nums shrink-0">
                    {item.value}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. Youth Priorities (Horizontal Percentage Indicators) */}
        <div className="lg:col-span-6 bg-white border border-[#E6EAF0] rounded-xs p-5 sm:p-6">
          <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E6EAF0]">
            <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-black">
              {lang === 'mn' ? 'Залуучуудын тэргүүлэх чиглэлүүд' : 'Top Youth Policy Priorities'}
            </h3>
            <span className="text-[11px] text-[#667085]">
              {lang === 'mn' ? 'Дэмжсэн хувь' : 'Support rate'}
            </span>
          </div>
          <div className="space-y-4">
            {dataset.youthPriorities.map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-black">{item.topic[lang]}</span>
                  <span className="font-bold font-mono tabular-nums text-[#B72429]">
                    {item.percent}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#F6EDDC] overflow-hidden">
                  <div
                    className="h-full bg-[#B72429] transition-all duration-300"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Survey Participation Trends (Line Chart) */}
        <div className="lg:col-span-6 bg-white border border-[#E6EAF0] rounded-xs p-5 sm:p-6">
          <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E6EAF0]">
            <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-black">
              {lang === 'mn'
                ? 'Санал асуулгын оролцооны өсөлт (2026)'
                : 'Survey Participation Trend (2026)'}
            </h3>
            <span className="text-[11px] text-[#667085]">
              {lang === 'mn' ? 'Сар тутмын өсөлт' : 'Monthly responses'}
            </span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataset.participationTrends} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#000000', fontSize: 12 }} axisLine={{ stroke: '#E6EAF0' }} tickLine={false} />
                <YAxis tick={{ fill: '#667085', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(value) => [formatNumber(Number(value ?? 0), lang), lang === 'mn' ? 'Оролцогч' : 'Responses']}
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E6EAF0', fontSize: '12px', borderRadius: '2px' }}
                />
                <Line
                  type="monotone"
                  dataKey="responses"
                  stroke="#B72429"
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: '#B72429', stroke: '#FFFFFF', strokeWidth: 1.5 }}
                  activeDot={{ r: 5.5, fill: '#000000' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
