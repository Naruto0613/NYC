import React from 'react';
import { Download, FileText } from 'lucide-react';
import type { Language, ReportItem } from '../types/portal';
import { SafeImage } from './SafeImage';

interface ReportsSectionProps {
  lang: Language;
  reports: ReportItem[];
  onOpenReport: (report: ReportItem) => void;
}

export const ReportsSection: React.FC<ReportsSectionProps> = ({
  lang,
  reports,
  onOpenReport,
}) => {
  const handleDownloadBrief = (report: ReportItem) => {
    const content = [
      `NATIONAL YOUTH VOICE (NYV) — OFFICIAL PUBLICATION BRIEF`,
      `Document Code: ${report.code}`,
      `Title: ${report.title[lang]}`,
      `Publisher: ${report.publisher[lang]}`,
      `Published: ${report.publishedAt} (${report.pages} pages)`,
      ``,
      `SUMMARY`,
      report.summary[lang],
      ``,
      `KEY FINDINGS`,
      ...report.keyFindings.map((f, i) => `${i + 1}. ${f[lang]}`),
      ``,
      `Note: This summary brief is generated from the NYV demonstration publication library.`,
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
      className="w-full py-16 sm:py-20 bg-white"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn' ? 'СУДАЛГААНЫ САН' : 'PUBLICATION LIBRARY'}
            </div>
            <h2
              id="heading-reports"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-black"
            >
              {lang === 'mn'
                ? 'Тайлан ба бодлогын баримт бичиг'
                : 'Reports & Publications'}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reports.map((report, idx) => (
            <article
              key={report.id}
              className="flex flex-col bg-white border border-[#E6EAF0] rounded-xs overflow-hidden hover:border-black hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgba(0,0,0,0.2)] transition-all duration-200 group"
            >
              {/* Cover Image or Bespoke Swiss Monograph Cover */}
              <div className="aspect-[3/4] w-full overflow-hidden border-b border-[#E6EAF0] relative">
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
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <div className="text-[11px] font-mono text-[#F6EDDC] mb-1">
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
                        ? 'bg-black text-white'
                        : 'bg-[#F6EDDC] text-black'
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
                          report.accentVariant === 'cream' ? 'bg-[#B72429]' : 'bg-white'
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
              </div>

              {/* Metadata & Actions */}
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[11px] font-mono text-[#667085] mb-1.5 tabular-nums">
                  {report.publishedAt} · {report.pages} {lang === 'mn' ? 'хуудас' : 'pp.'}
                </div>

                <h3 className="text-sm font-bold text-black leading-snug mb-2 line-clamp-2">
                  {report.title[lang]}
                </h3>

                <p className="text-xs text-[#667085] leading-relaxed line-clamp-3 mb-4">
                  {report.summary[lang]}
                </p>

                <div className="mt-auto pt-3.5 border-t border-[#E6EAF0] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenReport(report)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-[#E6EAF0] hover:border-black text-black text-xs font-bold rounded-xs transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#B72429]" />
                    <span>{lang === 'mn' ? 'Унших' : 'Preview'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadBrief(report)}
                    aria-label={`${lang === 'mn' ? 'Тайлан татах:' : 'Download brief:'} ${report.title[lang]}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-black hover:bg-[#B72429] text-white text-xs font-bold rounded-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
