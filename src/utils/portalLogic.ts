import type {
  CouponCodeRecord,
  DecisionPulseQuestion,
  Language,
  NewsCategoryKey,
  NewsItem,
  PolicyBill,
  PolicyFocusKey,
  PolicyStageKey,
  RegionalAnalyticsSet,
  RegionFilterKey,
  ReportItem,
  SearchResultBundle,
  SurveyItem,
  SurveyQuestion,
  UniversityInfo,
  VotingEligibilityResult,
  YouthHubAccessResult,
  YouthHubItem,
  YouthHubSubcategoryGuide,
  YouthHubTab,
  YouthOrganization,
  YouthVoiceOption,
} from '../types/portal';

export type TuitionTierFilter = 'all' | 'low' | 'mid' | 'high';
export type AcceptanceTierFilter = 'all' | 'selective' | 'moderate' | 'accessible';

export const POLICY_STAGE_ORDER: PolicyStageKey[] = [
  'proposed',
  'discussion',
  'passed',
  'implementation',
  'result',
];

export const UNDER_18_PUBLIC_ALIAS = 'Өсвөр үеийн оролцогч (-18)';

export function sanitizeSafeUrl(
  raw?: string | null,
  options?: { allowRelativeAssets?: boolean }
): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (options?.allowRelativeAssets && trimmed.startsWith('/src/assets/')) {
    return trimmed;
  }

  // Block protocol-relative URLs and whitespace/control character bypasses
  if (trimmed.startsWith('//') || /[\u0000-\u001f\u007f]/.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function searchPortalContent(
  rawQuery: string,
  news: NewsItem[],
  surveys: SurveyItem[],
  reports: ReportItem[],
  organizations: YouthOrganization[],
  youthHubItems: YouthHubItem[] = [],
  policyBills: PolicyBill[] = []
): SearchResultBundle {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return {
      news: [],
      surveys: [],
      reports: [],
      organizations: [],
      youthHubItems: [],
      policyBills: [],
      totalCount: 0,
    };
  }

  const matches = (texts: string[]) =>
    texts.some((t) => t.toLowerCase().includes(query));

  const matchedNews = news.filter((item) =>
    matches([
      item.title.mn,
      item.title.en,
      item.summary.mn,
      item.summary.en,
      item.categoryLabel.mn,
      item.categoryLabel.en,
    ])
  );

  const matchedSurveys = surveys.filter((item) =>
    matches([
      item.title.mn,
      item.title.en,
      item.description.mn,
      item.description.en,
      item.targetAudience.mn,
      item.targetAudience.en,
    ])
  );

  const matchedReports = reports.filter((item) =>
    matches([
      item.title.mn,
      item.title.en,
      item.summary.mn,
      item.summary.en,
      item.publisher.mn,
      item.publisher.en,
      item.code,
    ])
  );

  const matchedOrgs = organizations.filter((item) =>
    matches([
      item.name.mn,
      item.name.en,
      item.regionLabel.mn,
      item.regionLabel.en,
      item.focus.mn,
      item.focus.en,
    ])
  );

  const matchedHub = youthHubItems.filter((item) =>
    matches([
      item.title.mn,
      item.title.en,
      item.subCategory.mn,
      item.subCategory.en,
      item.summary.mn,
      item.summary.en,
      item.details?.mn ?? '',
      item.details?.en ?? '',
      item.externalLabel?.mn ?? '',
      item.externalLabel?.en ?? '',
      item.externalUrl ?? '',
      item.organization.mn,
      item.organization.en,
    ])
  );

  const matchedBills = policyBills.filter((bill) =>
    matches([
      bill.title.mn,
      bill.title.en,
      bill.billCode,
      bill.youthImpactSummary.mn,
      bill.youthImpactSummary.en,
      bill.under18Impact.mn,
      bill.under18Impact.en,
      ...bill.pros.flatMap((p) => [p.mn, p.en]),
      ...bill.cons.flatMap((c) => [c.mn, c.en]),
      bill.institution.mn,
      bill.institution.en,
    ])
  );

  return {
    news: matchedNews,
    surveys: matchedSurveys,
    reports: matchedReports,
    organizations: matchedOrgs,
    youthHubItems: matchedHub,
    policyBills: matchedBills,
    totalCount:
      matchedNews.length +
      matchedSurveys.length +
      matchedReports.length +
      matchedOrgs.length +
      matchedHub.length +
      matchedBills.length,
  };
}

export function filterNewsByCategory(
  news: NewsItem[],
  category: NewsCategoryKey
): NewsItem[] {
  if (category === 'all') {
    return news;
  }
  return news.filter((item) => item.category === category);
}

export function filterYouthHubItems(
  items: YouthHubItem[],
  tab: YouthHubTab,
  subCategoryFilter: string = 'all'
): YouthHubItem[] {
  return items.filter((item) => {
    if (item.tab !== tab) return false;
    if (subCategoryFilter === 'all') return true;
    return item.subCategory.en.toLowerCase() === subCategoryFilter.toLowerCase();
  });
}

export function getSubcategoryGuide(
  guides: YouthHubSubcategoryGuide[],
  tab: YouthHubTab,
  subCategoryFilter: string
): YouthHubSubcategoryGuide | null {
  if (subCategoryFilter === 'all') return null;
  return (
    guides.find(
      (g) =>
        g.tab === tab &&
        g.subCategory.toLowerCase() === subCategoryFilter.toLowerCase()
    ) ?? null
  );
}

export function toggleYouthHubJoin(
  items: YouthHubItem[],
  itemId: string
): YouthHubItem[] {
  return items.map((item) =>
    item.id === itemId ? { ...item, joined: !item.joined } : item
  );
}

export function filterPolicyBillsByStage(
  bills: PolicyBill[],
  stage: PolicyStageKey | 'all'
): PolicyBill[] {
  if (stage === 'all') return bills;
  return bills.filter((bill) => bill.stage === stage);
}

export function filterPolicyBillsByFocus(
  bills: PolicyBill[],
  focus: PolicyFocusKey | 'all'
): PolicyBill[] {
  if (focus === 'all') return bills;
  return bills.filter((bill) => bill.focusCategory === focus);
}

export function getPolicyStageIndex(stage: PolicyStageKey): number {
  return POLICY_STAGE_ORDER.indexOf(stage);
}

export function voteOnDecisionPulse(
  questions: DecisionPulseQuestion[],
  questionId: string,
  optionId: string
): DecisionPulseQuestion[] {
  return questions.map((q) => {
    if (q.id !== questionId || q.votedOptionId) return q;
    const validOption = q.options.some((opt) => opt.id === optionId);
    if (!validOption) return q;
    return {
      ...q,
      votedOptionId: optionId,
      options: q.options.map((opt) =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      ),
    };
  });
}

export function validateSurveyAnswers(
  questions: SurveyQuestion[],
  answers: Record<string, string>
): { valid: boolean; missingQuestionIds: string[] } {
  const missingQuestionIds: string[] = [];

  for (const question of questions) {
    if (!question.required) continue;
    const raw = answers[question.id];
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (!value) {
      missingQuestionIds.push(question.id);
      continue;
    }
    if (question.type === 'multiple') {
      const selected = value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (selected.length === 0) {
        missingQuestionIds.push(question.id);
      }
    } else if (question.type === 'number') {
      if (Number.isNaN(Number(value))) {
        missingQuestionIds.push(question.id);
      }
    }
  }

  return {
    valid: missingQuestionIds.length === 0,
    missingQuestionIds,
  };
}

export function markSurveyCompleted(
  surveys: SurveyItem[],
  surveyId: string
): SurveyItem[] {
  return surveys.map((survey) => {
    if (survey.id !== surveyId) return survey;
    if (survey.status === 'completed') return survey;
    return {
      ...survey,
      participantsCount: survey.participantsCount + 1,
      status: 'completed',
    };
  });
}

export function calculateVoiceDistribution(
  options: YouthVoiceOption[]
): {
  totalVotes: number;
  items: (YouthVoiceOption & { percentage: number })[];
} {
  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);
  if (totalVotes === 0) {
    return {
      totalVotes: 0,
      items: options.map((opt) => ({ ...opt, percentage: 0 })),
    };
  }

  const raw = options.map((opt) => ({
    ...opt,
    exact: (opt.votes / totalVotes) * 100,
    floor: Math.floor((opt.votes / totalVotes) * 100),
  }));

  let remainder = 100 - raw.reduce((sum, item) => sum + item.floor, 0);
  const byRemainder = [...raw].sort(
    (a, b) => b.exact - b.floor - (a.exact - a.floor)
  );

  for (let i = 0; i < byRemainder.length && remainder > 0; i++) {
    byRemainder[i].floor += 1;
    remainder -= 1;
  }

  const adjustedMap = new Map(byRemainder.map((item) => [item.id, item.floor]));

  return {
    totalVotes,
    items: options.map((opt) => ({
      ...opt,
      percentage: adjustedMap.get(opt.id) ?? 0,
    })),
  };
}

export function castYouthVoiceVote(
  options: YouthVoiceOption[],
  optionId: string
): YouthVoiceOption[] {
  const exists = options.some((opt) => opt.id === optionId);
  if (!exists) return options;
  return options.map((opt) =>
    opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
  );
}

export interface LiveTalliesState {
  voiceVotes: Record<string, number>;
  pulseVotes: Record<string, Record<string, number>>;
  surveyCounts: Record<string, number>;
  policySupport: Record<string, number>;
  policyConcern: Record<string, number>;
  regionHits: Record<Exclude<RegionFilterKey, 'all'>, number>;
  ageHits: Record<'15–19' | '20–24' | '25–29' | '30–34', number>;
  updatedAt: string;
}

export function createEmptyLiveTallies(): LiveTalliesState {
  return {
    voiceVotes: {},
    pulseVotes: {},
    surveyCounts: {},
    policySupport: {},
    policyConcern: {},
    regionHits: {
      ulaanbaatar: 0,
      central: 0,
      khangai: 0,
      western: 0,
      eastern: 0,
    },
    ageHits: {
      '15–19': 0,
      '20–24': 0,
      '25–29': 0,
      '30–34': 0,
    },
    updatedAt: '',
  };
}

export function computeLiveAnalytics(
  base: RegionalAnalyticsSet,
  tallies: LiveTalliesState,
  surveys: SurveyItem[],
  voiceOptions: YouthVoiceOption[],
  pulseQuestions: DecisionPulseQuestion[],
  policyBills: PolicyBill[],
  reportCount: number
): RegionalAnalyticsSet {
  const voiceDist = calculateVoiceDistribution(voiceOptions);
  const pulseTotal = pulseQuestions.reduce(
    (sum, q) => sum + q.options.reduce((s, o) => s + o.votes, 0),
    0
  );
  const surveyTotal = surveys.reduce((sum, s) => sum + s.participantsCount, 0);
  const policyTotal = policyBills.reduce(
    (sum, b) => sum + b.supportersCount + b.concernCount,
    0
  );
  const totalParticipants = voiceDist.totalVotes + pulseTotal + surveyTotal + policyTotal;

  const activeSurveyCount = surveys.filter((s) => s.participantsCount > 0).length;
  const regionEntries: { key: Exclude<RegionFilterKey, 'all'>; mn: string; en: string }[] = [
    { key: 'ulaanbaatar', mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    { key: 'central', mn: 'Төвийн бүс', en: 'Central Region' },
    { key: 'khangai', mn: 'Хангайн бүс', en: 'Khangai Region' },
    { key: 'western', mn: 'Баруун бүс', en: 'Western Region' },
    { key: 'eastern', mn: 'Зүүн бүс', en: 'Eastern Region' },
  ];

  const totalRegionHits = regionEntries.reduce(
    (sum, r) => sum + (tallies.regionHits[r.key] ?? 0),
    0
  );
  const representedProvinces = regionEntries.filter(
    (r) => (tallies.regionHits[r.key] ?? 0) > 0
  ).length;

  const regionalDistribution = regionEntries.map((r) => {
    const count = tallies.regionHits[r.key] ?? 0;
    return {
      name: { mn: r.mn, en: r.en },
      participants: count,
      share: totalRegionHits > 0 ? Math.round((count / totalRegionHits) * 100) : 0,
    };
  });

  const ageKeys: ('15–19' | '20–24' | '25–29' | '30–34')[] = [
    '15–19',
    '20–24',
    '25–29',
    '30–34',
  ];
  const totalAgeHits = ageKeys.reduce((s, k) => s + (tallies.ageHits[k] ?? 0), 0);
  const ageDistribution = ageKeys.map((group) => {
    const count = tallies.ageHits[group] ?? 0;
    return {
      group,
      share: totalAgeHits > 0 ? Math.round((count / totalAgeHits) * 100) : 0,
    };
  });

  const youthPriorities = voiceDist.items.map((opt) => ({
    topic: opt.label,
    percent: opt.percentage,
  }));

  const educationStats = base.educationStats.map((stat, idx) => {
    const pct = ageDistribution[idx]?.share ?? 0;
    return {
      ...stat,
      value: totalParticipants > 0 ? pct : 0,
    };
  });

  const participationTrends = base.participationTrends.map((row, idx, arr) => ({
    ...row,
    responses: idx === arr.length - 1 ? totalParticipants : 0,
  }));

  return {
    kpis: {
      participants: totalParticipants,
      completedSurveys: activeSurveyCount,
      representedProvinces,
      researchReports: reportCount,
    },
    ageDistribution,
    regionalDistribution,
    educationStats,
    youthPriorities,
    participationTrends,
  };
}

export function buildAnalyticsForRegion(
  base: RegionalAnalyticsSet,
  region: RegionFilterKey
): RegionalAnalyticsSet {
  if (region === 'all') {
    return base;
  }

  const factorMap: Record<Exclude<RegionFilterKey, 'all'>, number> = {
    ulaanbaatar: 0.46,
    central: 0.16,
    khangai: 0.15,
    western: 0.13,
    eastern: 0.1,
  };

  const provincesMap: Record<Exclude<RegionFilterKey, 'all'>, number> = {
    ulaanbaatar: 9,
    central: 7,
    khangai: 6,
    western: 5,
    eastern: 3,
  };

  const factor = factorMap[region];
  const hasAnyParticipants = base.kpis.participants > 0;

  if (!hasAnyParticipants) {
    return {
      kpis: {
        participants: 0,
        completedSurveys: 0,
        representedProvinces: 0,
        researchReports: base.kpis.researchReports,
      },
      ageDistribution: base.ageDistribution.map((row) => ({ ...row, share: 0 })),
      regionalDistribution: base.regionalDistribution.map((row) => ({
        ...row,
        participants: 0,
        share: 0,
      })),
      educationStats: base.educationStats.map((row) => ({ ...row, value: 0 })),
      youthPriorities: base.youthPriorities.map((row) => ({ ...row, percent: 0 })),
      participationTrends: base.participationTrends.map((row) => ({ ...row, responses: 0 })),
    };
  }

  const matchingRegionalRow = base.regionalDistribution.find(
    (row) =>
      row.name.en.toLowerCase().includes(region) ||
      (region === 'ulaanbaatar' && row.name.en.includes('Ulaanbaatar'))
  );

  return {
    kpis: {
      participants:
        matchingRegionalRow && matchingRegionalRow.participants > 0
          ? matchingRegionalRow.participants
          : Math.round(base.kpis.participants * factor),
      completedSurveys: Math.round(base.kpis.completedSurveys * (0.4 + factor)),
      representedProvinces: provincesMap[region],
      researchReports: base.kpis.researchReports,
    },
    ageDistribution: base.ageDistribution.map((row, idx) => ({
      ...row,
      share:
        row.share === 0
          ? 0
          : Math.max(
              0,
              Math.round(row.share + (idx % 2 === 0 ? factor * 4 : -factor * 3))
            ),
    })),
    regionalDistribution: base.regionalDistribution.map((row) => ({
      ...row,
      participants:
        row.name.en.toLowerCase().includes(region) ||
        (region === 'ulaanbaatar' && row.name.en.includes('Ulaanbaatar'))
          ? row.participants
          : Math.round(row.participants * 0.25),
    })),
    educationStats: base.educationStats,
    youthPriorities: base.youthPriorities.map((row, idx) => ({
      ...row,
      percent:
        row.percent === 0
          ? 0
          : Math.min(95, Math.max(0, Math.round(row.percent + (idx === 0 ? 4 : -2)))),
    })),
    participationTrends: base.participationTrends.map((row) => ({
      ...row,
      responses: Math.round(row.responses * factor),
    })),
  };
}

export function formatNumber(value: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'mn' ? 'mn-MN' : 'en-US').format(value);
}

const USD_RATE_BY_CURRENCY: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  CNY: 0.14,
  KRW: 0.00073,
  MNT: 0.00029,
};

const MNT_RATE_BY_CURRENCY: Record<string, number> = {
  MNT: 1,
  USD: 3420,
  EUR: 3700,
  CNY: 475,
  KRW: 2.5,
};

export function parseAcceptancePercentage(acceptanceRate: string): number {
  const match = acceptanceRate.match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 50;
}

export function getNormalizedAnnualTuitionUsd(uni: UniversityInfo): number {
  const rate = USD_RATE_BY_CURRENCY[uni.currency] ?? 1;
  return Math.round(uni.tuitionFeeAnnual * rate);
}

export function estimateUniversityNetCost(
  uni: UniversityInfo,
  scholarshipPercent: number,
  includeDormitory: boolean
): {
  annualLocalTotal: number;
  annualMntApproxMillion: number;
  tuitionAfterAid: number;
} {
  const clampedDiscount = Math.max(0, Math.min(100, scholarshipPercent));
  const tuitionAfterAid = Math.round(uni.tuitionFeeAnnual * (1 - clampedDiscount / 100));
  const dormPart = includeDormitory ? uni.dormitoryFeeAnnual : 0;
  const annualLocalTotal =
    tuitionAfterAid + dormPart + uni.livingCostAnnual + uni.healthInsuranceAnnual;
  const mntRate = MNT_RATE_BY_CURRENCY[uni.currency] ?? 3420;
  const annualMntApproxMillion = Number(((annualLocalTotal * mntRate) / 1_000_000).toFixed(1));
  return {
    annualLocalTotal,
    annualMntApproxMillion,
    tuitionAfterAid,
  };
}

export function filterUniversities(
  universities: UniversityInfo[],
  options: {
    query?: string;
    tuitionTier?: TuitionTierFilter;
    acceptanceTier?: AcceptanceTierFilter;
  }
): UniversityInfo[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const tuitionTier = options.tuitionTier ?? 'all';
  const acceptanceTier = options.acceptanceTier ?? 'all';

  return universities.filter((uni) => {
    if (q) {
      const hit =
        uni.name.en.toLowerCase().includes(q) ||
        uni.name.mn.toLowerCase().includes(q) ||
        (uni.nativeName?.toLowerCase().includes(q) ?? false) ||
        uni.city.en.toLowerCase().includes(q) ||
        uni.city.mn.toLowerCase().includes(q) ||
        uni.topPrograms.some((p) => p.toLowerCase().includes(q));
      if (!hit) return false;
    }

    if (tuitionTier !== 'all') {
      const tuitionUsd = getNormalizedAnnualTuitionUsd(uni);
      if (tuitionTier === 'low' && tuitionUsd >= 5000) return false;
      if (tuitionTier === 'mid' && (tuitionUsd < 5000 || tuitionUsd > 20000)) return false;
      if (tuitionTier === 'high' && tuitionUsd <= 20000) return false;
    }

    if (acceptanceTier !== 'all') {
      const pct = parseAcceptancePercentage(uni.acceptanceRate);
      if (acceptanceTier === 'selective' && pct >= 20) return false;
      if (acceptanceTier === 'moderate' && (pct < 20 || pct > 50)) return false;
      if (acceptanceTier === 'accessible' && pct <= 50) return false;
    }

    return true;
  });
}

export const SUBGROUP_MIN_RESPONSES = 5;

export interface YouthDataInsights {
  isEmpty: boolean;
  isSmallSubgroup: boolean;
  headline: { mn: string; en: string };
  whoReportedMost: { mn: string; en: string };
  cautionNote: { mn: string; en: string };
}

export function buildYouthDataInsights(
  dataset: RegionalAnalyticsSet,
  selectedRegion: RegionFilterKey,
  totalParticipants: number
): YouthDataInsights {
  const isEmpty = totalParticipants === 0;
  const isSmallSubgroup =
    selectedRegion !== 'all' &&
    totalParticipants > 0 &&
    totalParticipants < SUBGROUP_MIN_RESPONSES;

  if (isEmpty) {
    return {
      isEmpty: true,
      isSmallSubgroup: false,
      headline: {
        mn: 'Хангалттай өгөгдөл хараахан бүрдээгүй байна. Эхний саналууд орж ирмэгц гол чиг хандлага энд автоматаар харагдана.',
        en: 'More responses are needed before meaningful trends can be displayed here.',
      },
      whoReportedMost: {
        mn: 'Оролцогчдын бүс нутаг, насны бүлгийн харьцуулалт одоогоор хоосон байна.',
        en: 'No regional or age-group breakdown has been recorded yet.',
      },
      cautionNote: {
        mn: 'NYV-ийн өгөгдөл нь зөвхөн санал өгсөн оролцогчдын дүнг харуулдаг бөгөөд бүх залуучуудын төлөөлөл гэж шууд тайлбарлахгүй.',
        en: 'NYV figures always reflect actual respondents rather than automatically representing all Mongolian youth.',
      },
    };
  }

  if (isSmallSubgroup) {
    return {
      isEmpty: false,
      isSmallSubgroup: true,
      headline: {
        mn: `Сонгосон бүсэд одоогоор ${totalParticipants} хариулт бүртгэгдсэн тул нарийвчилсан харьцуулалт нууцлалын горимд байна.`,
        en: `Only ${totalParticipants} responses exist in this filtered subgroup, so granular comparisons are withheld.`,
      },
      whoReportedMost: {
        mn: `Хамгийн багадаа ${SUBGROUP_MIN_RESPONSES} хариулт бүрдсэний дараа бүс нутгийн дэлгэрэнгүй задралыг харуулна.`,
        en: `Subgroup breakdowns appear once at least ${SUBGROUP_MIN_RESPONSES} responses are recorded.`,
      },
      cautionNote: {
        mn: 'Цөөн хариулттай дэд бүлгийн хувийг харуулах нь статистикийн хувьд төөрөгдөл үүсгэх болон хувийн нууцад эрсдэлтэй тул хамгаалалт ажиллаж байна.',
        en: 'Results for this subgroup are not displayed because the number of responses is too small to provide a meaningful comparison.',
      },
    };
  }

  const topPriority = [...dataset.youthPriorities].sort((a, b) => b.percent - a.percent)[0];
  const topAge = [...dataset.ageDistribution].sort((a, b) => b.share - a.share)[0];
  const topRegion = [...dataset.regionalDistribution].sort(
    (a, b) => b.participants - a.participants
  )[0];

  const headline =
    topPriority && topPriority.percent > 0
      ? {
          mn: `NYV оролцогчдын дунд “${topPriority.topic.mn}” чиглэл ${topPriority.percent}% саналаар хамгийн тэргүүлэх асуудал болж байна.`,
          en: `Among NYV respondents, "${topPriority.topic.en}" leads as the top priority at ${topPriority.percent}%.`,
        }
      : {
          mn: `Нийт ${totalParticipants} оролцогчийн санал бүртгэгдсэн байна.`,
          en: `${totalParticipants} verified youth responses have been recorded so far.`,
        };

  const ageSegment =
    topAge && topAge.share > 0
      ? {
          mn: `${topAge.group} насны бүлэг (${topAge.share}%) хамгийн идэвхтэй оролцож байна`,
          en: `ages ${topAge.group} (${topAge.share}%) contributed most frequently`,
        }
      : {
          mn: 'насныхны оролцоо тэнцүү бүртгэгдэж байна',
          en: 'responses span across age cohorts',
        };

  const regionSegment =
    topRegion && topRegion.participants > 0
      ? {
          mn: `${topRegion.name.mn} (${topRegion.participants} хүн) хамгийн өндөр оролцоотой байна.`,
          en: `led by ${topRegion.name.en} (${topRegion.participants} responses).`,
        }
      : {
          mn: 'бүс нутгуудын санал цуглуулж байна.',
          en: 'regional participation is growing.',
        };

  return {
    isEmpty: false,
    isSmallSubgroup: false,
    headline,
    whoReportedMost: {
      mn: `NYV оролцогчдын дунд ${ageSegment.mn}, мөн ${regionSegment.mn}`,
      en: `Among respondents, ${ageSegment.en}, ${regionSegment.en}`,
    },
    cautionNote: {
      mn: 'Энэ дүн нь зөвхөн NYV платформд санал өгсөн залуусын байр суурийг илэрхийлнэ. Бүх Монгол залуучуудын санамсаргүй түүвэр гэж шууд үзэхгүй.',
      en: 'This data reflects people who participated through NYV and should not automatically be interpreted as representative of all youth in Mongolia.',
    },
  };
}

export function normalizeCouponCode(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/\s+/g, '-').toUpperCase();
  if (!/^[A-Z0-9_-]{4,64}$/.test(cleaned)) return null;
  return cleaned;
}

export type CouponStatusCategory = 'available' | 'exhausted' | 'expired' | 'inactive';

export function isCouponTimestampExpired(
  expiresAt?: string,
  nowMs: number = Date.now()
): boolean {
  if (!expiresAt || !expiresAt.trim()) return false;
  const trimmed = expiresAt.trim();
  const targetMs = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? Date.parse(`${trimmed}T23:59:59.999Z`)
    : Date.parse(trimmed);
  return !Number.isNaN(targetMs) && nowMs > targetMs;
}

export function getCouponStatusCategory(
  coupon: CouponCodeRecord,
  nowMs: number = Date.now()
): CouponStatusCategory {
  if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
    return 'exhausted';
  }
  if (isCouponTimestampExpired(coupon.expiresAt, nowMs)) {
    return 'expired';
  }
  if (!coupon.active) {
    return 'inactive';
  }
  return 'available';
}

export function summarizeCouponStatuses(
  coupons: CouponCodeRecord[],
  nowMs: number = Date.now()
): {
  total: number;
  available: number;
  exhausted: number;
  expired: number;
  inactive: number;
  invalidTotal: number;
} {
  let available = 0;
  let exhausted = 0;
  let expired = 0;
  let inactive = 0;

  for (const coupon of coupons) {
    const status = getCouponStatusCategory(coupon, nowMs);
    if (status === 'available') available += 1;
    else if (status === 'exhausted') exhausted += 1;
    else if (status === 'expired') expired += 1;
    else inactive += 1;
  }

  return {
    total: coupons.length,
    available,
    exhausted,
    expired,
    inactive,
    invalidTotal: exhausted + expired + inactive,
  };
}

export function validateCouponRecordLocal(
  coupon: CouponCodeRecord | null | undefined,
  nowMs: number = Date.now()
): { valid: boolean; reason?: 'NOT_FOUND' | 'INACTIVE' | 'EXPIRED' | 'EXHAUSTED'; message: { mn: string; en: string } } {
  if (!coupon) {
    return {
      valid: false,
      reason: 'NOT_FOUND',
      message: {
        mn: 'Оруулсан купон код бүртгэлгүй эсвэл буруу байна. Төлбөр төлсний дараа олгосон зөв кодоо шалгана уу.',
        en: 'The entered coupon code does not match any registered code. Please verify your paid access code.',
      },
    };
  }
  if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
    return {
      valid: false,
      reason: 'EXHAUSTED',
      message: {
        mn: 'Энэ купон код аль хэдийн ашиглагдаж хүчингүй болсон байна. Нэг купоныг зөвхөн нэг удаа ашиглана.',
        en: 'This coupon code has already been redeemed and is now invalid.',
      },
    };
  }
  if (!coupon.active) {
    return {
      valid: false,
      reason: 'INACTIVE',
      message: {
        mn: 'Энэ купон код одоогоор идэвхгүй төлөвт байна.',
        en: 'This coupon code is currently inactive.',
      },
    };
  }
  if (isCouponTimestampExpired(coupon.expiresAt, nowMs)) {
    return {
      valid: false,
      reason: 'EXPIRED',
      message: {
        mn: 'Энэ купон кодын хүчинтэй хугацаа дууссан байна.',
        en: 'This coupon code has expired.',
      },
    };
  }
  return {
    valid: true,
    message: {
      mn: 'Купон код амжилттай баталгаажлаа.',
      en: 'Coupon code verified successfully.',
    },
  };
}

export function evaluateVotingEligibility(params: {
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  hasMemberProfile: boolean;
}): VotingEligibilityResult {
  if (!params.isAuthenticated) {
    return {
      allowed: false,
      reason: 'UNAUTHENTICATED',
      title: {
        mn: 'Нэвтэрсний дараа санал өгнө үү',
        en: 'Sign in required to vote',
      },
      message: {
        mn: 'Зөвхөн бүртгэл хийлгэж нэвтэрсэн гишүүд санал өгөх эрхтэй. Бүртгэлгүй зочид санал өгөх боломжгүй.',
        en: 'Only registered and signed-in members may cast votes. Unregistered visitors cannot vote.',
      },
      ctaLabel: {
        mn: 'Нэвтрэх / Бүртгүүлэх',
        en: 'Sign In / Register',
      },
    };
  }

  if (!params.isEmailVerified) {
    return {
      allowed: false,
      reason: 'EMAIL_UNVERIFIED',
      title: {
        mn: 'И-мэйл баталгаажуулалт шаардлагатай',
        en: 'Email verification required',
      },
      message: {
        mn: 'Санал өгөхийн өмнө бүртгэлтэй и-мэйл хаягаа баталгаажуулна уу.',
        en: 'Please verify your email address before casting a vote.',
      },
      ctaLabel: {
        mn: 'Баталгаажуулах',
        en: 'Verify Email',
      },
    };
  }

  if (!params.hasMemberProfile) {
    return {
      allowed: false,
      reason: 'PROFILE_INCOMPLETE',
      title: {
        mn: 'Гишүүний бүртгэлээ гүйцээнэ үү',
        en: 'Complete your member profile',
      },
      message: {
        mn: 'Санал өгөх болон оролцоогоо бүртгүүлэхийн тулд гишүүний бүртгэлийн мэдээллээ бүрэн бөглөнө үү.',
        en: 'Please complete your member profile before casting your vote.',
      },
      ctaLabel: {
        mn: 'Бүртгэл гүйцээх',
        en: 'Complete Profile',
      },
    };
  }

  return { allowed: true };
}

export function evaluateYouthHubAccess(params: {
  isAdmin: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  hasMemberProfile: boolean;
  youthHubUnlocked: boolean;
  redeemedCouponCode?: string | null;
}): YouthHubAccessResult {
  if (params.isAdmin) {
    return {
      allowed: true,
      grantedBy: 'admin',
      redeemedCouponCode: params.redeemedCouponCode ?? null,
    };
  }

  if (!params.isAuthenticated) {
    return {
      allowed: false,
      reason: 'UNAUTHENTICATED',
      title: {
        mn: 'Youth Hub төлбөртэй эрх шаардлагатай',
        en: 'Paid Youth Hub access required',
      },
      message: {
        mn: 'Youth Hub нь төлбөртэй хэсэг тул эхлээд бүртгэлээрээ нэвтэрч, төлбөрийн купон кодоо идэвхжүүлнэ үү.',
        en: 'Youth Hub is a paid section. Please sign in and redeem a valid coupon code to unlock access.',
      },
      ctaLabel: {
        mn: 'Нэвтрэх / Бүртгүүлэх',
        en: 'Sign In / Register',
      },
    };
  }

  if (!params.isEmailVerified) {
    return {
      allowed: false,
      reason: 'EMAIL_UNVERIFIED',
      title: {
        mn: 'И-мэйл баталгаажуулаагүй байна',
        en: 'Email not verified',
      },
      message: {
        mn: 'Купон код идэвхжүүлэхийн өмнө бүртгэлтэй и-мэйл хаягаа баталгаажуулна уу.',
        en: 'Verify your email address before activating a Youth Hub coupon.',
      },
      ctaLabel: {
        mn: 'Баталгаажуулах',
        en: 'Verify Email',
      },
    };
  }

  if (!params.hasMemberProfile) {
    return {
      allowed: false,
      reason: 'PROFILE_INCOMPLETE',
      title: {
        mn: 'Гишүүний бүртгэл дутуу байна',
        en: 'Member profile incomplete',
      },
      message: {
        mn: 'Төлбөрийн купон код баталгаажуулахаас өмнө гишүүний бүртгэлээ гүйцээнэ үү.',
        en: 'Complete your member registration before activating Youth Hub.',
      },
      ctaLabel: {
        mn: 'Бүртгэл гүйцээх',
        en: 'Complete Profile',
      },
    };
  }

  if (!params.youthHubUnlocked) {
    return {
      allowed: false,
      reason: 'COUPON_REQUIRED',
      title: {
        mn: 'Төлбөр төлөгдөөгүй — Купон код шаардлагатай',
        en: 'Payment required — Coupon code needed',
      },
      message: {
        mn: 'Та Youth Hub хэсгийн төлбөрийн эрхийг идэвхжүүлээгүй байна. Системд бүртгэлтэй хүчинтэй купон код оруулснаар нээгдэнэ.',
        en: 'Your Youth Hub paid access is not active yet. Enter a valid coupon code stored in the system to unlock.',
      },
      ctaLabel: {
        mn: 'Купон код идэвхжүүлэх',
        en: 'Redeem Coupon Code',
      },
    };
  }

  return {
    allowed: true,
    grantedBy: 'coupon',
    redeemedCouponCode: params.redeemedCouponCode ?? null,
  };
}



