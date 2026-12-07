import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type {
  CategoryKey,
  DecisionPulseQuestion,
  Language,
  NewsItem,
  PolicyBill,
  ReportItem,
  SurveyItem,
  YouthHubItem,
  YouthHubTab,
  YouthVoiceOption,
} from './types/portal';
import {
  DECISION_PULSE_QUESTIONS,
  HERO_SLIDES,
  NEWS_ITEMS,
  POLICY_BILLS,
  REPORTS,
  SURVEYS,
  WEEKLY_FEATURED_NEWS,
  YOUTH_HUB_ITEMS,
  YOUTH_ORGANIZATIONS,
  YOUTH_VOICE_OPTIONS,
} from './data/nyvData';
import {
  castYouthVoiceVote,
  markSurveyCompleted,
  searchPortalContent,
  toggleYouthHubJoin,
  voteOnDecisionPulse,
} from './utils/portalLogic';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { FeaturedNews } from './components/FeaturedNews';
import { StatisticsWidget } from './components/StatisticsWidget';
import { YouthHubSection } from './components/YouthHubSection';
import { DecisionPlatformSection } from './components/DecisionPlatformSection';
import { PolicyTrackerSection } from './components/PolicyTrackerSection';
import { NewsSection } from './components/NewsSection';
import { SurveysSection } from './components/SurveysSection';
import { DataDashboard } from './components/DataDashboard';
import { ReportsSection } from './components/ReportsSection';
import { ParticipationSection } from './components/ParticipationSection';
import { Footer } from './components/Footer';
import {
  AccountModal,
  ArticleModal,
  InstitutionalDocModal,
  ReportModal,
  YouthVoiceModal,
} from './components/PortalModals';

export default function App() {
  const [lang, setLang] = useState<Language>('mn');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('home');

  // Search state
  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');

  // Interactive Portal State
  const [surveys, setSurveys] = useState<SurveyItem[]>(SURVEYS);
  const [voiceOptions, setVoiceOptions] = useState<YouthVoiceOption[]>(YOUTH_VOICE_OPTIONS);
  const [hasVotedVoice, setHasVotedVoice] = useState(false);
  const [extraParticipants, setExtraParticipants] = useState(0);
  const [userName, setUserName] = useState<string | null>(null);

  // 3 Core Pillars State
  const [youthHubTab, setYouthHubTab] = useState<YouthHubTab>('opportunities');
  const [focusedHubItemId, setFocusedHubItemId] = useState<string | null>(null);
  const [youthHubItems, setYouthHubItems] = useState<YouthHubItem[]>(YOUTH_HUB_ITEMS);
  const [pulseQuestions, setPulseQuestions] = useState<DecisionPulseQuestion[]>(
    DECISION_PULSE_QUESTIONS
  );
  const [policyBills] = useState<PolicyBill[]>(POLICY_BILLS);
  const [supportedBillIds, setSupportedBillIds] = useState<string[]>([]);
  const [activePolicyBill, setActivePolicyBill] = useState<PolicyBill | null>(null);

  // Modals
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [activeSurvey, setActiveSurvey] = useState<SurveyItem | null>(null);
  const [activeReport, setActiveReport] = useState<ReportItem | null>(null);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [docModalType, setDocModalType] = useState<'about' | 'privacy' | 'terms' | null>(null);

  const searchResults = useMemo(
    () =>
      searchPortalContent(
        submittedSearch,
        [...HERO_SLIDES, WEEKLY_FEATURED_NEWS, ...NEWS_ITEMS],
        surveys,
        REPORTS,
        YOUTH_ORGANIZATIONS,
        youthHubItems,
        policyBills
      ),
    [submittedSearch, surveys, youthHubItems, policyBills]
  );

  const handleSearchSubmit = () => {
    setSubmittedSearch(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSubmittedSearch('');
  };

  const handleSurveySubmit = (surveyId: string) => {
    setSurveys((prev) => {
      const updated = markSurveyCompleted(prev, surveyId);
      const changed = updated.find((s) => s.id === surveyId);
      if (changed) {
        setActiveSurvey(changed);
      }
      return updated;
    });
    setExtraParticipants((n) => n + 1);
  };

  const handleYouthVoiceVote = (optionId: string) => {
    setVoiceOptions((prev) => castYouthVoiceVote(prev, optionId));
    setHasVotedVoice(true);
    setExtraParticipants((n) => n + 1);
  };

  const handlePulseVote = (questionId: string, optionId: string) => {
    setPulseQuestions((prev) => voteOnDecisionPulse(prev, questionId, optionId));
    setExtraParticipants((n) => n + 1);
  };

  const handleToggleJoinHub = (itemId: string) => {
    setYouthHubItems((prev) => toggleYouthHubJoin(prev, itemId));
  };

  const handleAddHubItem = (newItem: YouthHubItem) => {
    setYouthHubItems((prev) => [newItem, ...prev]);
  };

  const handleToggleSupportBill = (billId: string) => {
    setSupportedBillIds((prev) =>
      prev.includes(billId) ? prev.filter((id) => id !== billId) : [...prev, billId]
    );
  };

  const handleSelectCategory = (category: CategoryKey) => {
    setActiveCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showHomeHero = activeCategory === 'home';
  const showYouthHub = activeCategory === 'home' || activeCategory === 'youthhub';
  const showDecisionPlatform = activeCategory === 'home' || activeCategory === 'decision';
  const showPolicyTracker = activeCategory === 'home' || activeCategory === 'policy';
  const showNews = activeCategory === 'home' || activeCategory === 'news';
  const showSurveys =
    activeCategory === 'home' || activeCategory === 'surveys' || activeCategory === 'decision';
  const showAnalytics =
    activeCategory === 'home' || activeCategory === 'statistics' || activeCategory === 'decision';
  const showReports =
    activeCategory === 'home' || activeCategory === 'reports' || activeCategory === 'decision';
  const showParticipation = activeCategory === 'home' || activeCategory === 'youthhub';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-black">
      <Header
        lang={lang}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onSelectYouthHubTab={(tab) => setYouthHubTab(tab)}
        onToggleLanguage={setLang}
        onOpenAccount={() => setAccountModalOpen(true)}
        userName={userName}
      />

      <SearchBar
        lang={lang}
        query={searchInput}
        onQueryChange={(val) => {
          setSearchInput(val);
          if (!val.trim()) setSubmittedSearch('');
        }}
        onSubmitSearch={handleSearchSubmit}
        onClearSearch={handleClearSearch}
        activeSearchQuery={submittedSearch}
        results={searchResults}
        onSelectNews={(item) => setActiveArticle(item)}
        onSelectSurvey={(survey) => setActiveSurvey(survey)}
        onSelectReport={(report) => setActiveReport(report)}
        onSelectYouthHub={(item) => {
          setYouthHubTab(item.tab);
          setFocusedHubItemId(item.id);
          handleSelectCategory('youthhub');
          handleClearSearch();
        }}
        onSelectPolicyBill={(bill) => {
          handleSelectCategory('policy');
          setActivePolicyBill(bill);
          handleClearSearch();
        }}
      />

      <main className="flex-1 w-full">
        {/* Focused Category Return Bar when viewing a specific category */}
        {activeCategory !== 'home' && (
          <div className="max-w-[1260px] mx-auto px-4 pt-6 pb-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActiveCategory('home')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B72429] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {lang === 'mn' ? 'Бүх нүүр хуудас руу буцах' : 'Back to full portal view'}
              </span>
            </button>
          </div>
        )}

        {/* HOMEPAGE 2-COLUMN EDITORIAL GRID (65% LEFT / 35% RIGHT) */}
        {showHomeHero && (
          <section
            aria-label={lang === 'mn' ? 'Онцлох мэдээ ба статистик' : 'Featured news and statistics'}
            className="max-w-[1260px] mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-7 lg:gap-8 items-stretch"
          >
            <FeaturedNews
              lang={lang}
              slides={HERO_SLIDES}
              onOpenArticle={(item) => setActiveArticle(item)}
            />

            <StatisticsWidget
              lang={lang}
              weeklyNews={WEEKLY_FEATURED_NEWS}
              voiceOptions={voiceOptions}
              hasVotedVoice={hasVotedVoice}
              onOpenArticle={(item) => setActiveArticle(item)}
              onOpenVoiceModal={() => setVoiceModalOpen(true)}
            />
          </section>
        )}

        {/* PILLAR 1: YOUTHHUB MONGOLIA */}
        {showYouthHub && (
          <YouthHubSection
            lang={lang}
            items={youthHubItems}
            activeTab={youthHubTab}
            onSelectTab={(tab) => {
              setYouthHubTab(tab);
              setFocusedHubItemId(null);
            }}
            onToggleJoin={handleToggleJoinHub}
            onAddHubItem={handleAddHubItem}
            focusedItemId={focusedHubItemId}
          />
        )}

        {/* PILLAR 2: NATIONAL YOUTH DECISION PLATFORM */}
        {showDecisionPlatform && (
          <DecisionPlatformSection
            lang={lang}
            questions={pulseQuestions}
            onVotePulse={handlePulseVote}
            onOpenReport2027={() => setActiveReport(REPORTS[0])}
          />
        )}

        {/* PILLAR 3: NATIONAL YOUTH POLICY TRACKER */}
        {showPolicyTracker && (
          <PolicyTrackerSection
            lang={lang}
            bills={policyBills}
            supportedBillIds={supportedBillIds}
            onToggleSupportBill={handleToggleSupportBill}
            selectedBill={activePolicyBill}
            onSelectBill={setActivePolicyBill}
          />
        )}

        {/* NEWS & MEDIA SECTION */}
        {showNews && (
          <NewsSection
            lang={lang}
            items={NEWS_ITEMS}
            onOpenArticle={(item) => setActiveArticle(item)}
            showViewAll={activeCategory === 'home'}
            onViewAll={() => handleSelectCategory('news')}
          />
        )}

        {/* YOUTH SURVEYS & PUBLIC OPINION */}
        {showSurveys && (
          <SurveysSection
            lang={lang}
            surveys={surveys}
            activeSurveyModal={activeSurvey}
            onOpenSurvey={(survey) => setActiveSurvey(survey)}
            onCloseSurvey={() => setActiveSurvey(null)}
            onSubmitSurvey={handleSurveySubmit}
          />
        )}

        {/* YOUTH DATA & ANALYTICS */}
        {showAnalytics && (
          <DataDashboard lang={lang} extraParticipants={extraParticipants} />
        )}

        {/* REPORTS & PUBLICATIONS */}
        {showReports && (
          <ReportsSection
            lang={lang}
            reports={REPORTS}
            onOpenReport={(report) => setActiveReport(report)}
          />
        )}

        {/* YOUTH PARTICIPATION & ORGANIZATIONS */}
        {showParticipation && (
          <ParticipationSection
            lang={lang}
            organizations={YOUTH_ORGANIZATIONS}
            onOpenAbout={() => setDocModalType('about')}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onSelectCategory={handleSelectCategory}
        onOpenAbout={() => setDocModalType('about')}
        onOpenPolicyDoc={(doc) => setDocModalType(doc)}
      />

      {/* Interactive Modals */}
      <ArticleModal
        lang={lang}
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
      <YouthVoiceModal
        lang={lang}
        isOpen={voiceModalOpen}
        options={voiceOptions}
        hasVoted={hasVotedVoice}
        onVote={handleYouthVoiceVote}
        onClose={() => setVoiceModalOpen(false)}
      />
      <ReportModal
        lang={lang}
        report={activeReport}
        onClose={() => setActiveReport(null)}
      />
      <AccountModal
        lang={lang}
        isOpen={accountModalOpen}
        userName={userName}
        onLogin={(name) => setUserName(name)}
        onLogout={() => setUserName(null)}
        onClose={() => setAccountModalOpen(false)}
      />
      <InstitutionalDocModal
        lang={lang}
        docType={docModalType}
        onClose={() => setDocModalType(null)}
      />
    </div>
  );
}
