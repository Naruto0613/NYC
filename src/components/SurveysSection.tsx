import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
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
}

export const SurveysSection: React.FC<SurveysSectionProps> = ({
  lang,
  surveys,
  activeSurveyModal,
  onOpenSurvey,
  onCloseSurvey,
  onSubmitSurvey,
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
      className="w-full py-16 sm:py-20 bg-white"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn' ? 'ОЛОН НИЙТИЙН САНАЛ АСУУЛГА' : 'PUBLIC OPINION & SURVEYS'}
            </div>
            <h2
              id="heading-surveys"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-black mb-2.5"
            >
              {lang === 'mn'
                ? 'Залуучуудын санал асуулга'
                : 'Youth Surveys & Public Opinion'}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#667085] leading-relaxed">
              {lang === 'mn'
                ? 'Үндэсний бодлого төлөвлөлтөд залуучуудын дуу хоолой, бодит хэрэгцээг тусгах нээлттэй судалгаанууд.'
                : 'Active nationwide consultations capturing youth perspectives for national policy formulation.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#F6EDDC]/65 border border-[#E6EAF0] rounded-xs text-xs font-semibold text-[#667085] tabular-nums">
            <span>{lang === 'mn' ? 'Идэвхтэй судалгаа:' : 'Active surveys:'}</span>
            <span className="font-mono font-bold text-black">{surveys.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {surveys.map((survey) => (
            <SurveyCard
              key={survey.id}
              lang={lang}
              survey={survey}
              onParticipate={handleOpen}
            />
          ))}
        </div>
      </div>

      {/* Interactive Survey Participation Modal */}
      {activeSurveyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="survey-modal-title"
        >
          <div className="w-full max-w-xl bg-white border border-[#E6EAF0] rounded shadow-lg overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-[#F6EDDC] border-b border-[#E6EAF0] flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#B72429] mb-1">
                  {activeSurveyModal.targetAudience[lang]} · {activeSurveyModal.closingDate}
                </div>
                <h3
                  id="survey-modal-title"
                  className="text-lg font-bold text-black leading-snug"
                >
                  {activeSurveyModal.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseSurvey}
                aria-label={lang === 'mn' ? 'Хаах' : 'Close survey modal'}
                className="w-8 h-8 inline-flex items-center justify-center rounded hover:bg-white text-black transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              {submittedId === activeSurveyModal.id ||
              activeSurveyModal.status === 'completed' ? (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#B72429] mx-auto" />
                  <h4 className="text-lg font-bold text-black">
                    {lang === 'mn'
                      ? 'Таны санал амжилттай бүртгэгдлээ'
                      : 'Your response has been recorded'}
                  </h4>
                  <p className="text-sm text-[#667085] max-w-md mx-auto">
                    {lang === 'mn'
                      ? 'Оролцсонд баярлалаа. Таны хариулт залуучуудын бодлогын нэгдсэн тайланд тусгагдах болно.'
                      : 'Thank you for participating. Your response contributes to the national youth policy synthesis.'}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={onCloseSurvey}
                      className="px-5 py-2.5 bg-black text-white text-sm font-bold rounded hover:bg-[#B72429] transition-colors"
                    >
                      {lang === 'mn' ? 'Портал руу буцах' : 'Return to portal'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="text-sm text-[#667085]">
                    {activeSurveyModal.description[lang]}
                  </p>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#F6EDDC] border border-[#B72429] rounded text-xs font-semibold text-[#B72429]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {activeSurveyModal.questions.map((question, idx) => (
                    <fieldset
                      key={question.id}
                      className="border border-[#E6EAF0] rounded p-4 space-y-3"
                    >
                      <legend className="px-1 text-sm font-bold text-black">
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
                                className={`flex items-center gap-3 p-3 rounded border cursor-pointer transition-colors ${
                                  checked
                                    ? 'bg-[#F6EDDC] border-[#B72429] text-black font-semibold'
                                    : 'bg-white border-[#E6EAF0] text-black hover:bg-[#F6EDDC]/50'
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
                          className="w-full p-3 text-sm border border-[#E6EAF0] rounded focus:outline-none focus:border-[#B72429]"
                        />
                      )}
                    </fieldset>
                  ))}

                  <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E6EAF0]">
                    <button
                      type="button"
                      onClick={onCloseSurvey}
                      className="px-4 py-2 text-sm font-semibold text-[#667085] hover:text-black"
                    >
                      {lang === 'mn' ? 'Болих' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#B72429] hover:bg-[#931B1F] text-white text-sm font-bold rounded transition-colors"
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
