import React from 'react';
import { ArrowRight, CheckCircle2, Edit3 } from 'lucide-react';
import type { Language, SurveyItem } from '../types/portal';
import { formatNumber } from '../utils/portalLogic';

interface SurveyCardProps {
  lang: Language;
  survey: SurveyItem;
  onParticipate: (survey: SurveyItem) => void;
  isAdmin?: boolean;
  onAdminEdit?: (surveyId: string) => void;
}

export const SurveyCard: React.FC<SurveyCardProps> = ({
  lang,
  survey,
  onParticipate,
  isAdmin = false,
  onAdminEdit,
}) => {
  const isCompleted = survey.status === 'completed';

  const statusText =
    survey.status === 'completed'
      ? lang === 'mn'
        ? 'Оролцсон'
        : 'Completed'
      : survey.status === 'closing_soon'
      ? lang === 'mn'
        ? 'Дуусах дөхсөн'
        : 'Closing soon'
      : lang === 'mn'
      ? 'Нээлттэй'
      : 'Open';

  return (
    <article
      className={`flex flex-col bg-white border border-[#E2DFD7] border-t-2 rounded-2xl p-6 shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#0B132B] transition-colors duration-150 ${
        isCompleted ? 'border-t-[#0B132B]' : 'border-t-[#B72429]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] mb-3">
        <span
          className={`font-bold tracking-[0.06em] uppercase ${
            survey.status === 'completed' ? 'text-[#0B132B]' : 'text-[#B72429]'
          }`}
        >
          {statusText}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[#64748B] font-mono tabular-nums">
            {lang === 'mn' ? 'Хаагдах:' : 'Closes:'} {survey.closingDate}
          </span>
          {isAdmin && onAdminEdit && (
            <button
              type="button"
              onClick={() => onAdminEdit(survey.id)}
              aria-label="Edit survey"
              className="p-1 text-[#0B132B] hover:text-[#B72429]"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <h3 className="font-serif text-[18px] font-semibold leading-snug text-[#0B132B] mb-2">
        {survey.title[lang]}
      </h3>

      {(survey.category || survey.estimatedMinutes || survey.questions.length > 0) && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#EA580C] mb-2">
          {survey.category?.[lang] && <span>{survey.category[lang]}</span>}
          {survey.category?.[lang] && <span aria-hidden="true">·</span>}
          <span>
            {survey.questions.length}{' '}
            {lang === 'mn' ? 'асуулт' : survey.questions.length === 1 ? 'question' : 'questions'}
          </span>
          {survey.estimatedMinutes && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#475569]">
                ~{survey.estimatedMinutes} {lang === 'mn' ? 'мин' : 'min'}
              </span>
            </>
          )}
        </div>
      )}

      <p className="text-xs text-[#475569] leading-relaxed mb-5 line-clamp-2">
        {survey.description[lang]}
      </p>

      {/* Structured Metadata Grid */}
      <dl className="grid grid-cols-2 gap-3 py-3.5 mb-5 border-t border-b border-[#E2DFD7] text-xs">
        <div>
          <dt className="text-[#64748B] mb-0.5">
            {lang === 'mn' ? 'Хамрах хүрээ' : 'Target audience'}
          </dt>
          <dd className="font-semibold text-[#0B132B]">{survey.targetAudience[lang]}</dd>
        </div>
        <div>
          <dt className="text-[#64748B] mb-0.5">
            {lang === 'mn' ? 'Оролцогчид' : 'Participants'}
          </dt>
          <dd className="font-mono font-bold text-[#0B132B] tabular-nums">
            {formatNumber(survey.participantsCount, lang)}{' '}
            {lang === 'mn' ? 'хүн' : 'responses'}
          </dd>
        </div>
      </dl>

      <div className="mt-auto">
        <button
          type="button"
          onClick={() => onParticipate(survey)}
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition-colors duration-150 ${
            isCompleted
              ? 'bg-[#FAF9F6] border border-[#E2DFD7] text-[#0B132B] hover:border-[#0B132B]'
              : 'bg-[#0B132B] hover:bg-[#B72429] text-white'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B72429]" />
              <span>
                {lang === 'mn' ? 'Санал илгээгдсэн · Дахин харах' : 'Submitted · Review'}
              </span>
            </>
          ) : (
            <>
              <span>
                {lang === 'mn' ? 'Судалгаанд оролцох' : 'Participate in Survey'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </article>
  );
};
