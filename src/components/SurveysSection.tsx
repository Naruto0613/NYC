import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Plus, X } from 'lucide-react';
import type { Language, SurveyItem } from '../types/portal';
import { validateSurveyAnswers } from '../utils/portalLogic';
import { SurveyCard } from './SurveyCard';

interface SurveysSectionProps {
  lang: Language;
  surveys: SurveyItem[];
  activeSurveyModal: SurveyItem | null;
  onOpenSurvey: (survey: SurveyItem) => void;
  onCloseSurvey: () => void;
  onSubmitSurvey: (surveyId: string) => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (surveyId: string) => void;
}

export const SurveysSection: React.FC<SurveysSectionProps> = ({
  lang,
  surveys,
  activeSurveyModal,
  onOpenSurvey,
  onCloseSurvey,
  onSubmitSurvey,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleOpen = (survey: SurveyItem) => {
    setAnswers({});
    setErrorMsg(null);
    setSubmittedId(null);
    onOpenSurvey(survey);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSurveyModal) return;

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
  };

  return (
    <section
      id="section-surveys"
      aria-labelledby="heading-surveys"
      className="w-full py-14 sm:py-18 bg-[#F3F1EC] border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn' ? 'САНАЛ АСУУЛГА' : 'YOUTH SURVEYS'}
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
                ? 'Үндэсний бодлогод залуусын дуу хоолойг тусгах судалгаанууд.'
                : 'Open consultations shaping national youth policy.'}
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
                <span>{lang === 'mn' ? 'Санал асуулга нэмэх' : 'Add Survey'}</span>
              </button>
            )}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#E2DFD7] rounded-xl text-xs font-semibold text-[#475569] tabular-nums">
              <span>{lang === 'mn' ? 'Нийт:' : 'Active:'}</span>
              <span className="font-mono font-bold text-[#B72429]">{surveys.length}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {surveys.map((survey) => (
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
      </div>

      {/* Interactive Survey Participation Modal */}
      {activeSurveyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="survey-modal-title"
        >
          <div className="w-full max-w-xl bg-white border border-[#E2DFD7] rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-[#0B132B] text-white flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#D4943A] mb-1">
                  {activeSurveyModal.targetAudience[lang]} · {activeSurveyModal.closingDate}
                </div>
                <h3
                  id="survey-modal-title"
                  className="text-lg font-bold text-white leading-snug"
                >
                  {activeSurveyModal.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseSurvey}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close survey modal'}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 bg-[#FAF9F6]">
              {submittedId === activeSurveyModal.id ||
              activeSurveyModal.status === 'completed' ? (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#B72429] mx-auto" />
                  <h4 className="text-lg font-bold text-[#0B132B]">
                    {lang === 'mn'
                      ? 'Таны санал амжилттай бүртгэгдлээ'
                      : 'Your response has been recorded'}
                  </h4>
                  <p className="text-sm text-[#475569] max-w-md mx-auto">
                    {lang === 'mn'
                      ? 'Оролцсонд баярлалаа. Таны хариулт үндэсний тайланд тусгагдах болно.'
                      : 'Thank you for participating.'}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={onCloseSurvey}
                      className="px-5 py-2.5 bg-[#0B132B] text-white text-sm font-bold rounded-xl hover:bg-[#B72429] transition-colors"
                    >
                      {lang === 'mn' ? 'Портал руу буцах' : 'Return to portal'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="text-sm text-[#475569]">
                    {activeSurveyModal.description[lang]}
                  </p>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-xs font-semibold text-[#B72429]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {activeSurveyModal.questions.map((question, idx) => (
                    <fieldset
                      key={question.id}
                      className="bg-white border border-[#E2DFD7] rounded-xl p-4 space-y-3"
                    >
                      <legend className="px-1 text-sm font-bold text-[#0B132B]">
                        {idx + 1}. {question.prompt[lang]}
                        {question.required && (
                          <span className="text-[#B72429] ml-1" aria-hidden="true">
                            *
                          </span>
                        )}
                      </legend>

                      {question.type === 'single' && question.options ? (
                        <div className="space-y-2">
                          {question.options.map((opt) => {
                            const checked = answers[question.id] === opt.id;
                            return (
                              <label
                                key={opt.id}
                                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                                  checked
                                    ? 'bg-[#FEF2F2] border-[#B72429] text-[#0B132B] font-semibold'
                                    : 'bg-[#FAF9F6] border-[#E2DFD7] text-[#0B132B] hover:bg-white'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${question.id}`}
                                  value={opt.id}
                                  checked={checked}
                                  onChange={() =>
                                    setAnswers((prev) => ({
                                      ...prev,
                                      [question.id]: opt.id,
                                    }))
                                  }
                                  className="accent-[#B72429] w-4 h-4"
                                />
                                <span className="text-sm">{opt.label[lang]}</span>
                              </label>
                            );
                          })}
                        </div>
                      ) : (
                        <textarea
                          rows={3}
                          value={answers[question.id] ?? ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [question.id]: e.target.value,
                            }))
                          }
                          placeholder={
                            lang === 'mn'
                              ? 'Саналаа энд бичнэ үү...'
                              : 'Write your comment here...'
                          }
                          className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      )}
                    </fieldset>
                  ))}

                  <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E2DFD7]">
                    <button
                      type="button"
                      onClick={onCloseSurvey}
                      className="px-4 py-2 text-sm font-semibold text-[#475569] hover:text-[#0B132B]"
                    >
                      {lang === 'mn' ? 'Болих' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#B72429] hover:bg-[#0B132B] text-white text-sm font-bold rounded-xl transition-colors"
                    >
                      {lang === 'mn' ? 'Санал илгээх' : 'Submit response'}
                    </button>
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
