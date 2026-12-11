import React from 'react';
import { ArrowUpRight, Download, Edit3, FileText, Plus } from 'lucide-react';
import type { Language, ReportItem } from '../types/portal';
import { sanitizeSafeUrl } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

interface ReportsSectionProps {
  lang: Language;
  reports: ReportItem[];
  onOpenReport: (report: ReportItem) => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (reportId: string) => void;
}

export const ReportsSection: React.FC<ReportsSectionProps> = ({
  lang,
  reports,
  onOpenReport,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const handleDownloadBrief = (report: ReportItem) => {
    const pagesSuffix = report.pages ? ` (${report.pages} pages)` : '';
    const content = [
      `NYV — SOURCE BRIEF SUMMARY`,
      `Document Code: ${report.code}`,
      `Title: ${report.title[lang]}`,
      `Publisher: ${report.publisher[lang]}`,
      `Published: ${report.publishedAt}${pagesSuffix}`,
      ...(report.sourceUrl ? [`Official Source: ${report.sourceUrl}`] : []),
      ``,
      `SUMMARY`,
      report.summary[lang],
      ``,
      `KEY FINDINGS`,
      ...report.keyFindings.map((f, i) => `${i + 1}. ${f[lang]}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.code.toLowerCase()}-summary.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="section-reports"
      aria-labelledby="heading-reports"
      className="w-full py-12 sm:py-16 nyv-canvas border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn' ? 'СУДАЛГААНЫ САН' : 'PUBLICATION LIBRARY'}
            </div>
            <h2
              id="heading-reports"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-[#0B132B]"
            >
              {lang === 'mn'
                ? 'Тайлан ба бодлогын баримт бичиг'
                : 'Reports & Publications'}
            </h2>
          </div>

          {isAdmin && onAdminAdd && (
            <button
              type="button"
              onClick={onAdminAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === 'mn' ? 'Тайлан нэмэх' : 'Add Report'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reports.map((report, idx) => (
            <article
              key={report.id}
              className="flex flex-col bg-white border border-[#E2DFD7] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#0B132B] transition-colors duration-150 group"
            >
              {/* Cover Image or Bespoke Swiss Monograph Cover */}
              <div className="aspect-[3/4] w-full overflow-hidden border-b border-[#E2DFD7] relative">
                {report.coverImageUrl ? (
                  <>
                    <SafeImage
                      src={report.coverImageUrl}
                      alt={report.title[lang]}
                      fallbackTitle={report.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/95 via-[#0B132B]/40 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <div className="text-[11px] font-mono text-[#D4943A] mb-1">
                        {report.code}
                      </div>
                      <div className="font-serif text-lg font-semibold leading-tight tracking-tight">
                        {report.title[lang]}
                      </div>
                    </div>
                  </>
                ) : (
                  <div
                    className={`relative w-full h-full p-5 flex flex-col justify-between overflow-hidden ${
                      report.accentVariant === 'red'
                        ? 'bg-[#B72429] text-white'
                        : report.accentVariant === 'black'
                        ? 'bg-[#0B132B] text-white'
                        : 'bg-[#EAE7DF] text-[#0B132B]'
                    }`}
                  >
                    {/* Architectural Print Grid Motif */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 240 320"
                      className="absolute inset-0 w-full h-full pointer-events-none opacity-15"
                      fill="none"
                    >
                      {idx % 3 === 1 ? (
                        <>
                          <circle cx="195" cy="95" r="78" stroke="currentColor" strokeWidth="1" />
                          <circle cx="195" cy="95" r="52" stroke="currentColor" strokeWidth="1" />
                          <circle cx="195" cy="95" r="26" stroke="currentColor" strokeWidth="1" />
                          <line x1="0" y1="95" x2="240" y2="95" stroke="currentColor" strokeWidth="0.75" />
                        </>
                      ) : idx % 3 === 2 ? (
                        <>
                          <line x1="40" y1="0" x2="40" y2="320" stroke="currentColor" strokeWidth="0.75" />
                          <line x1="120" y1="0" x2="120" y2="320" stroke="currentColor" strokeWidth="0.75" />
                          <line x1="200" y1="0" x2="200" y2="320" stroke="currentColor" strokeWidth="0.75" />
                          <line x1="0" y1="110" x2="240" y2="110" stroke="currentColor" strokeWidth="0.75" />
                          <rect x="40" y="55" width="160" height="110" stroke="currentColor" strokeWidth="1" />
                        </>
                      ) : (
                        <>
                          <path d="M240 40L80 200M240 90L130 200M240 140L180 200" stroke="currentColor" strokeWidth="1" />
                          <rect x="20" y="56" width="84" height="84" stroke="currentColor" strokeWidth="1" />
                        </>
                      )}
                    </svg>

                    <div className="relative z-10 flex items-center justify-between text-[11px] font-mono opacity-85 border-b border-current/20 pb-2.5">
                      <span>{report.code}</span>
                      <span>{report.publishedAt.slice(0, 4)}</span>
                    </div>

                    <div className="relative z-10 my-auto pt-4">
                      <div
                        className={`w-10 h-[2px] mb-3.5 ${
                          report.accentVariant === 'cream' ? 'bg-[#B72429]' : 'bg-[#D4943A]'
                        }`}
                      />
                      <h3 className="font-serif text-[20px] font-semibold leading-snug">
                        {report.title[lang]}
                      </h3>
                    </div>

                    <div className="relative z-10 text-[11px] font-semibold tracking-wide uppercase opacity-80 pt-2.5 border-t border-current/20">
                      {report.publisher[lang]}
                    </div>
                  </div>
                )}

                {isAdmin && onAdminEdit && (
                  <button
                    type="button"
                    onClick={() => onAdminEdit(report.id)}
                    aria-label="Edit report"
                    className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1 bg-[#0B132B]/90 text-[#D4943A] hover:bg-[#B72429] hover:text-white text-[11px] font-bold rounded-lg transition-colors"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{lang === 'mn' ? 'Засах' : 'Edit'}</span>
                  </button>
                )}
              </div>

              {/* Metadata & Actions */}
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[11px] font-mono text-[#64748B] mb-1.5 tabular-nums">
                  {report.publishedAt}
                  {report.pages
                    ? ` · ${report.pages} ${lang === 'mn' ? 'хуудас' : 'pp.'}`
                    : ` · ${report.code}`}
                </div>

                <h3 className="text-sm font-bold text-[#0B132B] leading-snug mb-2 line-clamp-2">
                  {report.title[lang]}
                </h3>

                <p className="text-xs text-[#475569] leading-relaxed line-clamp-2 mb-4">
                  {report.summary[lang]}
                </p>

                <div className="mt-auto pt-3.5 border-t border-[#E2DFD7] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenReport(report)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#FAF9F6] border border-[#E2DFD7] hover:border-[#0B132B] text-[#0B132B] text-xs font-bold rounded-xl transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#B72429]" />
                    <span>{lang === 'mn' ? 'Унших' : 'Preview'}</span>
                  </button>

                  {sanitizeSafeUrl(report.sourceUrl) ? (
                    <a
                      href={sanitizeSafeUrl(report.sourceUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${lang === 'mn' ? 'Албан ёсны эх сурвалж:' : 'Official source:'} ${report.title[lang]}`}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
                    >
                      <span>{lang === 'mn' ? 'Эх сурвалж' : 'Source'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleDownloadBrief(report)}
                      aria-label={`${lang === 'mn' ? 'Хураангуй татах:' : 'Download brief:'} ${report.title[lang]}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>TXT</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
