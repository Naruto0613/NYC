import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe2,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { Language, UniversityInfo } from '../types/portal';
import { estimateUniversityNetCost, sanitizeSafeUrl } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

interface UniversityProfileViewProps {
  lang: Language;
  uni: UniversityInfo;
  onBack: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
}

function formatCurrencyAmount(amount: number, currency: string): string {
  if (currency === 'MNT') {
    return `₮${new Intl.NumberFormat('en-US').format(amount)}`;
  }
  if (currency === 'KRW') {
    return `₩${new Intl.NumberFormat('en-US').format(amount)}`;
  }
  if (currency === 'CNY') {
    return `¥${new Intl.NumberFormat('en-US').format(amount)}`;
  }
  if (currency === 'EUR') {
    return `€${new Intl.NumberFormat('en-US').format(amount)}`;
  }
  return `$${new Intl.NumberFormat('en-US').format(amount)}`;
}

const SCHOLARSHIP_TIERS = [0, 30, 50, 75, 100];

export const UniversityProfileView: React.FC<UniversityProfileViewProps> = ({
  lang,
  uni,
  onBack,
  isSaved = false,
  onToggleSave,
}) => {
  const [admissionsTrack, setAdmissionsTrack] = useState<'undergraduate' | 'language'>(
    'undergraduate'
  );
  const [scholarshipPercent, setScholarshipPercent] = useState<number>(0);
  const [includeDormitory, setIncludeDormitory] = useState<boolean>(true);

  const primaryWindow = uni.admissionWindows[0];
  const initialLetter = uni.name.en.trim().charAt(0).toUpperCase();
  const netCost = estimateUniversityNetCost(uni, scholarshipPercent, includeDormitory);

  const jumpSections = [
    {
      id: 'uni-abroad',
      label: lang === 'mn' ? '01. Гадаадаас өргөдөл' : '01. Applying from Abroad',
    },
    {
      id: 'uni-requirements',
      label: lang === 'mn' ? '02. Шалгуур ба Шалгалт' : '02. Entry Requirements',
    },
    {
      id: 'uni-afford',
      label: lang === 'mn' ? '03. Зардал ба Тэтгэлэг' : '03. Costs & Scholarships',
    },
    {
      id: 'uni-glance',
      label: lang === 'mn' ? '04. Хөтөлбөр ба Тоон үзүүлэлт' : '04. Programs & At a Glance',
    },
  ];

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      data-testid={`expanded-uni-card-${uni.id}`}
      className="bg-white border border-[#E2DFD7] rounded-2xl overflow-hidden shadow-sm"
    >
      {/* Top Breadcrumb Bar */}
      <div className="px-5 sm:px-8 py-4 bg-[#FAF9F6] border-b border-[#E2DFD7] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#0B132B] hover:text-[#B72429] transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'mn' ? 'Их сургуулийн жагсаалт руу буцах' : 'Back to Universities'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <span className="font-mono font-bold text-[#B72429] tabular-nums">
            #{String(uni.rank).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{uni.city[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{uni.type[lang]}</span>
        </div>
      </div>

      {/* NYV Architectural University Hero Dossier */}
      <div className="p-4 sm:p-8 border-b border-[#1E293B] bg-[#0B132B] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Campus Showcase Photo + University Identity */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-5 aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#131C38]">
              <SafeImage
                src={
                  uni.imageUrl ??
                  '/src/assets/images/uni_campus_usa_1796842695859.jpg'
                }
                alt={`${uni.name[lang]} campus`}
                fallbackTitle={uni.name[lang]}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 flex items-start gap-3.5 min-w-0">
              <div
                aria-hidden="true"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#D4943A] text-[#0B132B] font-serif text-xl sm:text-2xl font-bold flex items-center justify-center shrink-0"
              >
                {initialLetter}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/75 mb-1.5">
                  <span className="font-semibold text-[#D4943A]">{uni.city[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{uni.language[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {lang === 'mn' ? `Байгуулагдсан: ${uni.foundedYear}` : `Est. ${uni.foundedYear}`}
                  </span>
                </div>

                <h3 className="font-serif text-[22px] sm:text-[26px] font-semibold leading-tight text-white text-balance">
                  {uni.name[lang]}
                </h3>

                {uni.nativeName && (
                  <div className="text-sm font-medium text-white/70 mt-1">{uni.nativeName}</div>
                )}

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed mt-3">
                  {uni.overview[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Application Status & Action Box */}
          <div className="lg:col-span-4 bg-[#FAF9F6] text-[#0B132B] border border-[#E2DFD7] rounded-2xl p-5 space-y-3.5">
            {primaryWindow && (
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#B72429]">
                    {primaryWindow.status === 'open' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {primaryWindow.status === 'open'
                        ? lang === 'mn'
                          ? 'Өргөдөл нээлттэй'
                          : 'Admissions Open'
                        : lang === 'mn'
                        ? 'Удахгүй нээгдэнэ'
                        : 'Upcoming Intake'}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {primaryWindow.term[lang]}
                  </span>
                </div>

                <div className="text-sm font-bold text-[#0B132B] tabular-nums">
                  {primaryWindow.openingDate[lang]} — {primaryWindow.deadline[lang]}
                </div>
                <div className="text-xs text-[#64748B] mt-1 tabular-nums">
                  {lang === 'mn' ? 'Хариу гарах:' : 'Decision:'} {primaryWindow.resultDate[lang]}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-[#E2DFD7] flex items-center justify-between text-xs">
              <span className="text-[#475569]">
                {lang === 'mn' ? 'Бүртгэлийн хураамж' : 'Application Fee'}
              </span>
              <span className="font-mono font-bold text-[#0B132B] tabular-nums">
                {formatCurrencyAmount(uni.applicationFee, uni.currency)}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {sanitizeSafeUrl(uni.websiteUrl) && (
                <a
                  href={sanitizeSafeUrl(uni.websiteUrl)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'mn' ? 'Албан ёсны элсэлтийн сайт' : 'Official Admissions Portal'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}

              {onToggleSave && (
                <button
                  type="button"
                  onClick={onToggleSave}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-bold rounded-xl border transition-colors whitespace-nowrap ${
                    isSaved
                      ? 'bg-[#FEF2F2] border-[#B72429] text-[#B72429]'
                      : 'bg-white border-[#E2DFD7] hover:border-[#0B132B] text-[#0B132B]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{lang === 'mn' ? 'Миний жагсаалтад хадгалсан' : 'Saved to Profile'}</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5 shrink-0" />
                      <span>{lang === 'mn' ? 'Сургууль хадгалах' : 'Save University'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Key Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px border-b border-[#E2DFD7] bg-[#E2DFD7]">
        <div className="p-4 sm:p-5 bg-[#FAF9F6]">
          <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
            {lang === 'mn' ? 'Тэнцэх хувь' : 'Acceptance Rate'}
          </div>
          <div className="font-mono text-lg sm:text-xl font-bold text-[#B72429] tabular-nums">
            {uni.acceptanceRate}
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-[#FAF9F6]">
          <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
            {lang === 'mn' ? 'Жилийн нийт зардал (Тооцоо)' : 'Est. Annual Total Cost'}
          </div>
          <div className="font-mono text-lg sm:text-xl font-bold text-[#0B132B] tabular-nums">
            {formatCurrencyAmount(uni.estimatedAnnualCost, uni.currency)}
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-[#FAF9F6]">
          <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
            {lang === 'mn' ? 'Дүнгийн босго (Min GPA)' : 'Minimum GPA'}
          </div>
          <div className="font-mono text-lg sm:text-xl font-bold text-[#0B132B] tabular-nums">
            {uni.minGpa}
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-[#FAF9F6]">
          <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
            {lang === 'mn' ? 'Хэлний шаардлага' : 'Language Threshold'}
          </div>
          <div className="font-mono text-base sm:text-lg font-bold text-[#0B132B] tabular-nums truncate">
            {uni.nativeLangExam
              ? uni.nativeLangExam[lang].split('(')[0].trim()
              : `IELTS ${uni.ieltsMin}`}
          </div>
        </div>
      </div>

      {/* Section Jump Bar */}
      <nav
        aria-label={lang === 'mn' ? 'Сургуулийн мэдээллийн хэсгүүд' : 'Profile sections'}
        className="px-5 sm:px-8 py-3 border-b border-[#E2DFD7] bg-white flex items-center gap-5 overflow-x-auto no-scrollbar"
      >
        {jumpSections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToSection(sec.id)}
            className="text-xs font-semibold text-[#475569] hover:text-[#B72429] whitespace-nowrap shrink-0 transition-colors"
          >
            {sec.label}
          </button>
        ))}
      </nav>

      {/* Main Dossier Body */}
      <div className="p-6 sm:p-8 space-y-10">
        {/* SECTION 01: APPLYING FROM ABROAD */}
        <section id="uni-abroad" className="scroll-mt-24">
          <div className="flex items-center gap-2 mb-4">
            <Globe2 className="w-4 h-4 text-[#B72429]" />
            <h4 className="font-serif text-xl font-semibold text-[#0B132B]">
              {lang === 'mn'
                ? 'Гадаадаас өргөдөл гаргах мэдээлэл'
                : 'Applying from Abroad'}
            </h4>
          </div>

          <dl className="divide-y divide-[#E2DFD7] border border-[#E2DFD7] rounded-2xl overflow-hidden">
            {/* Application Windows */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 bg-white">
              <dt className="md:col-span-4 text-xs font-bold text-[#64748B] flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                <span>{lang === 'mn' ? 'Элсэлтийн хугацаа' : 'Application Windows'}</span>
              </dt>
              <dd className="md:col-span-8 space-y-2.5">
                {uni.admissionWindows.map((win, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs pb-2 border-b border-[#E2DFD7]/60 last:border-b-0 last:pb-0"
                  >
                    <span className="font-bold text-[#0B132B]">{win.term[lang]}</span>
                    <div className="flex flex-wrap items-center gap-3 text-[#475569] tabular-nums">
                      <span>
                        {win.openingDate[lang]} → {win.deadline[lang]}
                      </span>
                      <span
                        className={`font-semibold ${
                          win.status === 'open' ? 'text-[#B72429]' : 'text-[#0B132B]'
                        }`}
                      >
                        {win.status === 'open'
                          ? lang === 'mn'
                            ? 'Нээлттэй'
                            : 'Open'
                          : lang === 'mn'
                          ? 'Төлөвлөгдсөн'
                          : 'Upcoming'}
                      </span>
                    </div>
                  </div>
                ))}
              </dd>
            </div>

            {/* Language Needed */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 bg-white">
              <dt className="md:col-span-4 text-xs font-bold text-[#64748B] flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                <span>{lang === 'mn' ? 'Хэлний шаардлага' : 'Language Needed'}</span>
              </dt>
              <dd className="md:col-span-8 space-y-1.5 text-xs text-[#0B132B]">
                {uni.languageTracks.map((lt) => (
                  <div key={lt.track} className="flex flex-wrap gap-1.5">
                    <span className="font-bold text-[#0B132B]">{lt.track}:</span>
                    <span className="text-[#475569]">{lt.requirement[lang]}</span>
                  </div>
                ))}
              </dd>
            </div>

            {/* Required Documents Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 bg-white">
              <dt className="md:col-span-4 text-xs font-bold text-[#64748B] flex items-center gap-2">
                <FileCheck2 className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                <span>{lang === 'mn' ? 'Бүрдүүлэх бичиг баримт' : 'Required Documents'}</span>
              </dt>
              <dd className="md:col-span-8">
                <ol className="space-y-2 text-xs text-[#0B132B]">
                  {uni.requiredDocuments.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="font-mono font-bold text-[#B72429] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>
                        {doc.label[lang]}
                        {doc.apostille && (
                          <span className="text-[#B72429] font-semibold">
                            {' '}
                            · {lang === 'mn' ? 'Апостиль / Баталгаажуулалт' : 'Apostille required'}
                          </span>
                        )}
                        {doc.conditional && (
                          <span className="text-[#64748B]">
                            {' '}
                            · {lang === 'mn' ? 'Нөхцөлт' : 'If applicable'}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </dd>
            </div>

            {/* Submission Method */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 bg-white">
              <dt className="md:col-span-4 text-xs font-bold text-[#64748B]">
                {lang === 'mn' ? 'Материал илгээх хэлбэр' : 'Document Submission'}
              </dt>
              <dd className="md:col-span-8 text-xs font-medium text-[#0B132B]">
                {uni.submissionMethods[lang]}
              </dd>
            </div>

            {/* Bank Balance Requirement */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 bg-white">
              <dt className="md:col-span-4 text-xs font-bold text-[#64748B] flex items-center gap-2">
                <Landmark className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                <span>{lang === 'mn' ? 'Банкны баталгаа' : 'Bank Balance Requirement'}</span>
              </dt>
              <dd className="md:col-span-8 text-xs font-semibold text-[#0B132B]">
                {uni.bankBalanceRequirement[lang]}
              </dd>
            </div>

            {/* Accreditation */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 bg-white">
              <dt className="md:col-span-4 text-xs font-bold text-[#64748B] flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                <span>{lang === 'mn' ? 'Магадлан итгэмжлэл' : 'Quality Accreditation'}</span>
              </dt>
              <dd className="md:col-span-8 text-xs font-medium text-[#0B132B]">
                {uni.accreditation[lang]}
              </dd>
            </div>
          </dl>
        </section>

        {/* SECTION 02: ACADEMIC & EXAM REQUIREMENTS */}
        <section id="uni-requirements" className="scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#B72429]" />
              <h4 className="font-serif text-xl font-semibold text-[#0B132B]">
                {lang === 'mn'
                  ? 'Элсэлтийн оноо ба хичээлийн шаардлага'
                  : 'Academic & Test Requirements'}
              </h4>
            </div>

            <div className="inline-flex flex-wrap items-center p-1 bg-[#F3F1EC] border border-[#E2DFD7] rounded-xl max-w-full">
              <button
                type="button"
                onClick={() => setAdmissionsTrack('undergraduate')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                  admissionsTrack === 'undergraduate'
                    ? 'bg-[#0B132B] text-white'
                    : 'text-[#475569] hover:text-[#0B132B]'
                }`}
              >
                {lang === 'mn' ? 'Үндсэн анги (Бакалавр)' : 'Undergraduate'}
              </button>
              <button
                type="button"
                onClick={() => setAdmissionsTrack('language')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                  admissionsTrack === 'language'
                    ? 'bg-[#0B132B] text-white'
                    : 'text-[#475569] hover:text-[#0B132B]'
                }`}
              >
                {lang === 'mn' ? 'Хэлний бэлтгэл / Суурь' : 'Language / Prep Track'}
              </button>
            </div>
          </div>

          {admissionsTrack === 'undergraduate' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border border-[#E2DFD7] rounded-xl p-4 bg-[#FAF9F6]">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
                  {lang === 'mn' ? 'Голч дүн (Min GPA)' : 'Minimum GPA'}
                </div>
                <div className="font-mono text-base font-bold text-[#0B132B] tabular-nums">
                  {uni.minGpa}
                </div>
              </div>

              <div className="border border-[#E2DFD7] rounded-xl p-4 bg-[#FAF9F6]">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
                  IELTS / TOEFL
                </div>
                <div className="font-mono text-base font-bold text-[#0B132B] tabular-nums">
                  IELTS {uni.ieltsMin} · TOEFL {uni.toeflMin}
                </div>
              </div>

              <div className="border border-[#E2DFD7] rounded-xl p-4 sm:col-span-2 bg-[#FAF9F6]">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
                  {lang === 'mn' ? 'Стандарт / Улсын шалгалт' : 'Entrance / Standardized Exam'}
                </div>
                <div className="text-xs font-bold text-[#0B132B] leading-snug">
                  {uni.satOrExamMin[lang]}
                </div>
              </div>

              <div className="border border-[#E2DFD7] rounded-xl p-4 sm:col-span-2 lg:col-span-4 bg-white">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#B72429] mb-1">
                  {lang === 'mn'
                    ? 'Шаардагдах суурь хичээлүүд'
                    : 'Required High School Subjects'}
                </div>
                <p className="text-sm font-medium text-[#0B132B]">{uni.requiredSubjects[lang]}</p>
              </div>
            </div>
          ) : (
            <div className="border border-[#E2DFD7] rounded-2xl p-5 bg-[#FAF9F6] space-y-2.5 text-sm">
              <div className="font-bold text-[#0B132B]">
                {lang === 'mn'
                  ? 'Хэлний бэлтгэл болон нөхцөлт элсэлтийн чиглэл'
                  : 'Language Institute & Conditional Pathway'}
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {lang === 'mn'
                  ? 'Хэрэв үндсэн ангийн TOPIK / HSK / TestDaF эсвэл IELTS оноо хүрэхгүй бол их сургуулийн харьяа хэлний төвөөр 6–12 сар суралцаад үндсэн ангид дэвших боломжтой. Бүрэн дунд боловсролын гэрчилгээ (Аттестат) болон банкны баталгаа шаардана.'
                  : 'Applicants who do not yet meet direct degree language scores may enroll in a 6–12 month university language preparation or foundation track before transitioning to undergraduate studies.'}
              </p>
              <div className="text-xs font-semibold text-[#0B132B] pt-1">
                {lang === 'mn' ? 'Анхан шатны шаардлага:' : 'Base Requirement:'} {uni.requirements[lang]}
              </div>
            </div>
          )}
        </section>

        {/* SECTION 03: ANNUAL COST BREAKDOWN, INTERACTIVE ESTIMATOR & SCHOLARSHIPS */}
        <section id="uni-afford" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#B72429]" />
            <h4 className="font-serif text-xl font-semibold text-[#0B132B]">
              {lang === 'mn'
                ? 'Жилийн зардлын задаргаа, Тооцоолуур ба Тэтгэлэг'
                : 'Annual Cost Breakdown, Calculator & Scholarships'}
            </h4>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* BNX-Style Annual Cost Table */}
            <div className="lg:col-span-6 border border-[#E2DFD7] rounded-2xl overflow-hidden bg-white">
              <div className="px-5 py-3.5 bg-[#FAF9F6] border-b border-[#E2DFD7] flex items-center justify-between text-xs font-bold text-[#0B132B]">
                <span>{lang === 'mn' ? 'Зардлын ангилал (1 жил)' : 'Annual Cost Item'}</span>
                <span className="font-mono text-[#B72429]">{uni.currency}</span>
              </div>
              <dl className="divide-y divide-[#E2DFD7] text-xs">
                <div className="px-5 py-3 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Сургалтын төлбөр (Tuition)' : 'Annual Tuition Fee'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {formatCurrencyAmount(uni.tuitionFeeAnnual, uni.currency)}
                  </dd>
                </div>
                <div className="px-5 py-3 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Дотуур байр (Dormitory)' : 'Dormitory / Housing'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {formatCurrencyAmount(uni.dormitoryFeeAnnual, uni.currency)}
                  </dd>
                </div>
                <div className="px-5 py-3 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Амьжиргааны зардал (Living)' : 'Living Expenses'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {formatCurrencyAmount(uni.livingCostAnnual, uni.currency)}
                  </dd>
                </div>
                <div className="px-5 py-3 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Эрүүл мэндийн даатгал' : 'Health Insurance'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {formatCurrencyAmount(uni.healthInsuranceAnnual, uni.currency)}
                  </dd>
                </div>
                <div className="px-5 py-3 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Өргөдлийн хураамж' : 'Application Fee'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {formatCurrencyAmount(uni.applicationFee, uni.currency)}
                  </dd>
                </div>
                <div className="px-5 py-3.5 bg-[#FAF9F6] flex items-center justify-between">
                  <dt className="font-bold text-[#0B132B]">
                    {lang === 'mn' ? 'Жилийн нийт тооцоолсон зардал' : 'Estimated Annual Total'}
                  </dt>
                  <dd className="font-mono text-sm font-bold text-[#B72429] tabular-nums">
                    {formatCurrencyAmount(uni.estimatedAnnualCost, uni.currency)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Scholarships Panel */}
            <div className="lg:col-span-6 border border-[#E2DFD7] rounded-2xl p-5 flex flex-col justify-between gap-4 bg-[#FAF9F6]">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#B72429]">
                  <Award className="w-4 h-4" />
                  <span>{lang === 'mn' ? 'Тэтгэлгийн боломжууд' : 'Scholarships & Aid'}</span>
                </div>

                <p className="text-sm font-medium text-[#0B132B] leading-relaxed">
                  {uni.scholarships[lang]}
                </p>

                <div className="space-y-3 pt-2 border-t border-[#E2DFD7]">
                  {uni.scholarshipDetails.map((s, idx) => (
                    <div key={idx} className="text-xs">
                      <div className="font-bold text-[#0B132B]">{s.title[lang]}</div>
                      <div className="text-[#475569] mt-0.5">{s.coverage[lang]}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-[11px] text-[#64748B] pt-3 border-t border-[#E2DFD7]">
                {lang === 'mn'
                  ? 'Анхаар: Дотуур байр болон амьжиргааны зардал нь тухайн улсын баримжаалсан жишиг дүн бөгөөд тэтгэлэг аваагүй үндсэн зардлыг харуулна. Бодит төлбөрийг албан ёсны сайтаас шалгана уу.'
                  : 'Reference note: Living and dormitory baselines reflect country-level sticker estimates before scholarships; verify exact current fees on the official admissions portal.'}
              </div>
            </div>
          </div>

          {/* Interactive Net Cost & Scholarship Calculator */}
          <div className="bg-[#0B132B] text-white rounded-2xl p-5 sm:p-6 border border-[#1E293B]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D4943A]">
                  <Calculator className="w-4 h-4" />
                  <span>
                    {lang === 'mn'
                      ? 'ТЭТГЭЛГИЙН ХӨНГӨЛӨЛТ БА ЦЭВЭР ЗАРДЛЫН ТООЦООЛУУР'
                      : 'INTERACTIVE SCHOLARSHIP & NET COST CALCULATOR'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-white/75 mr-1">
                    {lang === 'mn' ? 'Төлбөрийн тэтгэлэг:' : 'Tuition Waiver:'}
                  </span>
                  {SCHOLARSHIP_TIERS.map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setScholarshipPercent(pct)}
                      className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg transition-colors tabular-nums ${
                        scholarshipPercent === pct
                          ? 'bg-[#D4943A] text-[#0B132B]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs text-white/85 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeDormitory}
                      onChange={(e) => setIncludeDormitory(e.target.checked)}
                      className="rounded border-white/30 accent-[#D4943A]"
                    />
                    <span>
                      {lang === 'mn'
                        ? 'Их сургуулийн дотуур байр багтаах'
                        : 'Include campus dormitory fee'}
                    </span>
                  </label>
                </div>
              </div>

              <div className="lg:w-72 bg-white/5 border border-white/15 rounded-xl p-4 space-y-1.5 shrink-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                  {lang === 'mn' ? 'Төлөх жилийн тооцоо' : 'Estimated Net Annual Cost'}
                </div>
                <div className="font-mono text-2xl font-extrabold text-[#D4943A] tabular-nums">
                  {formatCurrencyAmount(netCost.annualLocalTotal, uni.currency)}
                </div>
                <div className="text-xs font-mono text-white/80 tabular-nums">
                  ≈ {netCost.annualMntApproxMillion} {lang === 'mn' ? 'сая ₮ / жил' : 'M MNT / yr'}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: TOP PROGRAMS & AT A GLANCE */}
        <section id="uni-glance" className="scroll-mt-24">
          <div className="mb-4">
            <h4 className="font-serif text-xl font-semibold text-[#0B132B]">
              {lang === 'mn'
                ? 'Тэргүүлэх хөтөлбөрүүд ба Тоон үзүүлэлт'
                : 'Top Programs & University Facts'}
            </h4>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 border border-[#E2DFD7] rounded-2xl p-5 bg-white">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-[#B72429] mb-3">
                {lang === 'mn' ? 'Эрэлттэй мэргэжил, хөтөлбөрүүд' : 'Featured Majors & Programs'}
              </div>
              <ul className="divide-y divide-[#E2DFD7] text-sm">
                {uni.topPrograms.map((program, idx) => (
                  <li key={program} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-medium text-[#0B132B]">{program}</span>
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 border border-[#E2DFD7] rounded-2xl p-5 bg-white">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-[#64748B] mb-3">
                {lang === 'mn' ? 'Сургуулийн нэгдсэн үзүүлэлт' : 'At a Glance'}
              </div>
              <dl className="divide-y divide-[#E2DFD7] text-xs">
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Нийт оюутны тоо (Бакалавр)' : 'Undergraduate Students'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {uni.undergraduateCount}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Олон улсын оюутны эзлэх хувь' : 'International Student Share'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {uni.internationalShare}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Төгсөлтийн амжилт' : 'Graduation Rate'}
                  </dt>
                  <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
                    {uni.graduationRate}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#475569]">
                    {lang === 'mn' ? 'Өргөдлийн хугацаа (Ерөнхий)' : 'General Deadlines'}
                  </dt>
                  <dd className="font-semibold text-[#0B132B] text-right">{uni.deadline[lang]}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
