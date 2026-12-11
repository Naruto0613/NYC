import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  Language,
  SurveyItem,
  SurveyQuestion,
  VotingEligibilityResult,
} from '../types/portal';
import { validateSurveyAnswers } from '../utils/portalLogic';
import { InlineWarningBanner } from './AlertSystem';
import { SurveyCard } from './SurveyCard';

interface SurveysSectionProps {
  lang: Language;
  surveys: SurveyItem[];
  activeSurveyModal: SurveyItem | null;
  votingEligibility: VotingEligibilityResult;
  onRequireAuth: (mode?: 'login' | 'register') => void;
  onNotifyBlocked?: () => void;
  onOpenSurvey: (survey: SurveyItem) => void;
  onCloseSurvey: () => void;
  onSubmitSurvey: (surveyId: string) => void;
  onExploreYouthData?: () => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (surveyId: string) => void;
}

type ModalPhase = 'intro' | 'questions' | 'thankyou';

export const SurveysSection: React.FC<SurveysSectionProps> = ({
  lang,
  surveys,
  activeSurveyModal,
  votingEligibility,
  onRequireAuth,
  onNotifyBlocked,
  onOpenSurvey,
  onCloseSurvey,
  onSubmitSurvey,
  onExploreYouthData,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'closing_soon' | 'completed'>('all');

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [modalPhase, setModalPhase] = useState<ModalPhase>('intro');
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!activeSurveyModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseSurvey();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSurveyModal, onCloseSurvey]);

  const filteredSurveys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return surveys.filter((s) => {
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.title.mn.toLowerCase().includes(q) ||
        s.title.en.toLowerCase().includes(q) ||
        s.description.mn.toLowerCase().includes(q) ||
        s.description.en.toLowerCase().includes(q) ||
        (s.category?.mn.toLowerCase().includes(q) ?? false) ||
        (s.category?.en.toLowerCase().includes(q) ?? false)
      );
    });
  }, [surveys, searchQuery, statusFilter]);

  const handleOpen = (survey: SurveyItem) => {
    if (survey.status !== 'completed' && !votingEligibility.allowed) {
      if (onNotifyBlocked) {
        onNotifyBlocked();
      } else {
        onRequireAuth(
          votingEligibility.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
        );
      }
      return;
    }
    setAnswers({});
    setErrorMsg(null);
    setSubmittedId(null);
    setStepIndex(0);
    setModalPhase(survey.status === 'completed' ? 'thankyou' : 'intro');
    onOpenSurvey(survey);
  };

  const toggleMultipleOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => {
      const current = (prev[questionId] ?? '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const next = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      return {
        ...prev,
        [questionId]: next.join(','),
      };
    });
  };

  const handleNextStep = (currentQuestion: SurveyQuestion) => {
    const check = validateSurveyAnswers([currentQuestion], answers);
    if (!check.valid) {
      setErrorMsg(
        lang === 'mn'
          ? 'Дараагийн алхам руу шилжихийн өмнө энэ заавал асуултад хариулна уу.'
          : 'Please answer this required question before continuing.'
      );
      return;
    }
    setErrorMsg(null);
    setStepIndex((prev) => prev + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSurveyModal) return;
    if (!votingEligibility.allowed) {
      setErrorMsg(
        votingEligibility.message?.[lang] ??
          (lang === 'mn'
            ? 'Зөвхөн бүртгэлтэй гишүүн санал өгнө.'
            : 'Registered members only.')
      );
      return;
    }

    const check = validateSurveyAnswers(activeSurveyModal.questions, answers);
    if (!check.valid) {
      setErrorMsg(
        lang === 'mn'
          ? 'Заавал бөглөх шаардлагатай бүх асуултад хариулна уу.'
          : 'Please answer all required questions before submitting.'
      );
      return;
    }

    setErrorMsg(null);
    onSubmitSurvey(activeSurveyModal.id);
    setSubmittedId(activeSurveyModal.id);
    setModalPhase('thankyou');
  };

  const currentQuestions = activeSurveyModal?.questions ?? [];
  const activeQuestion = currentQuestions[stepIndex];
  const progressPercent =
    currentQuestions.length > 0
      ? Math.round(((stepIndex + 1) / currentQuestions.length) * 100)
      : 100;

  return (
    <section
      id="section-surveys"
      aria-labelledby="heading-surveys"
      className="w-full py-12 sm:py-16 nyv-canvas border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="max-w-xl">
            <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn' ? 'NYV САНАЛ АСУУЛГА · SPEAK' : 'NYV CONSULTATIONS · SPEAK'}
            </div>
            <h2
              id="heading-surveys"
              className="font-serif text-[26px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-[#0B132B] mb-1.5"
            >
              {lang === 'mn'
                ? 'Залуучуудын санал асуулга'
                : 'Youth Surveys & Public Opinion'}
            </h2>
            <p className="text-sm text-[#475569]">
              {lang === 'mn'
                ? 'Богино, ойлгомжтой санал асуулгаар өөрийн бодит дуу хоолойг хүргээрэй.'
                : 'Accessible, transparent surveys capturing real youth priorities across Mongolia.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {isAdmin && onAdminAdd && (
              <button
                type="button"
                onClick={onAdminAdd}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Санал асуулга бүтээх' : 'Create Survey'}</span>
              </button>
            )}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#E2DFD7] rounded-xl text-xs font-semibold text-[#475569] tabular-nums">
              <span>{lang === 'mn' ? 'Нийт:' : 'Active:'}</span>
              <span className="font-mono font-bold text-[#B72429]">{surveys.length}</span>
            </div>
          </div>
        </div>

        {/* Search & Status Filter Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'mn'
                  ? 'Санал асуулга хайх (боловсрол, ажил...)'
                  : 'Search surveys by topic...'
              }
              className="w-full h-10 pl-10 pr-3.5 text-xs sm:text-sm bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', mn: 'Бүгд', en: 'All' },
                { key: 'open', mn: 'Нээлттэй', en: 'Open' },
                { key: 'closing_soon', mn: 'Дуусах дөхсөн', en: 'Closing Soon' },
                { key: 'completed', mn: 'Оролцсон', en: 'Completed' },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
                    active
                      ? 'bg-[#0B132B] text-white border-[#0B132B]'
                      : 'bg-white text-[#475569] border-[#E2DFD7] hover:border-[#0B132B]'
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
            {(searchQuery.trim() !== '' || statusFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#B72429] bg-white border border-[#FECACA] rounded-lg hover:bg-[#FEF2F2]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'mn' ? 'Цэвэрлэх' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Member-Only Notice + Surveys Grid OR Empty State */}
        {!votingEligibility.allowed && (
          <div className="mb-6">
            <InlineWarningBanner
              testId="surveys-auth-warning"
              severity="warning"
              title={
                lang === 'mn'
                  ? 'Судалгаанд зөвхөн бүртгэлтэй гишүүн оролцоно'
                  : 'Verified Member Account Required for Surveys'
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
                  ? 'Баталгаажуулах'
                  : 'Complete Verification'
              }
              onAction={() =>
                onRequireAuth(
                  votingEligibility.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
                )
              }
              secondaryActionLabel={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Нэвтрэх'
                    : 'Sign In'
                  : undefined
              }
              onSecondaryAction={
                votingEligibility.reason === 'UNAUTHENTICATED'
                  ? () => onRequireAuth('login')
                  : undefined
              }
            />
          </div>
        )}

        {filteredSurveys.length === 0 ? (
          <div
            data-testid="surveys-empty-state"
            className="bg-white border border-[#E2DFD7] rounded-2xl p-10 text-center space-y-3"
          >
            <ClipboardList className="w-9 h-9 text-[#EA580C] mx-auto" />
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#EA580C]">
              {lang === 'mn' ? 'ИДЭВХТЭЙ САНАЛ АСУУЛГА ОЛДСОНГҮЙ' : 'NO ACTIVE SURVEYS'}
            </div>
            <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              {surveys.length === 0
                ? lang === 'mn'
                  ? 'Одоогоор нээлттэй санал асуулга алга. Шинэ зөвлөлдөх судалгаа нэмэгдмэгц энд харагдана.'
                  : 'New youth consultations will appear here once published.'
                : lang === 'mn'
                ? 'Таны хайлт эсвэл төлөвийн шүүлтүүрт тохирох санал асуулга алга байна.'
                : 'No surveys match your current search or status filter.'}
            </p>
            {(searchQuery.trim() !== '' || statusFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B132B] text-white text-xs font-bold rounded-xl hover:bg-[#B72429] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Бүх санал асуулга харах' : 'Show all surveys'}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSurveys.map((survey) => (
              <SurveyCard
                key={survey.id}
                lang={lang}
                survey={survey}
                onParticipate={handleOpen}
                isAdmin={isAdmin}
                onAdminEdit={onAdminEdit}
              />
            ))}
          </div>
        )}
      </div>

      {/* Interactive Multi-Step Survey Participation Modal */}
      {activeSurveyModal && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseSurvey();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-2.5 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="survey-modal-title"
        >
          <div className="w-full max-w-xl bg-white border border-[#E2DFD7] rounded-2xl shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#0B132B] text-white flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#D4943A] mb-1">
                  {activeSurveyModal.targetAudience[lang]} · {activeSurveyModal.closingDate}
                  {activeSurveyModal.estimatedMinutes
                    ? ` · ~${activeSurveyModal.estimatedMinutes} ${lang === 'mn' ? 'мин' : 'min'}`
                    : ''}
                </div>
                <h3
                  id="survey-modal-title"
                  className="text-base sm:text-lg font-bold text-white leading-snug"
                >
                  {activeSurveyModal.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseSurvey}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close survey modal'}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#FAF9F6]">
              {modalPhase === 'thankyou' ||
              submittedId === activeSurveyModal.id ||
              activeSurveyModal.status === 'completed' ? (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 className="w-11 h-11 text-[#B72429] mx-auto" />
                  <h4 className="font-serif text-xl font-semibold text-[#0B132B]">
                    {lang === 'mn'
                      ? 'Таны санал амжилттай бүртгэгдлээ'
                      : 'Thank you — your voice has been recorded'}
                  </h4>
                  <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                    {lang === 'mn'
                      ? 'Оролцсонд баярлалаа. Таны хариулт нэгтгэсэн дата болон бодлогын шинжилгээнд тусгагдах болно.'
                      : 'Your responses are aggregated alongside youth across Mongolia to inform Youth Data insights.'}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    {onExploreYouthData && (
                      <button
                        type="button"
                        onClick={onExploreYouthData}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#EA580C] hover:bg-[#B72429] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                      >
                        <BarChart3 className="w-4 h-4" />
                        <span>{lang === 'mn' ? 'Залуусын Дата үзэх' : 'Explore Youth Data'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onCloseSurvey}
                      className="px-5 py-2.5 bg-[#0B132B] text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-[#B72429] transition-colors"
                    >
                      {lang === 'mn' ? 'Портал руу буцах' : 'Return to portal'}
                    </button>
                  </div>
                </div>
              ) : modalPhase === 'intro' ? (
                <div className="space-y-4">
                  <p className="text-sm text-[#0B132B] leading-relaxed">
                    {activeSurveyModal.description[lang]}
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-xs bg-white border border-[#E2DFD7] rounded-xl p-4">
                    <div>
                      <div className="text-[#64748B] mb-0.5">
                        {lang === 'mn' ? 'Асуултын тоо' : 'Questions'}
                      </div>
                      <div className="font-mono font-bold text-[#0B132B]">
                        {currentQuestions.length}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#64748B] mb-0.5">
                        {lang === 'mn' ? 'Зарцуулах хугацаа' : 'Estimated time'}
                      </div>
                      <div className="font-mono font-bold text-[#0B132B]">
                        ~{activeSurveyModal.estimatedMinutes ?? 3} {lang === 'mn' ? 'мин' : 'min'}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E2DFD7] rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B132B]">
                      <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
                      <span>
                        {lang === 'mn'
                          ? 'Нууцлал ба Арга зүйн баталгаа'
                          : 'Privacy & Methodology Note'}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {activeSurveyModal.methodology?.[lang] ??
                        (lang === 'mn'
                          ? 'Таны хариултыг зөвхөн нэгтгэсэн (aggregated) хэлбэрээр шинжилнэ. Хувь хүний нэр, имэйл хаягийг олон нийтийн графикт хэзээ ч харуулахгүй.'
                          : 'Responses are analyzed strictly in aggregate; individual identities are never exposed publicly.')}
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onCloseSurvey}
                      className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0B132B]"
                    >
                      {lang === 'mn' ? 'Хаах' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalPhase('questions')}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                    >
                      <span>{lang === 'mn' ? 'Санал асуулга эхлүүлэх' : 'Start Survey'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Stepper Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#475569]">
                      <span>
                        {lang === 'mn'
                          ? `Асуулт ${stepIndex + 1} / ${currentQuestions.length}`
                          : `Question ${stepIndex + 1} of ${currentQuestions.length}`}
                      </span>
                      <span className="font-mono text-[#EA580C]">{progressPercent}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#E2DFD7] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#EA580C] rounded-full transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-xs font-semibold text-[#B72429]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {activeQuestion && (
                    <fieldset
                      key={activeQuestion.id}
                      className="bg-white border border-[#E2DFD7] rounded-xl p-4 sm:p-5 space-y-3.5"
                    >
                      <legend className="px-1 text-sm sm:text-base font-bold text-[#0B132B]">
                        {stepIndex + 1}. {activeQuestion.prompt[lang]}
                        {activeQuestion.required && (
                          <span className="text-[#B72429] ml-1" aria-hidden="true">
                            *
                          </span>
                        )}
                      </legend>

                      {activeQuestion.type === 'single' && activeQuestion.options ? (
                        <div className="space-y-2">
                          {activeQuestion.options.map((opt) => {
                            const checked = answers[activeQuestion.id] === opt.id;
                            return (
                              <label
                                key={opt.id}
                                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                                  checked
                                    ? 'bg-[#FEF2F2] border-[#B72429] text-[#0B132B] font-semibold'
                                    : 'bg-[#FAF9F6] border-[#E2DFD7] text-[#0B132B] hover:bg-white'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${activeQuestion.id}`}
                                  value={opt.id}
                                  checked={checked}
                                  onChange={() =>
                                    setAnswers((prev) => ({
                                      ...prev,
                                      [activeQuestion.id]: opt.id,
                                    }))
                                  }
                                  className="accent-[#B72429] w-4 h-4"
                                />
                                <span className="text-sm">{opt.label[lang]}</span>
                              </label>
                            );
                          })}
                        </div>
                      ) : activeQuestion.type === 'multiple' && activeQuestion.options ? (
                        <div className="space-y-2">
                          {activeQuestion.options.map((opt) => {
                            const selectedList = (answers[activeQuestion.id] ?? '')
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean);
                            const checked = selectedList.includes(opt.id);
                            return (
                              <label
                                key={opt.id}
                                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                                  checked
                                    ? 'bg-[#FEF2F2] border-[#B72429] text-[#0B132B] font-semibold'
                                    : 'bg-[#FAF9F6] border-[#E2DFD7] text-[#0B132B] hover:bg-white'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    toggleMultipleOption(activeQuestion.id, opt.id)
                                  }
                                  className="accent-[#B72429] w-4 h-4 rounded"
                                />
                                <span className="text-sm">{opt.label[lang]}</span>
                              </label>
                            );
                          })}
                        </div>
                      ) : activeQuestion.type === 'yes_no' ? (
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: 'yes', mn: 'Тийм', en: 'Yes' },
                            { id: 'no', mn: 'Үгүй', en: 'No' },
                          ].map((opt) => {
                            const checked = answers[activeQuestion.id] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [activeQuestion.id]: opt.id,
                                  }))
                                }
                                className={`py-3.5 px-4 rounded-xl border text-sm font-bold transition-colors ${
                                  checked
                                    ? 'bg-[#0B132B] text-white border-[#0B132B]'
                                    : 'bg-[#FAF9F6] text-[#0B132B] border-[#E2DFD7] hover:border-[#B72429]'
                                }`}
                              >
                                {opt[lang]}
                              </button>
                            );
                          })}
                        </div>
                      ) : activeQuestion.type === 'rating' ? (
                        <div className="space-y-2">
                          <div className="grid grid-cols-5 gap-2">
                            {['1', '2', '3', '4', '5'].map((val) => {
                              const checked = answers[activeQuestion.id] === val;
                              return (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() =>
                                    setAnswers((prev) => ({
                                      ...prev,
                                      [activeQuestion.id]: val,
                                    }))
                                  }
                                  className={`py-3 rounded-xl border font-mono text-sm font-bold transition-colors ${
                                    checked
                                      ? 'bg-[#B72429] text-white border-[#B72429]'
                                      : 'bg-[#FAF9F6] text-[#0B132B] border-[#E2DFD7] hover:border-[#0B132B]'
                                  }`}
                                >
                                  {val}
                                </button>
                              );
                            })}
                          </div>
                          <div className="flex justify-between text-[11px] text-[#64748B]">
                            <span>{lang === 'mn' ? '1 · Маш бага' : '1 · Very low'}</span>
                            <span>{lang === 'mn' ? '5 · Маш өндөр' : '5 · Very high'}</span>
                          </div>
                        </div>
                      ) : activeQuestion.type === 'number' ? (
                        <input
                          type="number"
                          value={answers[activeQuestion.id] ?? ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: e.target.value,
                            }))
                          }
                          placeholder={lang === 'mn' ? 'Тоон утга оруулна уу...' : 'Enter a number...'}
                          className="w-full h-11 px-3.5 text-sm font-mono bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      ) : activeQuestion.type === 'short_text' ? (
                        <input
                          type="text"
                          value={answers[activeQuestion.id] ?? ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: e.target.value,
                            }))
                          }
                          placeholder={lang === 'mn' ? 'Товч хариулт...' : 'Short answer...'}
                          className="w-full h-11 px-3.5 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      ) : (
                        <textarea
                          rows={4}
                          value={answers[activeQuestion.id] ?? ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: e.target.value,
                            }))
                          }
                          placeholder={
                            lang === 'mn'
                              ? 'Дэлгэрэнгүй саналаа энд бичнэ үү...'
                              : 'Write your detailed response here...'
                          }
                          className="w-full p-3.5 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      )}
                    </fieldset>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E2DFD7]">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        if (stepIndex === 0) {
                          setModalPhase('intro');
                        } else {
                          setStepIndex((prev) => prev - 1);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0B132B]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{lang === 'mn' ? 'Өмнөх' : 'Back'}</span>
                    </button>

                    {stepIndex < currentQuestions.length - 1 && activeQuestion ? (
                      <button
                        type="button"
                        onClick={() => handleNextStep(activeQuestion)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                      >
                        <span>{lang === 'mn' ? 'Дараагийн асуулт' : 'Next'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                      >
                        {lang === 'mn' ? 'Санал илгээх' : 'Submit response'}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
