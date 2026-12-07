import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAnalyticsForRegion,
  calculateVoiceDistribution,
  castYouthVoiceVote,
  filterNewsByCategory,
  filterPolicyBillsByStage,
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

test('buildAnalyticsForRegion scales KPI totals proportionally for sub-regions', () => {
  const ulaanbaatar = buildAnalyticsForRegion(BASE_ANALYTICS, 'ulaanbaatar');
  assert.ok(ulaanbaatar.kpis.participants < BASE_ANALYTICS.kpis.participants);
  assert.ok(ulaanbaatar.kpis.participants > 0);
  assert.equal(ulaanbaatar.kpis.researchReports, BASE_ANALYTICS.kpis.researchReports);
});
