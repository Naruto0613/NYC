import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAnalyticsForRegion,
  calculateVoiceDistribution,
  castYouthVoiceVote,
  computeLiveAnalytics,
  createEmptyLiveTallies,
  estimateUniversityNetCost,
  filterNewsByCategory,
  filterPolicyBillsByFocus,
  filterPolicyBillsByStage,
  filterUniversities,
  filterYouthHubItems,
  getPolicyStageIndex,
  getSubcategoryGuide,
  markSurveyCompleted,
  searchPortalContent,
  toggleYouthHubJoin,
  validateSurveyAnswers,
  voteOnDecisionPulse,
} from './portalLogic';
import {
  BASE_ANALYTICS,
  DECISION_PULSE_QUESTIONS,
  NEWS_ITEMS,
  POLICY_BILLS,
  REPORTS,
  SURVEYS,
  YOUTH_HUB_ITEMS,
  YOUTH_HUB_SUBCATEGORY_GUIDES,
  YOUTH_ORGANIZATIONS,
  YOUTH_VOICE_OPTIONS,
} from '../data/nyvData';
import {
  TOP_UNIVERSITIES_BY_COUNTRY,
  UNIVERSITY_COUNTRIES,
} from '../data/universitiesData';

test('searchPortalContent returns empty bundle for blank queries', () => {
  const result = searchPortalContent(
    '   ',
    NEWS_ITEMS,
    SURVEYS,
    REPORTS,
    YOUTH_ORGANIZATIONS,
    YOUTH_HUB_ITEMS,
    POLICY_BILLS
  );
  assert.equal(result.totalCount, 0);
});

test('searchPortalContent finds matches across YouthHub, Policy Tracker, news, and surveys', () => {
  const result = searchPortalContent(
    'боловсрол',
    NEWS_ITEMS,
    SURVEYS,
    REPORTS,
    YOUTH_ORGANIZATIONS,
    YOUTH_HUB_ITEMS,
    POLICY_BILLS
  );
  assert.ok(result.totalCount > 0);
  assert.ok(result.surveys.some((s) => s.title.mn.toLowerCase().includes('боловсрол')));

  const munResult = searchPortalContent(
    'MUN',
    NEWS_ITEMS,
    SURVEYS,
    REPORTS,
    YOUTH_ORGANIZATIONS,
    YOUTH_HUB_ITEMS,
    POLICY_BILLS
  );
  assert.ok(munResult.youthHubItems.length > 0);
});

test('filterNewsByCategory filters strictly by selected news category', () => {
  const all = filterNewsByCategory(NEWS_ITEMS, 'all');
  assert.equal(all.length, NEWS_ITEMS.length);

  const education = filterNewsByCategory(NEWS_ITEMS, 'education');
  assert.ok(education.length > 0);
  assert.ok(education.every((item) => item.category === 'education'));
});

test('filterYouthHubItems filters by tab and subcategory, and toggleYouthHubJoin toggles joined state', () => {
  const opps = filterYouthHubItems(YOUTH_HUB_ITEMS, 'opportunities');
  assert.ok(opps.length > 0);
  assert.ok(opps.every((i) => i.tab === 'opportunities'));

  const scholarships = filterYouthHubItems(YOUTH_HUB_ITEMS, 'opportunities', 'Scholarships');
  assert.ok(scholarships.length > 0);
  assert.ok(scholarships.every((i) => i.subCategory.en === 'Scholarships'));

  const targetId = opps[0].id;
  const toggled = toggleYouthHubJoin(YOUTH_HUB_ITEMS, targetId);
  assert.equal(toggled.find((i) => i.id === targetId)?.joined, true);
});

test('getSubcategoryGuide and searchPortalContent resolve Scholarships, LEARN/ACT/IMPACT guides, and BNX 1000+ university link', () => {
  const scholarshipGuide = getSubcategoryGuide(
    YOUTH_HUB_SUBCATEGORY_GUIDES,
    'opportunities',
    'Scholarships'
  );
  assert.ok(scholarshipGuide);
  assert.equal(scholarshipGuide.externalUrl, 'https://bnx-six.vercel.app/');

  const uniGuide = getSubcategoryGuide(
    YOUTH_HUB_SUBCATEGORY_GUIDES,
    'learn',
    'University application'
  );
  assert.ok(uniGuide);
  assert.equal(uniGuide.externalUrl, 'https://bnx-six.vercel.app/');

  const actGuide = getSubcategoryGuide(YOUTH_HUB_SUBCATEGORY_GUIDES, 'act', 'Volunteer');
  assert.ok(actGuide);

  const impactGuide = getSubcategoryGuide(
    YOUTH_HUB_SUBCATEGORY_GUIDES,
    'impact',
    'Youth projects'
  );
  assert.ok(impactGuide);

  const bnxSearch = searchPortalContent(
    '1,000+',
    NEWS_ITEMS,
    SURVEYS,
    REPORTS,
    YOUTH_ORGANIZATIONS,
    YOUTH_HUB_ITEMS,
    POLICY_BILLS
  );
  assert.ok(
    bnxSearch.youthHubItems.some((item) => item.externalUrl === 'https://bnx-six.vercel.app/')
  );
});

test('filterPolicyBillsByFocus and POLICY_BILLS include pros, cons, and under-18 impact', () => {
  const under18Bills = filterPolicyBillsByFocus(POLICY_BILLS, 'under_18');
  assert.ok(under18Bills.length >= 3);
  assert.ok(under18Bills.every((b) => b.focusCategory === 'under_18'));

  for (const bill of POLICY_BILLS) {
    assert.ok(bill.pros.length >= 2, `Expected pros on ${bill.id}`);
    assert.ok(bill.cons.length >= 2, `Expected cons on ${bill.id}`);
    assert.ok(bill.under18Impact.mn.trim().length > 0);
    assert.ok(bill.under18Impact.en.trim().length > 0);
  }
});

test('filterPolicyBillsByStage and getPolicyStageIndex map the 5-stage pipeline accurately', () => {
  assert.equal(getPolicyStageIndex('proposed'), 0);
  assert.equal(getPolicyStageIndex('discussion'), 1);
  assert.equal(getPolicyStageIndex('passed'), 2);
  assert.equal(getPolicyStageIndex('implementation'), 3);
  assert.equal(getPolicyStageIndex('result'), 4);

  const inDiscussion = filterPolicyBillsByStage(POLICY_BILLS, 'discussion');
  assert.ok(inDiscussion.length > 0);
  assert.ok(inDiscussion.every((b) => b.stage === 'discussion'));
});

test('voteOnDecisionPulse increments selected option once and marks votedOptionId', () => {
  const q = DECISION_PULSE_QUESTIONS[0];
  const opt = q.options[0];
  const once = voteOnDecisionPulse(DECISION_PULSE_QUESTIONS, q.id, opt.id);
  const updated = once.find((item) => item.id === q.id)!;
  assert.equal(updated.votedOptionId, opt.id);
  assert.equal(updated.options[0].votes, opt.votes + 1);

  const twice = voteOnDecisionPulse(once, q.id, opt.id);
  assert.equal(twice.find((item) => item.id === q.id)!.options[0].votes, opt.votes + 1);
});

test('validateSurveyAnswers detects missing required questions and passes when answered', () => {
  const questions = SURVEYS[0].questions;
  const incomplete = validateSurveyAnswers(questions, {});
  assert.equal(incomplete.valid, false);
  assert.ok(incomplete.missingQuestionIds.length > 0);

  const completeAnswers: Record<string, string> = {};
  for (const q of questions) {
    completeAnswers[q.id] = q.options?.[0]?.id ?? 'Санал илгээв';
  }
  const complete = validateSurveyAnswers(questions, completeAnswers);
  assert.equal(complete.valid, true);
  assert.equal(complete.missingQuestionIds.length, 0);
});

test('markSurveyCompleted increments participant count once and sets status to completed', () => {
  const target = SURVEYS[0];
  const once = markSurveyCompleted(SURVEYS, target.id);
  const updatedOnce = once.find((s) => s.id === target.id)!;
  assert.equal(updatedOnce.participantsCount, target.participantsCount + 1);
  assert.equal(updatedOnce.status, 'completed');

  const twice = markSurveyCompleted(once, target.id);
  const updatedTwice = twice.find((s) => s.id === target.id)!;
  assert.equal(updatedTwice.participantsCount, target.participantsCount + 1);
});

test('castYouthVoiceVote and calculateVoiceDistribution maintain 100% total', () => {
  const updated = castYouthVoiceVote(YOUTH_VOICE_OPTIONS, YOUTH_VOICE_OPTIONS[0].id);
  assert.equal(updated[0].votes, YOUTH_VOICE_OPTIONS[0].votes + 1);

  const dist = calculateVoiceDistribution(updated);
  const totalPercent = dist.items.reduce((sum, item) => sum + item.percentage, 0);
  assert.equal(totalPercent, 100);
});

test('buildAnalyticsForRegion preserves 0 for empty launch data and scales non-zero KPI totals proportionally', () => {
  const emptyUlaanbaatar = buildAnalyticsForRegion(BASE_ANALYTICS, 'ulaanbaatar');
  assert.equal(emptyUlaanbaatar.kpis.participants, 0);
  assert.equal(emptyUlaanbaatar.kpis.completedSurveys, 0);
  assert.equal(emptyUlaanbaatar.kpis.representedProvinces, 0);
  assert.equal(emptyUlaanbaatar.kpis.researchReports, BASE_ANALYTICS.kpis.researchReports);

  const populatedBase = {
    ...BASE_ANALYTICS,
    kpis: {
      participants: 100,
      completedSurveys: 5,
      representedProvinces: 5,
      researchReports: BASE_ANALYTICS.kpis.researchReports,
    },
    ageDistribution: BASE_ANALYTICS.ageDistribution.map((row, idx) => ({
      ...row,
      share: idx === 0 ? 40 : 20,
    })),
    youthPriorities: BASE_ANALYTICS.youthPriorities.map((row, idx) => ({
      ...row,
      percent: idx === 0 ? 40 : 15,
    })),
    participationTrends: BASE_ANALYTICS.participationTrends.map((row) => ({
      ...row,
      responses: 100,
    })),
  };

  const ulaanbaatar = buildAnalyticsForRegion(populatedBase, 'ulaanbaatar');
  assert.ok(ulaanbaatar.kpis.participants < populatedBase.kpis.participants);
  assert.ok(ulaanbaatar.kpis.participants > 0);
  assert.equal(ulaanbaatar.kpis.researchReports, populatedBase.kpis.researchReports);
});

test('launch datasets start at zero mock participant, vote, support, and member counts', () => {
  assert.equal(BASE_ANALYTICS.kpis.participants, 0);
  assert.equal(BASE_ANALYTICS.kpis.completedSurveys, 0);
  assert.equal(BASE_ANALYTICS.kpis.representedProvinces, 0);
  assert.equal(BASE_ANALYTICS.kpis.researchReports, REPORTS.length);

  for (const s of SURVEYS) {
    assert.equal(s.participantsCount, 0, `Expected 0 participants on ${s.id}`);
  }
  for (const opt of YOUTH_VOICE_OPTIONS) {
    assert.equal(opt.votes, 0, `Expected 0 votes on ${opt.id}`);
  }
  for (const q of DECISION_PULSE_QUESTIONS) {
    for (const o of q.options) {
      assert.equal(o.votes, 0, `Expected 0 votes on ${q.id}/${o.id}`);
    }
  }
  for (const org of YOUTH_ORGANIZATIONS) {
    assert.equal(org.memberCount, 0, `Expected 0 memberCount on ${org.id}`);
  }
  for (const bill of POLICY_BILLS) {
    assert.equal(bill.supportersCount, 0, `Expected 0 supportersCount on ${bill.id}`);
    assert.equal(bill.concernCount, 0, `Expected 0 concernCount on ${bill.id}`);
  }
});

test('computeLiveAnalytics starts at 0 and increments dynamically from real interactions', () => {
  const emptyTallies = createEmptyLiveTallies();
  const initialAnalytics = computeLiveAnalytics(
    BASE_ANALYTICS,
    emptyTallies,
    SURVEYS,
    YOUTH_VOICE_OPTIONS,
    DECISION_PULSE_QUESTIONS,
    POLICY_BILLS,
    REPORTS.length
  );

  assert.equal(initialAnalytics.kpis.participants, 0);
  assert.equal(initialAnalytics.kpis.completedSurveys, 0);
  assert.equal(initialAnalytics.kpis.representedProvinces, 0);
  assert.ok(initialAnalytics.youthPriorities.every((p) => p.percent === 0));

  const votedVoice = castYouthVoiceVote(YOUTH_VOICE_OPTIONS, YOUTH_VOICE_OPTIONS[0].id);
  const completedSurveys = markSurveyCompleted(SURVEYS, SURVEYS[0].id);
  const activeTallies = {
    ...emptyTallies,
    regionHits: { ...emptyTallies.regionHits, ulaanbaatar: 2 },
    ageHits: { ...emptyTallies.ageHits, '20–24': 2 },
  };

  const updatedAnalytics = computeLiveAnalytics(
    BASE_ANALYTICS,
    activeTallies,
    completedSurveys,
    votedVoice,
    DECISION_PULSE_QUESTIONS,
    POLICY_BILLS,
    REPORTS.length
  );

  assert.equal(updatedAnalytics.kpis.participants, 2);
  assert.equal(updatedAnalytics.kpis.completedSurveys, 1);
  assert.equal(updatedAnalytics.kpis.representedProvinces, 1);
  assert.equal(updatedAnalytics.youthPriorities[0].percent, 100);
});

test('TOP_UNIVERSITIES_BY_COUNTRY provides exactly 20 complete Admita/BNX universities for all 5 countries including Hansung University', () => {
  const expectedCountries = ['usa', 'china', 'mongolia', 'south_korea', 'germany'] as const;
  assert.deepEqual(
    UNIVERSITY_COUNTRIES.map((c) => c.key),
    [...expectedCountries]
  );

  const hansung = TOP_UNIVERSITIES_BY_COUNTRY.south_korea.find((u) =>
    u.name.en.includes('Hansung')
  );
  assert.ok(hansung, 'Expected Hansung University in South Korea directory');
  assert.equal(hansung.nativeName, '한성대학교');

  for (const country of expectedCountries) {
    const list = TOP_UNIVERSITIES_BY_COUNTRY[country];
    assert.equal(list.length, 20, `Expected 20 universities for ${country}`);

    const ranks = list.map((u) => u.rank).sort((a, b) => a - b);
    assert.deepEqual(
      ranks,
      Array.from({ length: 20 }, (_, i) => i + 1),
      `Expected ranks 1..20 for ${country}`
    );

    for (const uni of list) {
      assert.ok(uni.name.en.trim().length > 0);
      assert.ok(uni.name.mn.trim().length > 0);
      assert.ok(uni.city.en.trim().length > 0);
      assert.ok(uni.tuition.en.trim().length > 0);
      assert.ok(uni.estimatedAnnualCost > 0);
      assert.ok(uni.minGpa.trim().length > 0);
      assert.ok(uni.requiredDocuments.length > 0);
      assert.ok(uni.admissionWindows.length > 0);
      assert.ok(uni.acceptanceRate.trim().length > 0);
      assert.ok(uni.requirements.en.trim().length > 0);
      assert.ok(uni.scholarships.en.trim().length > 0);
      assert.ok(uni.topPrograms.length > 0);
      assert.match(uni.websiteUrl, /^https?:\/\//);
      assert.ok(uni.imageUrl, `Expected campus imageUrl for ${uni.id}`);
      assert.match(uni.imageUrl, /^\/src\/assets\/images\/.*\.(jpg|png)$/);
    }
  }
});

test('TOP_UNIVERSITIES_BY_COUNTRY uses authentic original-language names for Germany, Korea, China, and Mongolia', () => {
  const tum = TOP_UNIVERSITIES_BY_COUNTRY.germany.find((u) =>
    u.name.en.includes('Technische Universität München')
  );
  assert.ok(tum, 'Expected Technische Universität München in Germany list');
  assert.equal(tum.city.en, 'München');

  const mun = TOP_UNIVERSITIES_BY_COUNTRY.mongolia.find((u) =>
    u.name.mn.includes('Монгол Улсын Их Сургууль')
  );
  assert.ok(mun, 'Expected Монгол Улсын Их Сургууль in Mongolia list');

  const tsinghua = TOP_UNIVERSITIES_BY_COUNTRY.china.find((u) =>
    u.name.en.includes('清华大学')
  );
  assert.ok(tsinghua, 'Expected 清华大学 in China list');
});

test('filterUniversities filters by query, tuition tier, and acceptance rate tier', () => {
  const all = Object.values(TOP_UNIVERSITIES_BY_COUNTRY).flat();
  const hansungOnly = filterUniversities(all, { query: 'Hansung' });
  assert.equal(hansungOnly.length, 1);
  assert.equal(hansungOnly[0].nativeName, '한성대학교');

  const lowTuitionGermany = filterUniversities(TOP_UNIVERSITIES_BY_COUNTRY.germany, {
    tuitionTier: 'low',
  });
  assert.ok(lowTuitionGermany.length >= 10);

  const selectiveUsa = filterUniversities(TOP_UNIVERSITIES_BY_COUNTRY.usa, {
    acceptanceTier: 'selective',
  });
  assert.ok(selectiveUsa.length > 0);
});

test('estimateUniversityNetCost applies tuition scholarship percentage and dormitory toggle accurately', () => {
  const mit = TOP_UNIVERSITIES_BY_COUNTRY.usa[0];
  const fullSticker = estimateUniversityNetCost(mit, 0, true);
  const fullWaiverNoDorm = estimateUniversityNetCost(mit, 100, false);

  assert.equal(fullWaiverNoDorm.tuitionAfterAid, 0);
  assert.ok(fullWaiverNoDorm.annualLocalTotal < fullSticker.annualLocalTotal);
  assert.ok(fullWaiverNoDorm.annualMntApproxMillion > 0);
});


