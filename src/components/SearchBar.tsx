import React from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type {
  Language,
  NewsItem,
  PolicyBill,
  ReportItem,
  SearchResultBundle,
  SurveyItem,
  YouthHubItem,
} from '../types/portal';

interface SearchBarProps {
  lang: Language;
  query: string;
  onQueryChange: (val: string) => void;
  onSubmitSearch: () => void;
  onClearSearch: () => void;
  activeSearchQuery: string;
  results: SearchResultBundle;
  onSelectNews: (item: NewsItem) => void;
  onSelectSurvey: (item: SurveyItem) => void;
  onSelectReport: (item: ReportItem) => void;
  onSelectYouthHub: (item: YouthHubItem) => void;
  onSelectPolicyBill: (bill: PolicyBill) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  lang,
  query,
  onQueryChange,
  onSubmitSearch,
  onClearSearch,
  activeSearchQuery,
  results,
  onSelectNews,
  onSelectSurvey,
  onSelectReport,
  onSelectYouthHub,
  onSelectPolicyBill,
}) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSearch();
  };

  const quickTopics =
    lang === 'mn'
      ? ['Тэтгэлэг', 'Хууль', 'Mongolia Youth Report 2027', 'Сайн дурын ажил']
      : ['Scholarship', 'Bill', 'Mongolia Youth Report 2027', 'Volunteering'];

  const handleQuickTopic = (topic: string) => {
    onQueryChange(topic);
  };

  return (
    <section
      aria-label={lang === 'mn' ? 'Портал хайлт' : 'Portal search'}
      className="w-full bg-[#B72429] border-b border-[#931B1F]"
    >
      <div className="max-w-[1260px] mx-auto px-4 py-4 sm:py-5">
        <form
          onSubmit={handleFormSubmit}
          className="max-w-[660px] mx-auto relative flex items-center"
        >
          <label htmlFor="nyv-portal-search" className="sr-only">
            {lang === 'mn' ? 'Хайлт хийх' : 'Search portal'}
          </label>
          <input
            id="nyv-portal-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={
              lang === 'mn'
                ? 'Тэтгэлэг, хууль, санал асуулга, тайлан хайх...'
                : 'Search opportunities, bills, surveys, reports...'
            }
            className="w-full h-11 bg-white text-black placeholder-[#667085] pl-4 pr-20 text-sm font-medium rounded-xs shadow-[0_6px_20px_-8px_rgba(0,0,0,0.35)] focus:outline-none focus:ring-2 focus:ring-[#F6EDDC]"
          />

          {query.trim().length > 0 && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label={lang === 'mn' ? 'Хайлт цэвэрлэх' : 'Clear search'}
              className="absolute right-11 w-7 h-7 inline-flex items-center justify-center text-[#667085] hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="submit"
            aria-label={lang === 'mn' ? 'Хайх' : 'Search'}
            className="absolute right-1.5 w-8 h-8 inline-flex items-center justify-center bg-[#F6EDDC]/60 hover:bg-black text-black hover:text-white rounded-xs transition-colors duration-150"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        <div className="max-w-[660px] mx-auto mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-white/85">
          <span className="uppercase tracking-[0.08em] text-[#F6EDDC]/85 font-semibold">
            {lang === 'mn' ? 'Эрэлттэй:' : 'Trending:'}
          </span>
          {quickTopics.map((topic, idx) => (
            <React.Fragment key={topic}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  handleQuickTopic(topic);
                }}
                className="hover:text-[#F6EDDC] underline decoration-white/30 underline-offset-4 hover:decoration-[#F6EDDC] transition-colors whitespace-nowrap"
              >
                {topic}
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Live Search Results Panel */}
      {activeSearchQuery.trim().length > 0 && (
        <div className="bg-[#F6EDDC]/65 border-t border-b border-[#E6EAF0] text-black">
          <div className="max-w-[1260px] mx-auto px-4 py-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E6EAF0]">
              <div className="text-sm font-bold text-black">
                {lang === 'mn'
                  ? `“${activeSearchQuery}” хайлтын илэрц: ${results.totalCount}`
                  : `Search results for “${activeSearchQuery}”: ${results.totalCount}`}
              </div>
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B72429] hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Хайлт хаах' : 'Close results'}</span>
              </button>
            </div>

            {results.totalCount === 0 ? (
              <div className="bg-white border border-[#E6EAF0] rounded p-6 text-center">
                <p className="text-sm font-semibold text-black mb-1">
                  {lang === 'mn' ? 'Илэрц олдсонгүй' : 'No matching records found'}
                </p>
                <p className="text-xs text-[#667085]">
                  {lang === 'mn'
                    ? 'Өөр түлхүүр үгээр дахин хайна уу (ж.нь: тэтгэлэг, хууль, тайлан).'
                    : 'Try another keyword such as scholarship, bill, or report.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {results.youthHubItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectYouthHub(item)}
                    className="text-left bg-white border border-[#E6EAF0] rounded p-4 hover:border-[#B72429] transition-colors group"
                  >
                    <div className="text-xs text-[#667085] mb-1.5">
                      YouthHub · {item.subCategory[lang]}
                    </div>
                    <h4 className="text-sm font-bold text-black group-hover:text-[#B72429] line-clamp-2 mb-2">
                      {item.title[lang]}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B72429]">
                      <span>{item.actionLabel[lang]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}

                {results.policyBills.map((bill) => (
                  <button
                    key={bill.id}
                    type="button"
                    onClick={() => onSelectPolicyBill(bill)}
                    className="text-left bg-white border border-[#E6EAF0] rounded p-4 hover:border-[#B72429] transition-colors group"
                  >
                    <div className="text-xs text-[#667085] mb-1.5">
                      Policy Tracker · {bill.billCode}
                    </div>
                    <h4 className="text-sm font-bold text-black group-hover:text-[#B72429] line-clamp-2 mb-2">
                      {bill.title[lang]}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B72429]">
                      <span>{lang === 'mn' ? 'Тайлбар үзэх' : 'View bill'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}

                {results.news.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectNews(item)}
                    className="text-left bg-white border border-[#E6EAF0] rounded p-4 hover:border-[#B72429] transition-colors group"
                  >
                    <div className="text-xs text-[#667085] mb-1.5">
                      {lang === 'mn' ? 'Мэдээ' : 'News'} · {item.publishedAt}
                    </div>
                    <h4 className="text-sm font-bold text-black group-hover:text-[#B72429] line-clamp-2 mb-2">
                      {item.title[lang]}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B72429]">
                      <span>{lang === 'mn' ? 'Унших' : 'Read'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}

                {results.surveys.map((survey) => (
                  <button
                    key={survey.id}
                    type="button"
                    onClick={() => onSelectSurvey(survey)}
                    className="text-left bg-white border border-[#E6EAF0] rounded p-4 hover:border-[#B72429] transition-colors group"
                  >
                    <div className="text-xs text-[#667085] mb-1.5">
                      {lang === 'mn' ? 'Санал асуулга' : 'Survey'} · {survey.closingDate}
                    </div>
                    <h4 className="text-sm font-bold text-black group-hover:text-[#B72429] line-clamp-2 mb-2">
                      {survey.title[lang]}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B72429]">
                      <span>{lang === 'mn' ? 'Оролцох' : 'Participate'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}

                {results.reports.map((report) => (
                  <button
                    key={report.id}
                    type="button"
                    onClick={() => onSelectReport(report)}
                    className="text-left bg-white border border-[#E6EAF0] rounded p-4 hover:border-[#B72429] transition-colors group"
                  >
                    <div className="text-xs text-[#667085] mb-1.5">
                      {lang === 'mn' ? 'Тайлан' : 'Report'} · {report.code}
                    </div>
                    <h4 className="text-sm font-bold text-black group-hover:text-[#B72429] line-clamp-2 mb-2">
                      {report.title[lang]}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B72429]">
                      <span>{lang === 'mn' ? 'Хураангуй үзэх' : 'View summary'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
