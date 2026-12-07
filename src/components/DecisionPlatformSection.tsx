import React from 'react';
import { ArrowRight, BarChart3, CheckCircle2 } from 'lucide-react';
import type { DecisionPulseQuestion, Language } from '../types/portal';
import { formatNumber } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

interface DecisionPlatformSectionProps {
  lang: Language;
  questions: DecisionPulseQuestion[];
  onVotePulse: (questionId: string, optionId: string) => void;
  onOpenReport2027: () => void;
}

export const DecisionPlatformSection: React.FC<DecisionPlatformSectionProps> = ({
  lang,
  questions,
  onVotePulse,
  onOpenReport2027,
}) => {
  return (
    <section
      id="section-decision-platform"
      aria-labelledby="heading-decision-platform"
      className="w-full py-14 sm:py-18 bg-[#F6EDDC]/50 text-black border-b border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8 bg-white border border-[#E6EAF0] rounded-xs overflow-hidden">
          <div className="lg:col-span-7 p-6 sm:p-8">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn' ? 'БОДИТ ӨГӨГДЛИЙН СИСТЕМ' : 'YOUTH OPINION ENGINE'}
            </div>
            <h2
              id="heading-decision-platform"
              className="font-serif text-[26px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-black mb-2.5"
            >
              National Youth Decision Platform
            </h2>
            <p className="text-sm text-[#667085] leading-relaxed mb-5 max-w-xl">
              {lang === 'mn'
                ? 'Залуусын шууд саналаар Mongolia Youth Report 2027 дата тайлан бүрдэнэ.'
                : 'Real-time student and youth polling powering Mongolia Youth Report 2027.'}
            </p>
            <button
              type="button"
              onClick={onOpenReport2027}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#B72429] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors duration-150"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Mongolia Youth Report 2027</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-5 aspect-[16/9] lg:aspect-auto lg:h-full min-h-[210px] overflow-hidden border-t lg:border-t-0 lg:border-l border-[#E6EAF0] relative">
            <SafeImage
              src="/src/assets/images/decision_students_voice_1796663246859.jpg"
              alt={
                lang === 'mn'
                  ? 'Санал асуулгад оролцож буй Монгол оюутан, сурагчид'
                  : 'Mongolian students sharing perspectives on digital tablets'
              }
              fallbackTitle="National Youth Decision Platform"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 3 Direct Student & Youth Pulse Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {questions.map((q, qIdx) => {
            const totalVotes = q.options.reduce((sum, o) => sum + o.votes, 0);
            const hasVoted = Boolean(q.votedOptionId);

            return (
              <article
                key={q.id}
                className="flex flex-col bg-white border border-[#E6EAF0] border-t-2 border-t-[#B72429] rounded-xs p-6 hover:border-black transition-colors duration-150"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-3 pb-2.5 border-b border-[#E6EAF0]">
                  <span className="font-bold tracking-[0.08em] uppercase text-[#B72429]">
                    0{qIdx + 1} · {q.topic[lang]}
                  </span>
                  <span className="text-[#667085] font-mono tabular-nums">
                    {formatNumber(totalVotes, lang)} {lang === 'mn' ? 'санал' : 'votes'}
                  </span>
                </div>

                <h3 className="font-serif text-[19px] font-semibold leading-snug text-black mb-5">
                  {q.question[lang]}
                </h3>

                <div className="space-y-2.5 flex-1">
                  {q.options.map((opt) => {
                    const pct =
                      totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                    const isSelected = q.votedOptionId === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={hasVoted}
                        onClick={() => onVotePulse(q.id, opt.id)}
                        className={`w-full text-left px-3.5 py-3 rounded-xs border transition-colors duration-150 relative overflow-hidden ${
                          isSelected
                            ? 'border-[#B72429] bg-white'
                            : hasVoted
                            ? 'border-[#E6EAF0] bg-white cursor-default'
                            : 'border-[#E6EAF0] bg-white hover:bg-[#F6EDDC] hover:border-[#B72429]'
                        }`}
                      >
                        {hasVoted && (
                          <span
                            aria-hidden="true"
                            className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                              isSelected ? 'bg-[#B72429]/15' : 'bg-[#E6EAF0]/65'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3 text-xs">
                          <span className="font-semibold text-black flex items-center gap-1.5">
                            {isSelected && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                            )}
                            <span>{opt.label[lang]}</span>
                          </span>
                          {hasVoted ? (
                            <span
                              className={`font-mono font-bold tabular-nums shrink-0 ${
                                isSelected ? 'text-[#B72429]' : 'text-[#667085]'
                              }`}
                            >
                              {pct}%
                            </span>
                          ) : (
                            <span className="text-[#667085] font-medium shrink-0">
                              {lang === 'mn' ? 'Сонгох' : 'Vote'}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E6EAF0] text-[11px] text-[#667085] flex items-center justify-between">
                  <span>{q.audience[lang]}</span>
                  <span className={hasVoted ? 'text-[#B72429] font-semibold' : ''}>
                    {hasVoted
                      ? lang === 'mn'
                        ? 'Бүртгэгдлээ'
                        : 'Recorded'
                      : lang === 'mn'
                      ? 'Нэг товшилтоор санал өгөх'
                      : 'Click to vote'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
