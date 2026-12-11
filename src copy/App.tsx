import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import type {
  CategoryKey,
  DecisionPulseQuestion,
  Language,
  NewsItem,
  PolicyBill,
  PolicyFocusKey,
  PortalAlert,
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
  evaluateVotingEligibility,
  evaluateYouthHubAccess,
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
  fetchMyCouponStatus,
  redeemCouponCode,
  type CouponRedeemResult,
  type CouponRedemptionStatus,
} from './services/couponService';
import {
  createEmptyClientActions,
  fetchLiveTallies,
  fetchUserRecordedActions,
  mapMemberAgeToChartBucket,
  mapProvinceToRegion,
  recordLiveTally,
  saveClientActions,
  type ClientActionState,
} from './services/tallyService';
import { AlertSystem } from './components/AlertSystem';
import { Header, type NavPillarKey } from './components/Header';
import { CategoryNavigation } from './components/CategoryNavigation';
import { CivicHero } from './components/CivicHero';
import { HomeIntroSection } from './components/HomeIntroSection';
import { YouthHubSection } from './components/YouthHubSection';
import { DecisionPlatformSection } from './components/DecisionPlatformSection';
import { PolicyTrackerSection } from './components/PolicyTrackerSection';
import { MemberPortalSection } from './components/MemberPortalSection';
import { SurveysSection } from './components/SurveysSection';
import { DataDashboard } from './components/DataDashboard';
import { ReportsSection } from './components/ReportsSection';
import { ParticipationSection } from './components/ParticipationSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';
import {
  InstitutionalDocModal,
  ReportModal,
  YouthVoiceModal,
} from './components/PortalModals';

export default function App() {
  const [lang, setLang] = useState<Language>('mn');
  const [activeNavPillar, setActiveNavPillar] = useState<NavPillarKey | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('home');

  // Toast / Alert Queue
  const [alerts, setAlerts] = useState<PortalAlert[]>([]);

  // Firebase Auth & Member Profile State
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(null);
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState(false);
  const [serverAdminSession, setServerAdminSession] = useState<ServerAdminSession | null>(null);
  const [serverCouponStatus, setServerCouponStatus] = useState<CouponRedemptionStatus>({
    unlocked: false,
    redeemedCouponCode: null,
    unlockedAt: null,
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [authModalCategory, setAuthModalCategory] = useState<'member' | 'admin'>('member');

  // Admin Content Overrides & Modal State
  const [contentOverrides, setContentOverrides] = useState<PortalContentRecord[]>([]);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [adminInitialSection, setAdminInitialSection] = useState<AdminSectionKey | 'coupons'>('hub');
  const [adminInitialEditId, setAdminInitialEditId] = useState<string | null>(null);

  const isAdmin =
    isFirebaseAdmin ||
    Boolean(serverAdminSession && serverAdminSession.expiresAt > Date.now());

  // Live Participation Tallies (server-persisted) & Authenticated User Action State
  const [liveTallies, setLiveTallies] = useState<LiveTalliesState>(createEmptyLiveTallies);
  const [clientActions, setClientActions] = useState<ClientActionState>(createEmptyClientActions);

  // 3 Core Pillars State
  const [youthHubTab, setYouthHubTab] = useState<YouthHubTab>('university');
  const [youthHubItems, setYouthHubItems] = useState<YouthHubItem[]>(YOUTH_HUB_ITEMS);
  const [savedUniversityIds, setSavedUniversityIds] = useState<string[]>([]);
  const [externalSelectedUniId, setExternalSelectedUniId] = useState<string | null>(null);
  const [policyFocusFilter, setPolicyFocusFilter] = useState<PolicyFocusKey | 'all'>('all');
  const [supportedBillIds, setSupportedBillIds] = useState<string[]>([]);
  const [concernedBillIds, setConcernedBillIds] = useState<string[]>([]);
  const [activePolicyBill, setActivePolicyBill] = useState<PolicyBill | null>(null);

  // Modals
  const [activeSurvey, setActiveSurvey] = useState<SurveyItem | null>(null);
  const [activeReport, setActiveReport] = useState<ReportItem | null>(null);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [docModalType, setDocModalType] = useState<'about' | 'methodology' | 'privacy' | 'terms' | null>(null);

  const dismissAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const pushAlert = useCallback(
    (
      severity: PortalAlert['severity'],
      title: string,
      message: string,
      action?: { label: string; onClick: () => void }
    ) => {
      const id = `alert_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const entry: PortalAlert = {
        id,
        severity,
        title,
        message,
        ...(action ? { actionLabel: action.label, onAction: action.onClick } : {}),
      };
      setAlerts((prev) => [...prev.slice(-3), entry]);
      window.setTimeout(() => {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
      }, 6500);
    },
    []
  );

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
          const [profile, adminFlag, couponStatus, recordedActions] = await Promise.all([
            fetchMemberProfile(user.uid),
            checkUserIsAdmin(user),
            fetchMyCouponStatus(user),
            fetchUserRecordedActions(user),
          ]);
          setIsFirebaseAdmin(adminFlag);
          setMemberProfile(profile);
          setServerCouponStatus(couponStatus);

          const mergedSupported = Array.from(
            new Set([
              ...recordedActions.supportedBillIds,
              ...(profile?.supportedBillIds ?? []),
            ])
          );
          const mergedConcerned = Array.from(
            new Set([
              ...recordedActions.concernedBillIds,
              ...(profile?.concernedBillIds ?? []),
            ])
          );
          const nextClientActions: ClientActionState = {
            ...recordedActions,
            supportedBillIds: mergedSupported,
            concernedBillIds: mergedConcerned,
          };
          setClientActions(nextClientActions);
          setSupportedBillIds(mergedSupported);
          setConcernedBillIds(mergedConcerned);
          setSavedUniversityIds(profile?.savedUniversityIds ?? []);
          setYouthHubItems(
            YOUTH_HUB_ITEMS.map((item) => ({
              ...item,
              joined: Boolean(profile?.joinedHubIds.includes(item.id)),
            }))
          );
        } catch {
          setMemberProfile(null);
          setIsFirebaseAdmin(false);
          setServerCouponStatus({ unlocked: false, redeemedCouponCode: null, unlockedAt: null });
          setClientActions(createEmptyClientActions());
          setSupportedBillIds([]);
          setConcernedBillIds([]);
          setSavedUniversityIds([]);
        }
      } else {
        setMemberProfile(null);
        setIsFirebaseAdmin(false);
        setServerCouponStatus({ unlocked: false, redeemedCouponCode: null, unlockedAt: null });
        setClientActions(createEmptyClientActions());
        setSupportedBillIds([]);
        setConcernedBillIds([]);
        setSavedUniversityIds([]);
        setYouthHubItems(YOUTH_HUB_ITEMS.map((item) => ({ ...item, joined: false })));
      }
    });
    return () => unsub();
  }, []);

  const votingEligibility = useMemo(
    () =>
      evaluateVotingEligibility({
        isAuthenticated: Boolean(firebaseUser),
        isEmailVerified: Boolean(firebaseUser?.emailVerified),
        hasMemberProfile: Boolean(memberProfile),
      }),
    [firebaseUser, memberProfile]
  );

  const effectiveYouthHubUnlocked = Boolean(
    memberProfile?.youthHubUnlocked || serverCouponStatus.unlocked
  );
  const effectiveCouponCode =
    memberProfile?.redeemedCouponCode ?? serverCouponStatus.redeemedCouponCode ?? null;

  const youthHubAccess = useMemo(
    () =>
      evaluateYouthHubAccess({
        isAuthenticated: Boolean(firebaseUser),
        isEmailVerified: Boolean(firebaseUser?.emailVerified),
        hasMemberProfile: Boolean(memberProfile),
        youthHubUnlocked: effectiveYouthHubUnlocked,
        redeemedCouponCode: effectiveCouponCode,
        isAdmin,
      }),
    [firebaseUser, memberProfile, effectiveYouthHubUnlocked, effectiveCouponCode, isAdmin]
  );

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

  const effectiveNewsItems = useMemo<NewsItem[]>(
    () => applySectionOverrides(NEWS_ITEMS, contentOverrides, 'news'),
    [contentOverrides]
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

  const publicSurveys = useMemo(
    () =>
      effectiveSurveys.filter(
        (s) => s.workflowStatus !== 'draft' && s.workflowStatus !== 'archived'
      ),
    [effectiveSurveys]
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

  const openAuthModal = useCallback(
    (mode: 'login' | 'register', category: 'member' | 'admin' = 'member') => {
      setAuthModalMode(mode);
      setAuthModalCategory(category);
      setAuthModalOpen(true);
    },
    []
  );

  const openAdminFor = (section: AdminSectionKey | 'coupons', editId: string | null = null) => {
    setAdminInitialSection(section);
    setAdminInitialEditId(editId);
    setAdminPanelOpen(true);
  };

  const notifyVotingBlocked = useCallback(() => {
    const ctaMode: 'login' | 'register' = !firebaseUser ? 'register' : 'login';
    pushAlert(
      'warning',
      votingEligibility.title?.[lang] ??
        (lang === 'mn' ? 'Санал өгөх эрхгүй байна' : 'Voting Restricted'),
      votingEligibility.message?.[lang] ??
        (lang === 'mn'
          ? 'Зөвхөн бүртгэл баталгаажуулсан гишүүн санал өгнө.'
          : 'Registered and verified members only.'),
      {
        label:
          lang === 'mn'
            ? !firebaseUser
              ? 'Бүртгүүлэх / Нэвтрэх'
              : 'Бүртгэл шалгах'
            : !firebaseUser
            ? 'Register / Sign In'
            : 'Verify Account',
        onClick: () => openAuthModal(ctaMode, 'member'),
      }
    );
    openAuthModal(ctaMode, 'member');
  }, [firebaseUser, lang, openAuthModal, pushAlert, votingEligibility]);

  const notifyYouthHubBlocked = useCallback(() => {
    pushAlert(
      'warning',
      youthHubAccess.title?.[lang] ??
        (lang === 'mn' ? 'Youth Hub эрх хаалттай байна' : 'Youth Hub Locked'),
      youthHubAccess.message?.[lang] ??
        (lang === 'mn'
          ? 'Youth Hub ашиглахын тулд купон код идэвхжүүлнэ үү.'
          : 'Redeem a valid coupon code to access Youth Hub.'),
      !firebaseUser
        ? {
            label: lang === 'mn' ? 'Бүртгүүлэх / Нэвтрэх' : 'Register / Sign In',
            onClick: () => openAuthModal('register', 'member'),
          }
        : undefined
    );
  }, [firebaseUser, lang, openAuthModal, pushAlert, youthHubAccess]);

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
    if (!votingEligibility.allowed) {
      notifyVotingBlocked();
      return;
    }
    if (clientActions.completedSurveyIds.includes(surveyId)) return;

    const prevActions = clientActions;
    const nextActions: ClientActionState = {
      ...clientActions,
      completedSurveyIds: [...clientActions.completedSurveyIds, surveyId],
    };
    setClientActions(nextActions);
    saveClientActions(firebaseUser?.uid, nextActions);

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

    void recordLiveTally(
      {
        kind: 'survey',
        targetId: surveyId,
        region: userRegion,
        ageGroup: userAgeBucket,
      },
      firebaseUser
    ).then((res) => {
      if (res.tallies) {
        setLiveTallies(res.tallies);
      } else if (res.error) {
        setClientActions(prevActions);
        saveClientActions(firebaseUser?.uid, prevActions);
        void fetchLiveTallies().then(setLiveTallies);
        pushAlert(
          'error',
          lang === 'mn' ? 'Санал бүртгэгдсэнгүй' : 'Vote not recorded',
          res.error
        );
      }
    });
  };

  const handleYouthVoiceVote = (optionId: string) => {
    if (!votingEligibility.allowed) {
      notifyVotingBlocked();
      return;
    }
    if (clientActions.voiceVotedOptionId) return;

    const prevActions = clientActions;
    const nextActions: ClientActionState = {
      ...clientActions,
      voiceVotedOptionId: optionId,
    };
    setClientActions(nextActions);
    saveClientActions(firebaseUser?.uid, nextActions);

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

    void recordLiveTally(
      {
        kind: 'voice',
        targetId: optionId,
        region: userRegion,
        ageGroup: userAgeBucket,
      },
      firebaseUser
    ).then((res) => {
      if (res.tallies) {
        setLiveTallies(res.tallies);
        pushAlert(
          'success',
          lang === 'mn' ? 'Санал бүртгэгдлээ' : 'Vote Recorded',
          lang === 'mn'
            ? 'Таны санал үндэсний дуу хоолойд амжилттай нэмэгдлээ.'
            : 'Your vote has been recorded.'
        );
      } else if (res.error) {
        setClientActions(prevActions);
        saveClientActions(firebaseUser?.uid, prevActions);
        void fetchLiveTallies().then(setLiveTallies);
        pushAlert(
          'error',
          lang === 'mn' ? 'Санал өгөх эрхгүй эсвэл алдаа гарлаа' : 'Voting failed',
          res.error
        );
      }
    });
  };

  const handlePulseVote = (questionId: string, optionId: string) => {
    if (!votingEligibility.allowed) {
      notifyVotingBlocked();
      return;
    }
    if (clientActions.pulseVotedMap[questionId]) return;

    const prevActions = clientActions;
    const nextActions: ClientActionState = {
      ...clientActions,
      pulseVotedMap: { ...clientActions.pulseVotedMap, [questionId]: optionId },
    };
    setClientActions(nextActions);
    saveClientActions(firebaseUser?.uid, nextActions);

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

    void recordLiveTally(
      {
        kind: 'pulse',
        targetId: questionId,
        optionId,
        region: userRegion,
        ageGroup: userAgeBucket,
      },
      firebaseUser
    ).then((res) => {
      if (res.tallies) {
        setLiveTallies(res.tallies);
      } else if (res.error) {
        setClientActions(prevActions);
        saveClientActions(firebaseUser?.uid, prevActions);
        void fetchLiveTallies().then(setLiveTallies);
        pushAlert(
          'error',
          lang === 'mn' ? 'Санал бүртгэгдсэнгүй' : 'Vote not recorded',
          res.error
        );
      }
    });
  };

  const handleToggleJoinHub = (itemId: string) => {
    if (!youthHubAccess.allowed) {
      notifyYouthHubBlocked();
      if (!firebaseUser) openAuthModal('register');
      return;
    }
    if (!authReady || !firebaseUser || !memberProfile) {
      notifyVotingBlocked();
      return;
    }
    setYouthHubItems((prev) => {
      const next = toggleYouthHubJoin(prev, itemId);
      const nextJoinedIds = next.filter((i) => i.joined).map((i) => i.id);
      void syncMemberSavedLists(firebaseUser.uid, { joinedHubIds: nextJoinedIds });
      return next;
    });
  };

  const handleToggleSaveUniversity = (uniId: string) => {
    if (!youthHubAccess.allowed) {
      notifyYouthHubBlocked();
      if (!firebaseUser) openAuthModal('register');
      return;
    }
    if (!firebaseUser || !memberProfile) {
      notifyVotingBlocked();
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
    if (!votingEligibility.allowed) {
      notifyVotingBlocked();
      return;
    }

    const prevSupported = supportedBillIds;
    const prevActions = clientActions;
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
    saveClientActions(firebaseUser?.uid, nextActions);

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

    void recordLiveTally(
      {
        kind: 'policy_support',
        targetId: billId,
        delta,
        ...(delta === 1 ? { region: userRegion, ageGroup: userAgeBucket } : {}),
      },
      firebaseUser
    ).then((res) => {
      if (res.tallies) {
        setLiveTallies(res.tallies);
      } else if (res.error) {
        setSupportedBillIds(prevSupported);
        setClientActions(prevActions);
        saveClientActions(firebaseUser?.uid, prevActions);
        void fetchLiveTallies().then(setLiveTallies);
        pushAlert(
          'error',
          lang === 'mn' ? 'Санал бүртгэгдсэнгүй' : 'Action failed',
          res.error
        );
      }
    });
  };

  const handleToggleConcernBill = (billId: string) => {
    if (!votingEligibility.allowed) {
      notifyVotingBlocked();
      return;
    }

    const prevConcerned = concernedBillIds;
    const prevActions = clientActions;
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
    saveClientActions(firebaseUser?.uid, nextActions);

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

    void recordLiveTally(
      {
        kind: 'policy_concern',
        targetId: billId,
        delta,
        ...(delta === 1 ? { region: userRegion, ageGroup: userAgeBucket } : {}),
      },
      firebaseUser
    ).then((res) => {
      if (res.tallies) {
        setLiveTallies(res.tallies);
      } else if (res.error) {
        setConcernedBillIds(prevConcerned);
        setClientActions(prevActions);
        saveClientActions(firebaseUser?.uid, prevActions);
        void fetchLiveTallies().then(setLiveTallies);
        pushAlert(
          'error',
          lang === 'mn' ? 'Санал бүртгэгдсэнгүй' : 'Action failed',
          res.error
        );
      }
    });
  };

  const handleRedeemCoupon = async (code: string): Promise<CouponRedeemResult> => {
    const result = await redeemCouponCode(code, firebaseUser);
    if (result.success && result.unlocked) {
      setServerCouponStatus({
        unlocked: true,
        redeemedCouponCode: result.redeemedCouponCode,
        unlockedAt: result.unlockedAt,
      });
      setMemberProfile((prev) =>
        prev
          ? {
              ...prev,
              youthHubUnlocked: true,
              redeemedCouponCode: result.redeemedCouponCode ?? undefined,
              youthHubUnlockedAt: result.unlockedAt ?? undefined,
            }
          : prev
      );
      pushAlert(
        'success',
        lang === 'mn' ? 'Youth Hub амжилттай нээгдлээ' : 'Youth Hub Unlocked',
        lang === 'mn'
          ? `Таны купон код (${result.redeemedCouponCode}) баталгаажлаа. Бүх хөтөлбөр, их сургуулийн сан нээлттэй боллоо.`
          : `Coupon ${result.redeemedCouponCode} verified. Full Youth Hub access is now active.`
      );
    } else if (result.error) {
      pushAlert(
        'warning',
        lang === 'mn' ? 'Купон код баталгаажсангүй' : 'Coupon Code Rejected',
        result.error
      );
    }
    return result;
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
      category === 'reports' ||
      category === 'participation'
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

  const isHomeView = activeCategory === 'home';
  const showYouthHub = activeCategory === 'youthhub';
  const showDecisionPlatform = activeCategory === 'decision';
  const showPolicyTracker = activeCategory === 'policy';
  const showSurveys = activeCategory === 'surveys';
  const showAnalytics = activeCategory === 'statistics';
  const showReports = activeCategory === 'reports';
  const showParticipation = activeCategory === 'participation';

  return (
    <div id="top" className="min-h-screen flex flex-col nyv-canvas text-[#0B132B]">
      <AlertSystem alerts={alerts} onDismiss={dismissAlert} />

      <Header
        lang={lang}
        activeNavPillar={activeNavPillar}
        activeCategory={activeCategory}
        onSelectHome={handleSelectHome}
        onSelectNavPillar={handleSelectNavPillar}
        onSelectCategory={handleSelectCategory}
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
        onSelectDecisionCategory={(category) => handleSelectCategory(category)}
        onSelectPolicyFocus={(focus) => {
          setPolicyFocusFilter(focus);
          setActiveCategory('policy');
        }}
      />

      <main className="flex-1 w-full">
        {/* HOME: Compact Dark-Navy Banner + Clean Minimal Project Introduction */}
        {isHomeView && (
          <>
            <CivicHero
              lang={lang}
              voiceOptions={effectiveVoiceOptions}
              hasVotedVoice={hasVotedVoice}
              userName={displayUserName}
              votingEligibility={votingEligibility}
              onOpenSurveys={() => handleSelectCategory('surveys')}
              onOpenVoiceModal={() => setVoiceModalOpen(true)}
              onOpenAuth={openAuthModal}
            />
            <HomeIntroSection
              lang={lang}
              userName={displayUserName}
              onNavigateCategory={handleSelectCategory}
              onOpenVoiceModal={() => setVoiceModalOpen(true)}
              onOpenMethodology={() => setDocModalType('methodology')}
              onOpenPrivacy={() => setDocModalType('privacy')}
              onOpenAuth={openAuthModal}
            />
          </>
        )}

        {/* DECISION COMMITTEE: PROMINENT CHARTS SPOTLIGHT + VOTING */}
        {showDecisionPlatform && (
          <DecisionPlatformSection
            lang={lang}
            questions={effectivePulseQuestions}
            bills={effectivePolicyBills}
            analytics={liveAnalytics}
            votingEligibility={votingEligibility}
            onRequireAuth={(mode) => openAuthModal(mode ?? 'register')}
            onVotePulse={handlePulseVote}
            onOpenReport2027={() => setActiveReport(effectiveReports[0] ?? REPORTS[0])}
            onJumpToFullAnalytics={() => handleSelectCategory('statistics')}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('pulse')}
            onAdminEdit={(id) => openAdminFor('pulse', id)}
          />
        )}

        {/* FULL 5-CHART NATIONAL ANALYTICS DASHBOARD */}
        {showAnalytics && (
          <DataDashboard
            lang={lang}
            analytics={liveAnalytics}
            onOpenMethodology={() => setDocModalType('methodology')}
          />
        )}

        {/* YOUTHHUB MONGOLIA (PAID / COUPON GATED) & 100 UNIVERSITIES */}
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
            youthHubAccess={youthHubAccess}
            onRedeemCoupon={handleRedeemCoupon}
            onRequireAuth={(mode) => openAuthModal(mode ?? 'register')}
            isAdmin={isAdmin}
            onAdminAdd={() => openAdminFor('hub')}
            onAdminEdit={(id) => openAdminFor('hub', id)}
          />
        )}

        {/* NATIONAL YOUTH POLICY TRACKER (Real Mongolian Laws · Pros & Cons · -18) */}
        {showPolicyTracker && (
          <>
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
              votingEligibility={votingEligibility}
              onRequireAuth={() => openAuthModal('register')}
              isAdmin={isAdmin}
              onAdminAdd={() => openAdminFor('policy')}
              onAdminEdit={(id) => openAdminFor('policy', id)}
            />
            <MemberPortalSection
              lang={lang}
              memberProfile={memberProfile}
              isAuthenticated={Boolean(firebaseUser)}
              userAvatarSrc={userAvatarSrc}
              isAdmin={isAdmin}
              youthHubUnlocked={youthHubAccess.allowed}
              savedUniCount={savedUniversityIds.length}
              joinedHubCount={joinedHubIds.length}
              policyActionCount={supportedBillIds.length + concernedBillIds.length}
              onOpenAuth={openAuthModal}
              onOpenYouthHub={() => handleSelectCategory('youthhub')}
              onOpenAdmin={() => openAdminFor('hub')}
            />
          </>
        )}

        {/* YOUTH SURVEYS & PUBLIC OPINION */}
        {showSurveys && (
          <SurveysSection
            lang={lang}
            surveys={publicSurveys}
            activeSurveyModal={activeSurvey}
            votingEligibility={votingEligibility}
            onRequireAuth={(mode) => openAuthModal(mode ?? 'register')}
            onNotifyBlocked={notifyVotingBlocked}
            onOpenSurvey={(survey) => setActiveSurvey(survey)}
            onCloseSurvey={() => setActiveSurvey(null)}
            onSubmitSurvey={handleSurveySubmit}
            onExploreYouthData={() => {
              setActiveSurvey(null);
              handleSelectCategory('statistics');
            }}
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
      <YouthVoiceModal
        lang={lang}
        isOpen={voiceModalOpen}
        options={effectiveVoiceOptions}
        hasVoted={hasVotedVoice}
        votingEligibility={votingEligibility}
        onRequireAuth={(mode) => openAuthModal(mode ?? 'register')}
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
        youthHubUnlocked={youthHubAccess.allowed}
        redeemedCouponCode={effectiveCouponCode}
        onProfileSaved={(profile) => setMemberProfile(profile)}
        onServerAdminLogin={(session) => setServerAdminSession(session)}
        onServerAdminLogout={() => {
          setServerAdminSession(null);
          setAdminPanelOpen(false);
        }}
        onOpenAdminConsole={() => openAdminFor('hub')}
        onOpenYouthHub={() => handleSelectCategory('youthhub')}
        onOpenUniversity={(uni) => {
          setYouthHubTab('university');
          setActiveNavPillar('youthhub');
          setActiveCategory('youthhub');
          setExternalSelectedUniId(uni.id);
        }}
        onOpenPolicyDoc={(doc) => setDocModalType(doc)}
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
          firebaseUser={firebaseUser}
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
