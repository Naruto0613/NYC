import type {
  DecisionPulseQuestion,
  Language,
  NewsCategoryKey,
  NewsItem,
  PolicyBill,
  PolicyStageKey,
  RegionalAnalyticsSet,
  RegionFilterKey,
  ReportItem,
  SearchResultBundle,
  SurveyItem,
  SurveyQuestion,
  YouthHubItem,
  YouthHubSubcategoryGuide,
  YouthHubTab,
  YouthOrganization,
  YouthVoiceOption,
} from '../types/portal';

export const POLICY_STAGE_ORDER: PolicyStageKey[] = [
  'proposed',
  'discussion',
  'passed',
  'implementation',
  'result',
];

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
    const value = answers[question.id];
    if (!value || value.trim().length === 0) {
      missingQuestionIds.push(question.id);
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

  return {
    kpis: {
      participants: Math.round(base.kpis.participants * factor),
      completedSurveys: Math.round(base.kpis.completedSurveys * (0.4 + factor)),
      representedProvinces: provincesMap[region],
      researchReports: base.kpis.researchReports,
    },
    ageDistribution: base.ageDistribution.map((row, idx) => ({
      ...row,
      share: Math.max(
        5,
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
      percent: Math.min(
        95,
        Math.max(12, Math.round(row.percent + (idx === 0 ? 4 : -2)))
      ),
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
