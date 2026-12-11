import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileText, X } from 'lucide-react';
import type {
  Language,
  ReportItem,
  VotingEligibilityResult,
  YouthVoiceOption,
} from '../types/portal';
import { calculateVoiceDistribution, formatNumber, sanitizeSafeUrl } from '../utils/portalLogic';
import { InlineWarningBanner } from './AlertSystem';

interface YouthVoiceModalProps {
  lang: Language;
  isOpen: boolean;
  options: YouthVoiceOption[];
  hasVoted: boolean;
  votingEligibility: VotingEligibilityResult;
  onRequireAuth: (mode?: 'login' | 'register') => void;
  onVote: (optionId: string) => void;
  onClose: () => void;
}

export const YouthVoiceModal: React.FC<YouthVoiceModalProps> = ({
  lang,
  isOpen,
  options,
  hasVoted,
  votingEligibility,
  onRequireAuth,
  onVote,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState<string>(options[0]?.id ?? '');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const distribution = calculateVoiceDistribution(options);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!votingEligibility.allowed) {
      setError(
        votingEligibility.message?.[lang] ??
          (lang === 'mn'
            ? 'Зөвхөн бүртгэлтэй гишүүн санал өгнө.'
            : 'Registered members only.')
      );
      onClose();
      onRequireAuth(
        votingEligibility.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
      );
      return;
    }
    if (!selectedId) {
      setError(
        lang === 'mn' ? 'Сонголт хийнэ үү.' : 'Please select an issue.'
      );
      return;
    }
    setError(null);
    onVote(selectedId);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-4 sm:px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-[#FCA5A5]">
              {lang === 'mn' ? 'ЗАЛУУЧУУДЫН ДУУ ХООЛОЙ' : 'YOUTH VOICE POLL'}
            </div>
            <h2 id="voice-modal-title" className="text-base font-bold text-white">
              {lang === 'mn' ? 'Санал өгөх хэсэг' : 'Cast Your Priority Vote'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-[15px] font-bold text-black">
            {lang === 'mn'
              ? 'Таны хувьд Монголын залуучуудын хамгийн чухал асуудал юу вэ?'
              : 'In your view, what is the most urgent priority for Mongolian youth?'}
          </p>

          {!votingEligibility.allowed && !hasVoted && (
            <InlineWarningBanner
              testId="voice-modal-auth-warning"
              severity="warning"
              title={
                lang === 'mn'
                  ? 'Зөвхөн бүртгэлтэй гишүүн санал өгнө'
                  : 'Registered Member Account Required'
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
                  ? 'Профайл / Баталгаажуулалт'
                  : 'Complete Verification'
              }
              onAction={() => {
                onClose();
                onRequireAuth(
                  votingEligibility.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
                );
              }}
              secondaryActionLabel={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Нэвтрэх'
                    : 'Sign In'
                  : undefined
              }
              onSecondaryAction={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? () => {
                      onClose();
                      onRequireAuth('login');
                    }
                  : undefined
              }
            />
          )}

          {hasVoted ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#B72429]">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {lang === 'mn'
                    ? 'Таны санал бүртгэгдлээ · Нийт дүн'
                    : 'Your vote has been recorded · Current Breakdown'}
                </span>
              </div>
              <div className="space-y-3">
                {distribution.items.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-black">{item.label[lang]}</span>
                      <span className="font-mono font-bold text-black tabular-nums">
                        {item.percentage}% ({formatNumber(item.votes, lang)})
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[#F6EDDC] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-[#B72429] transition-colors"
                >
                  {lang === 'mn' ? 'Хаах' : 'Close'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {error && (
                <div role="alert" className="text-xs font-semibold text-[#B72429]">
                  {error}
                </div>
              )}
              {options.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-colors ${
                    selectedId === opt.id
                      ? 'bg-[#FEF2F2] border-[#B72429] font-bold'
                      : 'bg-white border-[#E2E8F0] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm text-[#0F172A]">
                    <input
                      type="radio"
                      name="youth-voice-option"
                      value={opt.id}
                      checked={selectedId === opt.id}
                      onChange={() => setSelectedId(opt.id)}
                      className="accent-[#B72429] w-4 h-4"
                    />
                    <span>{opt.label[lang]}</span>
                  </span>
                </label>
              ))}
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-[#475569]"
                >
                  {lang === 'mn' ? 'Болих' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#B72429] hover:bg-[#0F172A] text-white text-xs font-bold rounded-xl transition-colors"
                >
                  {votingEligibility.allowed
                    ? lang === 'mn'
                      ? 'Санал илгээх'
                      : 'Submit Vote'
                    : lang === 'mn'
                    ? 'Нэвтэрч санал өгөх'
                    : 'Sign In to Vote'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface ReportModalProps {
  lang: Language;
  report: ReportItem | null;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  lang,
  report,
  onClose,
}) => {
  useEffect(() => {
    if (!report) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [report, onClose]);

  if (!report) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-xl bg-white border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-4 sm:px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FCA5A5]">
            <FileText className="w-4 h-4" />
            <span>{report.code}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close report preview'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto">
          <h2 id="report-modal-title" className="text-xl font-bold text-black">
            {report.title[lang]}
          </h2>
          <div className="text-xs text-[#667085]">
            {report.publisher[lang]} · {report.publishedAt}
            {report.pages
              ? ` · ${report.pages} ${lang === 'mn' ? 'хуудас' : 'pages'}`
              : ''}
          </div>
          <p className="text-sm text-[#1D2939] leading-relaxed">
            {report.summary[lang]}
          </p>
          <div className="border-t border-[#E6EAF0] pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
              {lang === 'mn' ? 'Гол дүгнэлтүүд' : 'Key Findings'}
            </h3>
            <ul className="space-y-2 text-sm text-[#1D2939] list-disc pl-5">
              {report.keyFindings.map((finding, idx) => (
                <li key={idx}>{finding[lang]}</li>
              ))}
            </ul>
          </div>
          {sanitizeSafeUrl(report.sourceUrl) && (
            <div className="pt-3 border-t border-[#E6EAF0] flex items-center justify-between gap-3">
              <span className="text-xs text-[#667085]">
                {report.sourceLabel?.[lang] ?? report.publisher[lang]}
              </span>
              <a
                href={sanitizeSafeUrl(report.sourceUrl)!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
              >
                <span>{lang === 'mn' ? 'Албан ёсны эх сурвалж' : 'Open Official Source'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface InstitutionalDocModalProps {
  lang: Language;
  docType: 'about' | 'methodology' | 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const InstitutionalDocModal: React.FC<InstitutionalDocModalProps> = ({
  lang,
  docType,
  onClose,
}) => {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const docs: Record<
    'about' | 'methodology' | 'privacy' | 'terms',
    { title: string; sections: { heading: string; text: string }[] }
  > = {
    about: {
      title:
        lang === 'mn'
          ? 'NYV гэж юу вэ? (Үндэсний Залуучуудын Дуу Хоолой)'
          : 'What is NYV? (National Youth Voice)',
      sections: [
        {
          heading: lang === 'mn' ? 'Эрхэм зорилго (Mission)' : 'Mission',
          text:
            lang === 'mn'
              ? 'NYV (National Youth Voice) нь Монгол Улсын өнцөг булан бүрээс залуучуудын үзэл бодлыг бүтэцтэй санал асуулга, нээлттэй датагаар цуглуулж, шийдвэр гаргалт болон олон нийтийн хэлэлцүүлэгт ойлгомжтой байдлаар хүргэдэг залуучуудын санаачилгат платформ юм.'
              : 'NYV (National Youth Voice) is a youth-led platform designed to collect, understand, and communicate youth perspectives from across Mongolia through structured consultation and transparent data.',
        },
        {
          heading: lang === 'mn' ? 'Алсын хараа & Зарчим' : 'Vision & Core Loop',
          text:
            lang === 'mn'
              ? 'SPEAK. COLLABORATE. CREATE. IMPACT. — Залуучууд зөвхөн боломж хайгч бус, саналаа илэрхийлж, хамтран ажиллаж, бодит төсөл бүтээж, үр нөлөөгөө датагаар хэмждэг иргэний оролцооны дэд бүтцийг бүтээх.'
              : 'SPEAK. COLLABORATE. CREATE. IMPACT. — Moving young people from fragmented information to structured voice, collaboration, action, and measurable policy insight.',
        },
        {
          heading: lang === 'mn' ? 'Өгөгдлийн хариуцлага' : 'Credible Representation',
          text:
            lang === 'mn'
              ? 'Бид "Монголын бүх залуус ингэж бодож байна" гэж хэтрүүлэн тайлбарлахгүй, харин "NYV судалгаанд оролцогчдын дунд..." гэж бодит түүвэр, арга зүйтэй хамт ил тод мэдээлдэг.'
              : 'We never claim NYV automatically represents all Mongolian youth; we explicitly report findings as "Among NYV respondents..." alongside full methodology and limitations.',
        },
      ],
    },
    methodology: {
      title: lang === 'mn' ? 'Судалгааны арга зүй ба Дата засаглал' : 'Methodology & Data Governance',
      sections: [
        {
          heading: lang === 'mn' ? 'Түүвэрлэлт ба Хязгаарлалт' : 'Sampling & Limitations',
          text:
            lang === 'mn'
              ? 'Зөвхөн бүртгэл баталгаажуулсан гишүүдийн сайн дурын оролцоонд суурилдаг тул үр дүн нь тухайн хугацаанд NYV-ээр санал өгсөн залуучуудын байр суурийг илэрхийлнэ. Төлөөллийн тэнцвэрийг хангахын тулд нас, бүс нутгийн задаргааг хамт харуулдаг.'
              : 'Because participation requires verified member sign-in, results reflect registered respondents on NYV during the collection period rather than a randomized national census.',
        },
        {
          heading: lang === 'mn' ? 'Жижиг бүлгийн хамгаалалт (<5)' : 'Subgroup Protection Threshold',
          text:
            lang === 'mn'
              ? 'Хэрэв аль нэг бүс нутаг эсвэл насны дэд бүлэгт 5-аас цөөн (1–4) хариулт бүртгэгдсэн бол төөрөгдөл төрүүлэх хувь болон хувь хүнийг таних эрсдэлээс сэргийлж задаргааг нууцалдаг.'
              : 'Subgroup percentages with fewer than 5 responses are withheld so tiny sample sizes never mislead readers or compromise respondent privacy.',
        },
        {
          heading: lang === 'mn' ? 'Тэгээс эхэлсэн бодит тоолуур' : 'Zero-Fabricated Statistics',
          text:
            lang === 'mn'
              ? 'Платформ дээрх бүх тоо, график нь хуурамч эсвэл зохиомол өгөгдөлгүй бөгөөд баталгаажсан гишүүдийн санал, судалгааны бүртгэлээс шууд тооцоологдоно.'
              : 'All charts and counters start at 0 and compute dynamically from verified member votes and completed survey submissions.',
        },
      ],
    },
    privacy: {
      title: lang === 'mn' ? 'Нууцлалын бодлого' : 'Privacy Policy',
      sections: [
        {
          heading: lang === 'mn' ? 'Хувийн мэдээллийг нууцлах' : 'No Public Individual Exposure',
          text:
            lang === 'mn'
              ? 'NYV нь санал асуулгын хариултын дэргэд хэрэглэгчийн нэр, имэйл, утасны дугаарыг хэзээ ч нийтэд харуулахгүй. Олон нийтийн аналитик нь зөвхөн нэгтгэсэн (aggregated) хэлбэрээр нийтлэгдэнэ.'
              : 'We never expose respondent names, emails, or individual response histories alongside public survey statistics. All public data is strictly aggregated.',
        },
        {
          heading: lang === 'mn' ? 'Яагаад нас, бүс нутаг асуудаг вэ?' : 'Why Demographics Are Collected',
          text:
            lang === 'mn'
              ? 'Насны бүлэг болон аймаг/дүүргийн мэдээллийг зөвхөн хот, хөдөө болон өсвөр үеийн ялгаатай хэрэгцээг нэгтгэсэн графикаар харуулах зорилгоор ашиглана.'
              : 'Age group, province, and school/status fields are used exclusively to understand regional and generational patterns in aggregated charts.',
        },
      ],
    },
    terms: {
      title: lang === 'mn' ? 'Үйлчилгээний нөхцөл' : 'Terms of Use',
      sections: [
        {
          heading: lang === 'mn' ? 'Эш татах ба Зориулалт' : 'Attribution & Civic Use',
          text:
            lang === 'mn'
              ? 'Энэхүү порталд нийтлэгдсэн тайлан, судалгааны үр дүнг боловсрол, судалгаа, бодлогын хэлэлцүүлэгт ашиглахдаа NYV (National Youth Voice) болон холбогдох түүврийн хязгаарлалтыг хамт эш татна уу.'
              : 'Public datasets and reports on NYV may be cited for educational, civic, and policy purposes with proper attribution and sampling context.',
        },
      ],
    },
  };

  const currentDoc = docs[docType];

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inst-doc-title"
    >
      <div className="w-full max-w-xl bg-white border border-[#E6EAF0] rounded-2xl shadow-lg overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-4 sm:px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between gap-4">
          <h2 id="inst-doc-title" className="text-base font-bold text-white">
            {currentDoc.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto bg-[#FAF9F6]">
          {currentDoc.sections.map((sec, idx) => (
            <div key={idx} className="bg-white border border-[#E2DFD7] rounded-xl p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                {sec.heading}
              </h3>
              <p className="text-sm text-[#1D2939] leading-relaxed">{sec.text}</p>
            </div>
          ))}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#0B132B] text-white text-xs font-bold rounded-xl hover:bg-[#B72429] transition-colors"
            >
              {lang === 'mn' ? 'Ойлголоо' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
