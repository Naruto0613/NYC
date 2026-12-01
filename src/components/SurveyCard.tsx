import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Language, SurveyItem } from '../types/portal';
import { formatNumber } from '../utils/portalLogic';

interface SurveyCardProps {
  lang: Language;
  survey: SurveyItem;
  onParticipate: (survey: SurveyItem) => void;
}

export const SurveyCard: React.FC<SurveyCardProps> = ({
  lang,
  survey,
  onParticipate,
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
      className={`flex flex-col bg-white border border-[#E6EAF0] border-t-2 rounded-xs p-6 hover:border-black hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.16)] transition-all duration-200 ${
        isCompleted ? 'border-t-black' : 'border-t-[#B72429]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] mb-3">
        <span
          className={`font-bold tracking-[0.06em] uppercase ${
            survey.status === 'completed' ? 'text-black' : 'text-[#B72429]'
          }`}
        >
          {statusText}
        </span>
        <span className="text-[#667085] font-mono tabular-nums">
          {lang === 'mn' ? 'Хаагдах:' : 'Closes:'} {survey.closingDate}
        </span>
      </div>

      <h3 className="font-serif text-[19px] font-semibold leading-snug text-black mb-2.5">
        {survey.title[lang]}
      </h3>

      <p className="text-xs sm:text-sm text-[#667085] leading-relaxed mb-5">
        {survey.description[lang]}
      </p>

      {/* Structured Metadata Grid */}
      <dl className="grid grid-cols-2 gap-3 py-3.5 mb-5 border-t border-b border-[#E6EAF0] text-xs">
        <div>
          <dt className="text-[#667085] mb-0.5">
            {lang === 'mn' ? 'Хамрах хүрээ' : 'Target audience'}
          </dt>
          <dd className="font-semibold text-black">{survey.targetAudience[lang]}</dd>
        </div>
        <div>
          <dt className="text-[#667085] mb-0.5">
            {lang === 'mn' ? 'Оролцогчид' : 'Participants'}
          </dt>
          <dd className="font-mono font-bold text-black tabular-nums">
            {formatNumber(survey.participantsCount, lang)}{' '}
            {lang === 'mn' ? 'хүн' : 'responses'}
          </dd>
        </div>
      </dl>

      <div className="mt-auto">
        <button
          type="button"
          onClick={() => onParticipate(survey)}
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xs transition-colors duration-150 ${
            isCompleted
              ? 'bg-[#F6EDDC] text-black hover:bg-[#EFE1C6]'
              : 'bg-black hover:bg-[#B72429] text-white'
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
