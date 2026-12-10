import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import type {
  CategoryKey,
  DecisionPulseQuestion,
  Language,
  NewsItem,
  PolicyBill,
  PolicyFocusKey,
  ReportItem,
  SurveyItem,
  YouthHubItem,
  YouthHubTab,
  YouthVoiceOption,
} from './types/portal';
import {
  BASE_ANALYTICS,
  DECISION_PULSE_QUESTIONS,
  NEWS_ITEMS,
  POLICY_BILLS,
  REPORTS,
  SURVEYS,
  YOUTH_HUB_ITEMS,
  YOUTH_ORGANIZATIONS,
  YOUTH_VOICE_OPTIONS,
} from './data/nyvData';
import { TOP_UNIVERSITIES_BY_COUNTRY } from './data/universitiesData';
import {
  computeLiveAnalytics,
  createEmptyLiveTallies,
  toggleYouthHubJoin,
  type LiveTalliesState,
} from './utils/portalLogic';
import { auth } from './firebase';
import {
  fetchMemberProfile,
  resolveMemberAvatarSrc,
  syncMemberSavedLists,
  type MemberProfile,
} from './services/userService';
import {
  applySectionOverrides,
  checkUserIsAdmin,
  fetchPortalContentOverrides,
  type AdminSectionKey,
  type PortalContentRecord,
  type ServerAdminSession,
} from './services/adminService';
import {
  fetchLiveTallies,
  loadClientActions,
  mapMemberAgeToChartBucket,
  mapProvinceToRegion,
  recordLiveTally,
  saveClientActions,
  type ClientActionState,
} from './services/tallyService';
import { Header, type NavPillarKey } from './components/Header';
import { CategoryNavigation } from './components/CategoryNavigation';
import { CivicHero } from './components/CivicHero';
import { YouthHubSection } from './components/YouthHubSection';
import { DecisionPlatformSection } from './components/DecisionPlatformSection';
import { PolicyTrackerSection } from './components/PolicyTrackerSection';
import { MemberPortalSection } from './components/MemberPortalSection';
import { NewsSection } from './components/NewsSection';
import { SurveysSection } from './components/SurveysSection';
import { DataDashboard } from './components/DataDashboard';
import { ReportsSection } from './components/ReportsSection';
import { ParticipationSection } from './components/ParticipationSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';
import {
  ArticleModal,
  InstitutionalDocModal,
  ReportModal,
  YouthVoiceModal,
} from './components/PortalModals';

export default function App() {
  const [lang, setLang] = useState<Language>('mn');
  const [activeNavPillar, setActiveNavPillar] = useState<NavPillarKey | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('home');

  // Firebase Auth & Member Profile State
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(null);
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState(false);
  const [serverAdminSession, setServerAdminSession] = useState<ServerAdminSession | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [authModalCategory, setAuthModalCategory] = useState<'member' | 'admin'>('member');

  // Admin Content Overrides & Modal State
  const [contentOverrides, setContentOverrides] = useState<PortalContentRecord[]>([]);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [adminInitialSection, setAdminInitialSection] = useState<AdminSectionKey>('hub');
  const [adminInitialEditId, setAdminInitialEditId] = useState<string | null>(null);

  const isAdmin =
    isFirebaseAdmin ||
    Boolean(serverAdminSession && serverAdminSession.expiresAt > Date.now());

  // Live Participation Tallies (server-persisted, starts at 0) & Per-Browser Action State
  const [liveTallies, setLiveTallies] = useState<LiveTalliesState>(createEmptyLiveTallies);
  const [clientActions, setClientActions] = useState<ClientActionState>(() =>
    loadClientActions()
  );

  // 3 Core Pillars State
  const [youthHubTab, setYouthHubTab] = useState<YouthHubTab>('university');
  const [youthHubItems, setYouthHubItems] = useState<YouthHubItem[]>(YOUTH_HUB_ITEMS);
  const [savedUniversityIds, setSavedUniversityIds] = useState<string[]>([]);
  const [externalSelectedUniId, setExternalSelectedUniId] = useState<string | null>(null);
  const [policyFocusFilter, setPolicyFocusFilter] = useState<PolicyFocusKey | 'all'>('all');
  const [supportedBillIds, setSupportedBillIds] = useState<string[]>(
    () => clientActions.supportedBillIds
  );
  const [concernedBillIds, setConcernedBillIds] = useState<string[]>(
    () => clientActions.concernedBillIds
  );
  const [activePolicyBill, setActivePolicyBill] = useState<PolicyBill | null>(null);

  // Modals
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [activeSurvey, setActiveSurvey] = useState<SurveyItem | null>(null);
  const [activeReport, setActiveReport] = useState<ReportItem | null>(null);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [docModalType, setDocModalType] = useState<'about' | 'privacy' | 'terms' | null>(null);

  useEffect(() => {
    fetchPortalContentOverrides()
      .then((records) => setContentOverrides(records))
      .catch(() => {
        // Keep seed defaults if overrides collection is empty or unreachable
      });

    fetchLiveTallies()
      .then((tallies) => setLiveTallies(tallies))
      .catch(() => {
        // Keep clean 0 tallies on network issue
      });
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (user) {
        try {
          const [profile, adminFlag] = await Promise.all([
            fetchMemberProfile(user.uid),
            checkUserIsAdmin(user),
          ]);
          setIsFirebaseAdmin(adminFlag);
          setMemberProfile(profile);
          if (profile) {
            setSavedUniversityIds(profile.savedUniversityIds);
            setSupportedBillIds((prev) =>
              Array.from(new Set([...prev, ...profile.supportedBillIds]))
            );
            setConcernedBillIds((prev) =>
              Array.from(new Set([...prev, ...profile.concernedBillIds]))
            );
            if (profile.joinedHubIds.length > 0) {
              setYouthHubItems((prev) =>
                prev.map((item) => ({
                  ...item,
                  joined: profile.joinedHubIds.includes(item.id) || item.joined,
                }))
              );
            }
          }
        } catch {
          setMemberProfile(null);
          setIsFirebaseAdmin(false);
        }
      } else {
        setMemberProfile(null);
        setIsFirebaseAdmin(false);
        setSavedUniversityIds([]);
      }
    });
    return () => unsub();
  }, []);

  const seedIdsBySection = useMemo<Record<AdminSectionKey, Set<string>>>(
    () => ({
      hub: new Set(YOUTH_HUB_ITEMS.map((i) => i.id)),
      pulse: new Set(DECISION_PULSE_QUESTIONS.map((i) => i.id)),
      policy: new Set(POLICY_BILLS.map((i) => i.id)),
      survey: new Set(SURVEYS.map((i) => i.id)),
      news: new Set(NEWS_ITEMS.map((i) => i.id)),
      report: new Set(REPORTS.map((i) => i.id)),
      org: new Set(YOUTH_ORGANIZATIONS.map((i) => i.id)),
    }),
    []
  );

  const effectiveHubItems = useMemo(
    () => applySectionOverrides(youthHubItems, contentOverrides, 'hub'),
    [youthHubItems, contentOverrides]
  );

  const hasVotedVoice = Boolean(clientActions.voiceVotedOptionId);

  const effectiveVoiceOptions = useMemo<YouthVoiceOption[]>(
    () =>
      YOUTH_VOICE_OPTIONS.map((opt) => ({
        ...opt,
        votes: Math.max(0, opt.votes + (liveTallies.voiceVotes[opt.id] ?? 0)),
      })),
    [liveTallies.voiceVotes]
  );

  const effectivePulseQuestions = useMemo<DecisionPulseQuestion[]>(() => {
    const merged = applySectionOverrides(DECISION_PULSE_QUESTIONS, contentOverrides, 'pulse');
    return merged.map((q) => {
      const votedOpt = clientActions.pulseVotedMap[q.id];
      const qTallies = liveTallies.pulseVotes[q.id] ?? {};
      return {
        ...q,
        ...(votedOpt ? { votedOptionId: votedOpt } : {}),
        options: q.options.map((opt) => ({
          ...opt,
          votes: Math.max(0, opt.votes + (qTallies[opt.id] ?? 0)),
        })),
      };
    });
  }, [contentOverrides, clientActions.pulseVotedMap, liveTallies.pulseVotes]);

  const effectivePolicyBills = useMemo<PolicyBill[]>(() => {
    const merged = applySectionOverrides(POLICY_BILLS, contentOverrides, 'policy');
    return merged.map((b) => ({
      ...b,
      supportersCount: Math.max(
        0,
        b.supportersCount + (liveTallies.policySupport[b.id] ?? 0)
      ),
      concernCount: Math.max(
        0,
        b.concernCount + (liveTallies.policyConcern[b.id] ?? 0)
      ),
    }));
  }, [contentOverrides, liveTallies.policySupport, liveTallies.policyConcern]);

  const effectiveSurveys = useMemo<SurveyItem[]>(() => {
    const merged = applySectionOverrides(SURVEYS, contentOverrides, 'survey');
    return merged.map((s) => ({
      ...s,
      participantsCount: Math.max(
        0,
        s.participantsCount + (liveTallies.surveyCounts[s.id] ?? 0)
      ),
      status: clientActions.completedSurveyIds.includes(s.id) ? 'completed' : s.status,
    }));
  }, [contentOverrides, clientActions.completedSurveyIds, liveTallies.surveyCounts]);

  const effectiveNewsItems = useMemo(
    () => applySectionOverrides(NEWS_ITEMS, contentOverrides, 'news'),
    [contentOverrides]
  );

  const effectiveReports = useMemo(
    () => applySectionOverrides(REPORTS, contentOverrides, 'report'),
    [contentOverrides]
  );

  const effectiveOrganizations = useMemo(
    () => applySectionOverrides(YOUTH_ORGANIZATIONS, contentOverrides, 'org'),
    [contentOverrides]
  );

  const liveAnalytics = useMemo(
    () =>
      computeLiveAnalytics(
        BASE_ANALYTICS,
        liveTallies,
        effectiveSurveys,
        effectiveVoiceOptions,
        effectivePulseQuestions,
        effectivePolicyBills,
        effectiveReports.length
      ),
    [
      liveTallies,
      effectiveSurveys,
      effectiveVoiceOptions,
      effectivePulseQuestions,
      effectivePolicyBills,
      effectiveReports.length,
    ]
  );

  const allUniversities = useMemo(
    () => Object.values(TOP_UNIVERSITIES_BY_COUNTRY).flat(),
    []
  );

  const savedUniversities = useMemo(
    () => allUniversities.filter((u) => savedUniversityIds.includes(u.id)),
    [allUniversities, savedUniversityIds]
  );

  const joinedHubIds = useMemo(
    () => youthHubItems.filter((item) => item.joined).map((item) => item.id),
    [youthHubItems]
  );

  const openAuthModal = (
    mode: 'login' | 'register',
    category: 'member' | 'admin' = 'member'
  ) => {
    setAuthModalMode(mode);
    setAuthModalCategory(category);
    setAuthModalOpen(true);
  };

  const openAdminFor = (section: AdminSectionKey, editId: string | null = null) => {
    setAdminInitialSection(section);
    setAdminInitialEditId(editId);
    setAdminPanelOpen(true);
  };

  const handleAdminRecordChanged = (
    record: PortalContentRecord | null,
    deletedMeta?: { section: AdminSectionKey; targetId: string }
  ) => {
    if (record) {
      setContentOverrides((prev) => {
        const idx = prev.findIndex((r) => r.recordId === record.recordId);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = record;
          return copy;
        }
        return [record, ...prev];
      });
    } else if (deletedMeta) {
      setContentOverrides((prev) =>
        prev.filter(
          (r) =>
            !(r.section === deletedMeta.section && r.targetId === deletedMeta.targetId)
        )
      );
    }
  };

  const userRegion = mapProvinceToRegion(memberProfile?.region);
  const userAgeBucket = mapMemberAgeToChartBucket(memberProfile?.ageGroup);

  const handleSurveySubmit = (surveyId: string) => {
    if (clientActions.completedSurveyIds.includes(surveyId)) return;

    const nextActions: ClientActionState = {
      ...clientActions,
      completedSurveyIds: [...clientActions.completedSurveyIds, surveyId],
    };
    setClientActions(nextActions);
    saveClientActions(nextActions);

    setLiveTallies((prev) => ({
      ...prev,
      surveyCounts: {
        ...prev.surveyCounts,
        [surveyId]: (prev.surveyCounts[surveyId] ?? 0) + 1,
      },
      regionHits: {
        ...prev.regionHits,
        [userRegion]: (prev.regionHits[userRegion] ?? 0) + 1,
      },
      ageHits: {
        ...prev.ageHits,
        [userAgeBucket]: (prev.ageHits[userAgeBucket] ?? 0) + 1,
      },
    }));

    setActiveSurvey((prev) =>
      prev && prev.id === surveyId
        ? {
            ...prev,
            participantsCount: prev.participantsCount + 1,
            status: 'completed',
          }
        : prev
    );

    void recordLiveTally({
      kind: 'survey',
      targetId: surveyId,
      region: userRegion,
      ageGroup: userAgeBucket,
    }).then((updated) => {
      if (updated) setLiveTallies(updated);
    });
  };

  const handleYouthVoiceVote = (optionId: string) => {
    if (clientActions.voiceVotedOptionId) return;

    const nextActions: ClientActionState = {
      ...clientActions,
      voiceVotedOptionId: optionId,
    };
    setClientActions(nextActions);
    saveClientActions(nextActions);

    setLiveTallies((prev) => ({
      ...prev,
      voiceVotes: {
        ...prev.voiceVotes,
        [optionId]: (prev.voiceVotes[optionId] ?? 0) + 1,
      },
      regionHits: {
        ...prev.regionHits,
        [userRegion]: (prev.regionHits[userRegion] ?? 0) + 1,
      },
      ageHits: {
        ...prev.ageHits,
        [userAgeBucket]: (prev.ageHits[userAgeBucket] ?? 0) + 1,
      },
    }));

    void recordLiveTally({
      kind: 'voice',
      targetId: optionId,
      region: userRegion,
      ageGroup: userAgeBucket,
    }).then((updated) => {
      if (updated) setLiveTallies(updated);
    });
  };

  const handlePulseVote = (questionId: string, optionId: string) => {
    if (clientActions.pulseVotedMap[questionId]) return;

    const nextActions: ClientActionState = {
      ...clientActions,
      pulseVotedMap: { ...clientActions.pulseVotedMap, [questionId]: optionId },
    };
    setClientActions(nextActions);
    saveClientActions(nextActions);

    setLiveTallies((prev) => {
      const qMap = prev.pulseVotes[questionId] ?? {};
      return {
        ...prev,
        pulseVotes: {
          ...prev.pulseVotes,
          [questionId]: {
            ...qMap,
            [optionId]: (qMap[optionId] ?? 0) + 1,
          },
        },
        regionHits: {
          ...prev.regionHits,
          [userRegion]: (prev.regionHits[userRegion] ?? 0) + 1,
        },
        ageHits: {
          ...prev.ageHits,
          [userAgeBucket]: (prev.ageHits[userAgeBucket] ?? 0) + 1,
        },
      };
    });

    void recordLiveTally({
      kind: 'pulse',
      targetId: questionId,
      optionId,
      region: userRegion,
      ageGroup: userAgeBucket,
    }).then((updated) => {
      if (updated) setLiveTallies(updated);
    });
  };

  const handleToggleJoinHub = (itemId: string) => {
    setYouthHubItems((prev) => {
      const next = toggleYouthHubJoin(prev, itemId);
      if (authReady && firebaseUser && memberProfile) {
        const nextJoinedIds = next.filter((i) => i.joined).map((i) => i.id);
        void syncMemberSavedLists(firebaseUser.uid, { joinedHubIds: nextJoinedIds });
      }
      return next;
    });
  };

  const handleToggleSaveUniversity = (uniId: string) => {
    if (!firebaseUser || !memberProfile) {
      openAuthModal('register');
      return;
    }
    setSavedUniversityIds((prev) => {
      const next = prev.includes(uniId)
        ? prev.filter((id) => id !== uniId)
        : [...prev, uniId];
      void syncMemberSavedLists(firebaseUser.uid, { savedUniversityIds: next });
      return next;
    });
  };

  const handleToggleSupportBill = (billId: string) => {
    const isCurrentlySupported = supportedBillIds.includes(billId);
    const delta: 1 | -1 = isCurrentlySupported ? -1 : 1;
    const next = isCurrentlySupported
      ? supportedBillIds.filter((id) => id !== billId)
      : [...supportedBillIds, billId];

    setSupportedBillIds(next);
    const nextActions: ClientActionState = {
      ...clientActions,
      supportedBillIds: next,
    };
    setClientActions(nextActions);
    saveClientActions(nextActions);

    if (authReady && firebaseUser && memberProfile) {
      void syncMemberSavedLists(firebaseUser.uid, { supportedBillIds: next });
    }

    setLiveTallies((prev) => ({
      ...prev,
      policySupport: {
        ...prev.policySupport,
        [billId]: Math.max(0, (prev.policySupport[billId] ?? 0) + delta),
      },
      ...(delta === 1
        ? {
            regionHits: {
              ...prev.regionHits,
              [userRegion]: (prev.regionHits[userRegion] ?? 0) + 1,
            },
            ageHits: {
              ...prev.ageHits,
              [userAgeBucket]: (prev.ageHits[userAgeBucket] ?? 0) + 1,
            },
          }
        : {}),
    }));

    void recordLiveTally({
      kind: 'policy_support',
      targetId: billId,
      delta,
      ...(delta === 1 ? { region: userRegion, ageGroup: userAgeBucket } : {}),
    }).then((updated) => {
      if (updated) setLiveTallies(updated);
    });
  };

  const handleToggleConcernBill = (billId: string) => {
    const isCurrentlyConcerned = concernedBillIds.includes(billId);
    const delta: 1 | -1 = isCurrentlyConcerned ? -1 : 1;
    const next = isCurrentlyConcerned
      ? concernedBillIds.filter((id) => id !== billId)
      : [...concernedBillIds, billId];

    setConcernedBillIds(next);
    const nextActions: ClientActionState = {
      ...clientActions,
      concernedBillIds: next,
    };
    setClientActions(nextActions);
    saveClientActions(nextActions);

    if (authReady && firebaseUser && memberProfile) {
      void syncMemberSavedLists(firebaseUser.uid, { concernedBillIds: next });
    }

    setLiveTallies((prev) => ({
      ...prev,
      policyConcern: {
        ...prev.policyConcern,
        [billId]: Math.max(0, (prev.policyConcern[billId] ?? 0) + delta),
      },
      ...(delta === 1
        ? {
            regionHits: {
              ...prev.regionHits,
              [userRegion]: (prev.regionHits[userRegion] ?? 0) + 1,
            },
            ageHits: {
              ...prev.ageHits,
              [userAgeBucket]: (prev.ageHits[userAgeBucket] ?? 0) + 1,
            },
          }
        : {}),
    }));

    void recordLiveTally({
      kind: 'policy_concern',
      targetId: billId,
      delta,
      ...(delta === 1 ? { region: userRegion, ageGroup: userAgeBucket } : {}),
    }).then((updated) => {
      if (updated) setLiveTallies(updated);
    });
  };

  const handleSelectHome = () => {
    setActiveNavPillar(null);
    setActiveCategory('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNavPillar = (pillar: NavPillarKey) => {
    setActiveNavPillar(pillar);
    if (pillar === 'youthhub') {
      setActiveCategory('youthhub');
    } else if (pillar === 'decision') {
      setActiveCategory('decision');
    } else {
      setActiveCategory('policy');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: CategoryKey) => {
    setActiveCategory(category);
    if (category === 'home') {
      setActiveNavPillar(null);
    } else if (category === 'youthhub') {
      setActiveNavPillar('youthhub');
    } else if (
      category === 'decision' ||
      category === 'surveys' ||
      category === 'statistics' ||
      category === 'reports'
    ) {
      setActiveNavPillar('decision');
    } else if (category === 'policy') {
      setActiveNavPillar('policy');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const displayUserName =
    memberProfile?.fullName || firebaseUser?.displayName || null;

  const userAvatarSrc = resolveMemberAvatarSrc(
    firebaseUser?.uid,
    memberProfile?.photoUrl ?? firebaseUser?.photoURL
  );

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
    <div id="top" className="min-h-screen flex flex-col bg-[#F3F1EC] text-[#0B132B]">
      <Header
        lang={lang}
        activeNavPillar={activeNavPillar}
        onSelectHome={handleSelectHome}
        onSelectNavPillar={handleSelectNavPillar}
        onToggleLanguage={setLang}
        onOpenAuth={openAuthModal}
        userName={displayUserName}
        userAvatarSrc={userAvatarSrc}
        isAdmin={isAdmin}
        onOpenAdmin={() => openAdminFor('hub')}
      />

      <CategoryNavigation
        lang={lang}
        activeNavPillar={activeNavPillar}
        activeCategory={activeCategory}
        youthHubTab={youthHubTab}
        policyFocusFilter={policyFocusFilter}
        onSelectYouthHubTab={(tab) => {
          setYouthHubTab(tab);
          setActiveCategory('youthhub');
        }}
        onSelectDecisionCategory={(category) => setActiveCategory(category)}
        onSelectPolicyFocus={(focus) => {
          setPolicyFocusFilter(focus);
          setActiveCategory('policy');
        }}
      />

      <main className="flex-1 w-full">
        {/* ARCHITECTURAL CIVIC PLATFORM HERO */}
        {showHomeHero && (
          <CivicHero
            lang={lang}
            voiceOptions={effectiveVoiceOptions}
            hasVotedVoice={hasVotedVoice}
            userName={displayUserName}
            onSelectPillar={handleSelectNavPillar}
            onOpenDecisionCharts={() => {
              const el = document.getElementById('section-decision-platform');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onOpenVoiceModal={() => setVoiceModalOpen(true)}
            onOpenAuth={openAuthModal}
          />
        )}

        {/* DECISION COMMITTEE: PROMINENT CHARTS SPOTLIGHT + VOTING */}
        {showDecisionPlatform && (
          <DecisionPlatformSection
            lang={lang}
            questions={effectivePulseQuestions}
            bills={effectivePolicyBills}
            analytics={liveAnalytics}
            onVotePulse={handlePulseVote}
            onOpenReport2027={() => setActiveReport(effectiveReports[0] ?? REPORTS[0])}
            onJumpToFullAnalytics={() => {
              const el = document.getElementById('section-analytics');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('pulse')}
            onAdminEdit={(id) => openAdminFor('pulse', id)}
          />
        )}

        {/* FULL 5-CHART NATIONAL ANALYTICS DASHBOARD */}
        {showAnalytics && (
          <DataDashboard lang={lang} analytics={liveAnalytics} />
        )}

        {/* YOUTHHUB MONGOLIA & 100 ORIGINAL-LANGUAGE UNIVERSITIES */}
        {showYouthHub && (
          <YouthHubSection
            lang={lang}
            items={effectiveHubItems}
            activeTab={youthHubTab}
            onSelectTab={(tab) => setYouthHubTab(tab)}
            onToggleJoin={handleToggleJoinHub}
            savedUniversityIds={savedUniversityIds}
            onToggleSaveUniversity={handleToggleSaveUniversity}
            externalSelectedUniId={externalSelectedUniId}
            onClearExternalSelectedUni={() => setExternalSelectedUniId(null)}
            hideInlineTabs={activeNavPillar === 'youthhub'}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('hub')}
            onAdminEdit={(id) => openAdminFor('hub', id)}
          />
        )}

        {/* NATIONAL YOUTH POLICY TRACKER (Real Mongolian Laws · Pros & Cons · -18) */}
        {showPolicyTracker && (
          <PolicyTrackerSection
            lang={lang}
            bills={effectivePolicyBills}
            supportedBillIds={supportedBillIds}
            concernedBillIds={concernedBillIds}
            onToggleSupportBill={handleToggleSupportBill}
            onToggleConcernBill={handleToggleConcernBill}
            selectedBill={activePolicyBill}
            onSelectBill={setActivePolicyBill}
            focusFilter={policyFocusFilter}
            onFocusFilterChange={setPolicyFocusFilter}
            currentUserUid={firebaseUser?.uid ?? null}
            currentUserName={displayUserName}
            currentUserAgeGroup={memberProfile?.ageGroup ?? '18_25'}
            onRequireAuth={() => openAuthModal('register')}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('policy')}
            onAdminEdit={(id) => openAdminFor('policy', id)}
          />
        )}

        {/* VISIBLE MEMBER REGISTRATION & LOGIN PORTAL SECTION */}
        <MemberPortalSection
          lang={lang}
          memberProfile={memberProfile}
          isAuthenticated={Boolean(firebaseUser)}
          userAvatarSrc={userAvatarSrc}
          isAdmin={isAdmin}
          savedUniCount={savedUniversityIds.length}
          joinedHubCount={joinedHubIds.length}
          policyActionCount={supportedBillIds.length + concernedBillIds.length}
          onOpenAuth={openAuthModal}
          onOpenAdmin={() => openAdminFor('hub')}
        />

        {/* YOUTH SURVEYS & PUBLIC OPINION */}
        {showSurveys && (
          <SurveysSection
            lang={lang}
            surveys={effectiveSurveys}
            activeSurveyModal={activeSurvey}
            onOpenSurvey={(survey) => setActiveSurvey(survey)}
            onCloseSurvey={() => setActiveSurvey(null)}
            onSubmitSurvey={handleSurveySubmit}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('survey')}
            onAdminEdit={(id) => openAdminFor('survey', id)}
          />
        )}

        {/* REPORTS & PUBLICATIONS */}
        {showReports && (
          <ReportsSection
            lang={lang}
            reports={effectiveReports}
            onOpenReport={(report) => setActiveReport(report)}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('report')}
            onAdminEdit={(id) => openAdminFor('report', id)}
          />
        )}

        {/* POLICY BRIEFINGS & UPDATES */}
        {showNews && (
          <NewsSection
            lang={lang}
            items={effectiveNewsItems}
            onOpenArticle={(item) => setActiveArticle(item)}
            showViewAll={activeCategory === 'home'}
            onViewAll={() => handleSelectCategory('news')}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('news')}
            onAdminEdit={(id) => openAdminFor('news', id)}
          />
        )}

        {/* YOUTH PARTICIPATION & ORGANIZATIONS */}
        {showParticipation && (
          <ParticipationSection
            lang={lang}
            organizations={effectiveOrganizations}
            onOpenAbout={() => setDocModalType('about')}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('org')}
            onAdminEdit={(id) => openAdminFor('org', id)}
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
        options={effectiveVoiceOptions}
        hasVoted={hasVotedVoice}
        onVote={handleYouthVoiceVote}
        onClose={() => setVoiceModalOpen(false)}
      />
      <ReportModal
        lang={lang}
        report={activeReport}
        onClose={() => setActiveReport(null)}
      />
      <AuthModal
        lang={lang}
        isOpen={authModalOpen}
        initialMode={authModalMode}
        initialCategory={authModalCategory}
        firebaseUser={firebaseUser}
        memberProfile={memberProfile}
        serverAdminSession={serverAdminSession}
        isFirebaseAdmin={isFirebaseAdmin}
        savedUniversities={savedUniversities}
        joinedHubCount={joinedHubIds.length}
        policyActionCount={supportedBillIds.length + concernedBillIds.length}
        onProfileSaved={(profile) => setMemberProfile(profile)}
        onServerAdminLogin={(session) => setServerAdminSession(session)}
        onServerAdminLogout={() => {
          setServerAdminSession(null);
          setAdminPanelOpen(false);
        }}
        onOpenAdminConsole={() => openAdminFor('hub')}
        onOpenUniversity={(uni) => {
          setYouthHubTab('university');
          setActiveNavPillar('youthhub');
          setActiveCategory('youthhub');
          setExternalSelectedUniId(uni.id);
        }}
        onClose={() => setAuthModalOpen(false)}
      />
      {isAdmin && (
        <AdminPanel
          lang={lang}
          isOpen={adminPanelOpen}
          initialSection={adminInitialSection}
          initialEditId={adminInitialEditId}
          adminUid={firebaseUser?.uid ?? null}
          adminEmail={
            serverAdminSession?.username ?? firebaseUser?.email ?? 'NYV Admin'
          }
          serverAdminToken={serverAdminSession?.token ?? null}
          seedIdsBySection={seedIdsBySection}
          hubItems={effectiveHubItems}
          pulseQuestions={effectivePulseQuestions}
          policyBills={effectivePolicyBills}
          surveys={effectiveSurveys}
          newsItems={effectiveNewsItems}
          reports={effectiveReports}
          organizations={effectiveOrganizations}
          onRecordChanged={handleAdminRecordChanged}
          onClose={() => setAdminPanelOpen(false)}
        />
      )}
      <InstitutionalDocModal
        lang={lang}
        docType={docModalType}
        onClose={() => setDocModalType(null)}
      />
    </div>
  );
}
