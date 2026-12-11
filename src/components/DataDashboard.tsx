import React, { useState } from 'react';
import { BookOpen, Info, RotateCcw, ShieldAlert } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Language, RegionalAnalyticsSet, RegionFilterKey } from '../types/portal';
import { BASE_ANALYTICS } from '../data/nyvData';
import {
  buildAnalyticsForRegion,
  buildYouthDataInsights,
  formatNumber,
  SUBGROUP_MIN_RESPONSES,
} from '../utils/portalLogic';

interface DataDashboardProps {
  lang: Language;
  analytics?: RegionalAnalyticsSet;
  extraParticipants?: number;
  onOpenMethodology?: () => void;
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
  analytics,
  extraParticipants = 0,
  onOpenMethodology,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilterKey>('all');
  const sourceAnalytics = analytics ?? BASE_ANALYTICS;
  const dataset = buildAnalyticsForRegion(sourceAnalytics, selectedRegion);

  const totalParticipants = analytics
    ? dataset.kpis.participants
    : dataset.kpis.participants + extraParticipants;
  const educationTotal = dataset.educationStats.reduce((sum, s) => sum + s.value, 0);
  const insights = buildYouthDataInsights(dataset, selectedRegion, totalParticipants);

  const ageChartData = dataset.ageDistribution.map((a) => ({
    ...a,
    shareText: `${a.share}%`,
  }));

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
      className="w-full py-12 sm:py-16 nyv-canvas border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn'
                ? 'NYV ЗАЛУУСЫН ДАТА · АРГА ЗҮЙ БА ШИНЖИЛГЭЭ'
                : 'NYV YOUTH DATA · METHODOLOGY & ANALYTICS'}
            </div>
            <h2
              id="heading-analytics"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-[#0B132B]"
            >
              {lang === 'mn'
                ? 'Залуучуудын өгөгдөл ба статистикийн самбар'
                : 'Youth Data & Analytics Dashboard'}
            </h2>
          </div>

          {/* Region Filter Control */}
          <div className="flex flex-wrap items-center gap-2.5">
            <label
              htmlFor="analytics-region-select"
              className="text-xs font-semibold text-[#475569]"
            >
              {lang === 'mn' ? 'Бүс нутаг:' : 'Region:'}
            </label>
            <select
              id="analytics-region-select"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as RegionFilterKey)}
              className="h-10 px-3.5 text-xs font-bold text-[#0B132B] bg-white border border-[#E2DFD7] rounded-xl hover:border-[#0B132B] focus:outline-none focus:border-[#B72429]"
            >
              {REGIONS.map((r) => (
                <option key={r.key} value={r.key}>
                  {r.label[lang]}
                </option>
              ))}
            </select>
            {selectedRegion !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedRegion('all')}
                className="inline-flex items-center gap-1.5 h-10 px-3 text-xs font-bold text-[#0B132B] bg-white border border-[#E2DFD7] hover:border-[#B72429] hover:text-[#B72429] rounded-xl transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Шүүлтүүр цэвэрлэх' : 'Reset filters'}</span>
              </button>
            )}
          </div>
        </div>

        {/* High-Contrast 4-Column KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 rounded-2xl overflow-hidden mb-6 shadow-md">
          <div className="bg-[#0B132B] p-4 sm:p-6">
            <div className="text-[11px] font-semibold text-white/70 mb-1.5">
              {lang === 'mn'
                ? 'NYV оролцогчдын нийт дүн'
                : 'Total NYV Respondents'}
            </div>
            <div className="text-[24px] sm:text-[32px] font-extrabold text-white tabular-nums font-mono leading-tight">
              {formatNumber(totalParticipants, lang)}
            </div>
          </div>

          <div className="bg-[#0B132B] p-4 sm:p-6">
            <div className="text-[11px] font-semibold text-white/70 mb-1.5">
              {lang === 'mn'
                ? 'Идэвхтэй ба дууссан судалгаа'
                : 'Completed & Active Surveys'}
            </div>
            <div className="text-[24px] sm:text-[32px] font-extrabold text-[#D4943A] tabular-nums font-mono leading-tight">
              {formatNumber(dataset.kpis.completedSurveys, lang)}
            </div>
          </div>

          <div className="bg-[#0B132B] p-4 sm:p-6">
            <div className="text-[11px] font-semibold text-white/70 mb-1.5">
              {lang === 'mn'
                ? 'Хамрагдсан аймаг, дүүрэг'
                : 'Represented Provinces / Districts'}
            </div>
            <div className="text-[24px] sm:text-[32px] font-extrabold text-white tabular-nums font-mono leading-tight">
              {formatNumber(dataset.kpis.representedProvinces, lang)}
            </div>
          </div>

          <div className="bg-[#0B132B] p-4 sm:p-6">
            <div className="text-[11px] font-semibold text-white/70 mb-1.5">
              {lang === 'mn'
                ? 'Нийт судалгааны тайлан'
                : 'Published Research Reports'}
            </div>
            <div className="text-[24px] sm:text-[32px] font-extrabold text-white tabular-nums font-mono leading-tight">
              {formatNumber(dataset.kpis.researchReports, lang)}
            </div>
          </div>
        </div>

        {/* 3-Second Insight Bar */}
        <div
          data-testid="youth-data-insights"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <div className="bg-white border border-[#E2DFD7] rounded-2xl p-4 sm:p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#EA580C] mb-1">
              {lang === 'mn' ? '01 · Юуг харуулж байна вэ?' : '01 · What does this tell us?'}
            </div>
            <p className="text-xs sm:text-[13px] font-semibold text-[#0B132B] leading-relaxed">
              {insights.headline[lang]}
            </p>
          </div>
          <div className="bg-white border border-[#E2DFD7] rounded-2xl p-4 sm:p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B132B] mb-1">
              {lang === 'mn' ? '02 · Хэн хамгийн их оролцов?' : '02 · Who reported most frequently?'}
            </div>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
              {insights.whoReportedMost[lang]}
            </p>
          </div>
          <div className="bg-white border border-[#E2DFD7] rounded-2xl p-4 sm:p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#B72429] mb-1">
              {lang === 'mn' ? '03 · Юунд болгоомжлох вэ?' : '03 · What should we be careful about?'}
            </div>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
              {insights.cautionNote[lang]}
            </p>
          </div>
        </div>

        {insights.isEmpty && (
          <div className="bg-white border border-dashed border-[#CBD5E1] rounded-2xl p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#0B132B]">
                  {lang === 'mn'
                    ? 'ХАНГАЛТТАЙ ӨГӨГДӨЛ БҮРДЭЭГҮЙ БАЙНА (NOT ENOUGH DATA YET)'
                    : 'NOT ENOUGH DATA YET'}
                </div>
                <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                  {lang === 'mn'
                    ? 'Бүх тоолуур 0-ээс эхэлж байгаа бөгөөд залуучуудын санал, судалгааны оролцоо нэмэгдэх тусам доорх графикууд шууд шинэчлэгдэнэ.'
                    : 'All counters begin at 0 and populate live as NYV participants submit polls and survey responses.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Small Subgroup Guard OR 5 Upgraded Charts Grid */}
        {insights.isSmallSubgroup ? (
          <div
            data-testid="subgroup-privacy-guard"
            className="bg-white border border-[#F59E0B] rounded-2xl p-8 text-center space-y-3 mb-8"
          >
            <ShieldAlert className="w-8 h-8 text-[#EA580C] mx-auto" />
            <h3 className="font-serif text-xl font-semibold text-[#0B132B]">
              {lang === 'mn'
                ? `Дэд бүлгийн нууцлал ба статистикийн хамгаалалт (< ${SUBGROUP_MIN_RESPONSES} хариулт)`
                : `Subgroup Privacy & Reliability Guard (< ${SUBGROUP_MIN_RESPONSES} responses)`}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] max-w-xl mx-auto leading-relaxed">
              {insights.cautionNote[lang]}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSelectedRegion('all')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Улсын нийт дүнг харах' : 'View National Aggregate'}</span>
              </button>
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 1. Age Distribution (Bar Chart with Direct Value Labels) */}
          <div className="lg:col-span-4 bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
            <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E2DFD7]">
              <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#0B132B]">
                {lang === 'mn' ? 'Насны бүлгийн хуваарилалт' : 'Age Distribution'}
              </h3>
              <span className="font-mono text-[11px] text-[#64748B]">%</span>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ageChartData}
                  margin={{ top: 20, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD7" vertical={false} />
                  <XAxis
                    dataKey="group"
                    tick={{ fill: '#0B132B', fontSize: 12, fontWeight: 600 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <Tooltip
                    formatter={(value) => [
                      `${value ?? 0}%`,
                      lang === 'mn' ? 'Эзлэх хувь' : 'Share',
                    ]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E2DFD7',
                      fontSize: '12px',
                      borderRadius: '12px',
                    }}
                  />
                  <Bar dataKey="share" fill="#B72429" radius={[6, 6, 0, 0]} maxBarSize={44}>
                    <LabelList
                      dataKey="shareText"
                      position="top"
                      style={{
                        fill: '#0B132B',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 2. Regional Distribution (Horizontal Bar Chart) */}
          <div className="lg:col-span-4 bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
            <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E2DFD7]">
              <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#0B132B]">
                {lang === 'mn' ? 'Бүс нутгийн оролцоо' : 'Regional Distribution'}
              </h3>
              <span className="text-[11px] text-[#64748B]">
                {lang === 'mn' ? 'Оролцогч' : 'Respondents'}
              </span>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={regionalChartData}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 6, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD7" horizontal={false} />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fill: '#475569', fontSize: 11 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={96}
                    tick={{ fill: '#0B132B', fontSize: 11.5, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [
                      formatNumber(Number(value ?? 0), lang),
                      lang === 'mn' ? 'Хүн' : 'Participants',
                    ]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E2DFD7',
                      fontSize: '12px',
                      borderRadius: '12px',
                    }}
                  />
                  <Bar
                    dataKey="participants"
                    fill="#0B132B"
                    radius={[0, 6, 6, 0]}
                    maxBarSize={22}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. Education Statistics (Donut Chart) */}
          <div className="lg:col-span-4 bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
            <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E2DFD7]">
              <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#0B132B]">
                {lang === 'mn' ? 'Боловсролын түвшин' : 'Education Statistics'}
              </h3>
              <span className="font-mono text-[11px] text-[#64748B]">%</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[144px_1fr] gap-4 items-center min-h-[250px] sm:h-[250px]">
              <div className="relative h-[160px] w-[144px] mx-auto">
                {educationTotal === 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 m-auto w-[128px] h-[128px] rounded-full border-[22px] border-[#EAE7DF] pointer-events-none"
                  />
                )}
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={educationChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={64}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {educationChartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [
                        `${value ?? 0}%`,
                        lang === 'mn' ? 'Хувь' : 'Share',
                      ]}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E2DFD7',
                        fontSize: '12px',
                        borderRadius: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2.5">
                {educationChartData.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate text-[#0B132B] font-semibold">
                        {item.name}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-[#0B132B] tabular-nums shrink-0">
                      {item.value}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4. Youth Priorities (Clean Progress Breakdown) */}
          <div className="lg:col-span-6 bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
            <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E2DFD7]">
              <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#0B132B]">
                {lang === 'mn'
                  ? 'Залуучуудын тэргүүлэх чиглэлүүд'
                  : 'Top Youth Policy Priorities'}
              </h3>
              <span className="text-[11px] text-[#64748B]">
                {lang === 'mn' ? 'Дэмжсэн хувь' : 'Support rate'}
              </span>
            </div>
            <div className="space-y-4 pt-1">
              {dataset.youthPriorities.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-[#0B132B]">
                      {item.topic[lang]}
                    </span>
                    <span className="font-bold font-mono tabular-nums text-[#B72429]">
                      {item.percent}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#EAE7DF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B72429] rounded-full transition-all duration-300"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Survey Participation Trends (Gradient Area Chart) */}
          <div className="lg:col-span-6 bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
            <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-[#E2DFD7]">
              <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#0B132B]">
                {lang === 'mn'
                  ? 'Санал асуулгын оролцооны өсөлт (2026)'
                  : 'Survey Participation Trend (2026)'}
              </h3>
              <span className="text-[11px] text-[#64748B]">
                {lang === 'mn' ? 'Сар тутмын өсөлт' : 'Monthly responses'}
              </span>
            </div>
            <div className="h-[235px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={dataset.participationTrends}
                  margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="nyvTrendFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#B72429" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#B72429" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD7" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: '#0B132B', fontSize: 12, fontWeight: 600 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#475569', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [
                      formatNumber(Number(value ?? 0), lang),
                      lang === 'mn' ? 'Оролцогч' : 'Responses',
                    ]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E2DFD7',
                      fontSize: '12px',
                      borderRadius: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="responses"
                    stroke="#B72429"
                    strokeWidth={2.5}
                    fill="url(#nyvTrendFill)"
                    dot={{ r: 4, fill: '#B72429', stroke: '#FFFFFF', strokeWidth: 1.5 }}
                    activeDot={{ r: 6, fill: '#0B132B' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        )}

        {/* Methodology & Limitations Panel */}
        <div
          data-testid="methodology-panel"
          className="mt-8 bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-3xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B132B]">
              {lang === 'mn'
                ? 'АРГА ЗҮЙ БА ХЯЗГААРЛАЛТ · METHODOLOGY & LIMITATIONS'
                : 'METHODOLOGY & LIMITATIONS'}
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {lang === 'mn'
                ? 'Бүх үзүүлэлт нь "NYV судалгаанд оролцогчдын дунд..." гэсэн бодит түүвэрт үндэслэнэ. Сайн дурын нээлттэй оролцоотой тул улсын нийт залуучуудын санамсаргүй түүвэр гэж шууд үзэхгүй бөгөөд 5-аас цөөн хариулттай дэд бүлгийн задралыг нууцлалын үүднээс хаадаг.'
                : 'All figures represent "Among NYV respondents..." rather than a randomized national census sample. Participation is voluntary, and subgroups with fewer than 5 responses are withheld to protect privacy and reliability.'}
            </p>
          </div>
          {onOpenMethodology && (
            <button
              type="button"
              onClick={onOpenMethodology}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF9F6] hover:bg-[#0B132B] border border-[#E2DFD7] hover:border-[#0B132B] text-[#0B132B] hover:text-white text-xs font-bold rounded-xl transition-colors shrink-0 self-start lg:self-center"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {lang === 'mn' ? 'Бүрэн арга зүй унших' : 'Read Full Methodology'}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
