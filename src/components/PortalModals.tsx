import React, { useState } from 'react';
import { CheckCircle2, FileText, UserCheck, X } from 'lucide-react';
import type { Language, NewsItem, ReportItem, YouthVoiceOption } from '../types/portal';
import { calculateVoiceDistribution, formatNumber } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  lang: Language;
  article: NewsItem | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  lang,
  article,
  onClose,
}) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="w-full max-w-2xl bg-white border border-[#E6EAF0] rounded-2xl shadow-lg overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between gap-4">
          <div className="text-xs text-white/80">
            <span className="font-bold text-[#FCA5A5]">{article.categoryLabel[lang]}</span>
            <span className="mx-1.5">·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close article'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          <h2
            id="article-modal-title"
            className="text-xl sm:text-2xl font-bold text-black leading-snug"
          >
            {article.title[lang]}
          </h2>

          <div className="text-xs text-[#667085]">
            {article.author[lang]} · {article.readMinutes}{' '}
            {lang === 'mn' ? 'мин унших' : 'min read'}
          </div>

          {article.imageUrl && (
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#E6EAF0]">
              <SafeImage
                src={article.imageUrl}
                alt={article.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p className="text-base font-semibold text-black leading-relaxed">
            {article.summary[lang]}
          </p>

          <div className="space-y-4 text-sm sm:text-[15px] text-[#1D2939] leading-relaxed">
            {article.body.map((para, idx) => (
              <p key={idx}>{para[lang]}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface YouthVoiceModalProps {
  lang: Language;
  isOpen: boolean;
  options: YouthVoiceOption[];
  hasVoted: boolean;
  onVote: (optionId: string) => void;
  onClose: () => void;
}

export const YouthVoiceModal: React.FC<YouthVoiceModalProps> = ({
  lang,
  isOpen,
  options,
  hasVoted,
  onVote,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState<string>(options[0]?.id ?? '');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const distribution = calculateVoiceDistribution(options);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between">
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

        <div className="p-6">
          <p className="text-[15px] font-bold text-black mb-4">
            {lang === 'mn'
              ? 'Таны хувьд Монголын залуучуудын хамгийн чухал асуудал юу вэ?'
              : 'In your view, what is the most urgent priority for Mongolian youth?'}
          </p>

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
                <div className="text-xs font-semibold text-[#B72429]">{error}</div>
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
                  {lang === 'mn' ? 'Санал илгээх' : 'Submit Vote'}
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
  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-xl bg-white border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between">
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

        <div className="p-6 space-y-4">
          <h2 id="report-modal-title" className="text-xl font-bold text-black">
            {report.title[lang]}
          </h2>
          <div className="text-xs text-[#667085]">
            {report.publisher[lang]} · {report.publishedAt} · {report.pages}{' '}
            {lang === 'mn' ? 'хуудас' : 'pages'}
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
        </div>
      </div>
    </div>
  );
};

interface AccountModalProps {
  lang: Language;
  isOpen: boolean;
  userName: string | null;
  onLogin: (name: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  lang,
  isOpen,
  userName,
  onLogin,
  onLogout,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [province, setProvince] = useState('Улаанбаатар');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      setError(
        lang === 'mn' ? 'Нэрээ оруулна уу.' : 'Please enter your name.'
      );
      return;
    }
    setError(null);
    onLogin(nameInput.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div className="w-full max-w-md bg-white border border-[#E6EAF0] rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E6EAF0] flex items-center justify-between">
          <h2 id="account-modal-title" className="text-base font-bold text-black">
            {lang === 'mn' ? 'Иргэний оролцооны бүртгэл' : 'Citizen Portal Account'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#F6EDDC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {userName ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-[#F6EDDC] rounded-xl">
                <UserCheck className="w-6 h-6 text-[#B72429]" />
                <div>
                  <div className="text-sm font-bold text-black">{userName}</div>
                  <div className="text-xs text-[#667085]">
                    {province} · {lang === 'mn' ? 'Баталгаажсан гишүүн' : 'Active Participant'}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="px-4 py-2 border border-[#E6EAF0] text-xs font-bold text-black rounded-full hover:bg-[#F6EDDC]"
                >
                  {lang === 'mn' ? 'Гарах' : 'Sign out'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-black text-white text-xs font-bold rounded-full"
                >
                  {lang === 'mn' ? 'Хаах' : 'Done'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#667085]">
                {lang === 'mn'
                  ? 'Санал асуулга болон хэлэлцүүлэгт оролцогчийн нэрээр нэвтрэх (туршилтын горим).'
                  : 'Sign in with your participant name to track surveys and civic submissions (preview session).'}
              </p>
              {error && (
                <div className="text-xs font-semibold text-[#B72429]">{error}</div>
              )}
              <div>
                <label
                  htmlFor="nyv-user-name"
                  className="block text-xs font-bold text-black mb-1"
                >
                  {lang === 'mn' ? 'Овог, нэр' : 'Full Name'}
                </label>
                <input
                  id="nyv-user-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={lang === 'mn' ? 'Ж.нь: Б. Тэмүүлэн' : 'e.g. Temuulen B.'}
                  className="w-full h-10 px-3.5 text-sm border border-[#E6EAF0] rounded-xl focus:outline-none focus:border-[#B72429]"
                />
              </div>
              <div>
                <label
                  htmlFor="nyv-user-region"
                  className="block text-xs font-bold text-black mb-1"
                >
                  {lang === 'mn' ? 'Аймаг / Хот' : 'Province / City'}
                </label>
                <select
                  id="nyv-user-region"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full h-10 px-3.5 text-sm border border-[#E6EAF0] rounded-xl bg-white focus:outline-none focus:border-[#B72429]"
                >
                  <option value="Улаанбаатар">Улаанбаатар</option>
                  <option value="Дархан-Уул">Дархан-Уул</option>
                  <option value="Орхон">Орхон</option>
                  <option value="Өвөрхангай">Өвөрхангай</option>
                  <option value="Ховд">Ховд</option>
                  <option value="Дорнод">Дорнод</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-[#667085]"
                >
                  {lang === 'mn' ? 'Болих' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#B72429] hover:bg-[#931B1F] text-white text-xs font-bold rounded-full"
                >
                  {lang === 'mn' ? 'Нэвтрэх' : 'Sign in'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface InstitutionalDocModalProps {
  lang: Language;
  docType: 'about' | 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const InstitutionalDocModal: React.FC<InstitutionalDocModalProps> = ({
  lang,
  docType,
  onClose,
}) => {
  if (!docType) return null;

  const content = {
    about: {
      title: lang === 'mn' ? 'Үндэсний Залуучуудын Дуу Хоолой (NYV)' : 'About National Youth Voice (NYV)',
      body:
        lang === 'mn'
          ? 'National Youth Voice (NYV) нь Монгол Улсын 15–34 насны залуучуудын үзэл бодлыг нэгтгэх, шинжлэх ухааны үндэслэлтэй судалгаа болон санал асуулга зохион байгуулах, залуучуудын дуу хоолойг бодлого боловсруулагчдад хүргэх үндэсний иргэний оролцооны платформ юм.'
          : 'National Youth Voice (NYV) is a national civic participation and public opinion portal designed to connect young citizens across Mongolia, conduct policy surveys, visualize youth data, and communicate youth priorities to decision-makers.',
    },
    privacy: {
      title: lang === 'mn' ? 'Нууцлалын бодлого' : 'Privacy Policy',
      body:
        lang === 'mn'
          ? 'NYV платформ нь санал асуулгын хариултыг зөвхөн нэгдсэн статистик дүн шинжилгээний зорилгоор ашигладаг бөгөөд хувь хүний мэдээллийг гуравдагч этгээдэд дамжуулахгүй.'
          : 'NYV processes survey submissions exclusively in aggregated statistical form for public policy research and never shares personal respondent identifiers with third parties.',
    },
    terms: {
      title: lang === 'mn' ? 'Үйлчилгээний нөхцөл' : 'Terms of Use',
      body:
        lang === 'mn'
          ? 'Энэхүү порталд нийтлэгдсэн тайлан, судалгааны эх сурвалжийг эш татахдаа National Youth Voice (NYV) байгууллагын нэрийг дурдана уу.'
          : 'Public reports and datasets published on this portal may be cited for academic and policy use with attribution to National Youth Voice (NYV).',
    },
  }[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inst-doc-title"
    >
      <div className="w-full max-w-lg bg-white border border-[#E6EAF0] rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E6EAF0] flex items-center justify-between">
          <h2 id="inst-doc-title" className="text-base font-bold text-black">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#F6EDDC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-[#1D2939] leading-relaxed">{content.body}</p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-[#B72429]"
            >
              {lang === 'mn' ? 'Ойлголоо' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
