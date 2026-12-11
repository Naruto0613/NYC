export type Language = 'mn' | 'en';

export type PillarKey = 'home' | 'youthhub' | 'decision' | 'policy';

export type CategoryKey =
  | 'home'
  | 'youthhub'
  | 'decision'
  | 'policy'
  | 'surveys'
  | 'statistics'
  | 'reports'
  | 'participation';

export type NewsCategoryKey =
  | 'all'
  | 'national'
  | 'youth'
  | 'education'
  | 'society'
  | 'international';

export type RegionFilterKey =
  | 'all'
  | 'ulaanbaatar'
  | 'central'
  | 'khangai'
  | 'western'
  | 'eastern';

export type YouthHubTab = 'opportunities' | 'learn' | 'act' | 'impact' | 'university';

export type UniversityCountryKey =
  | 'usa'
  | 'china'
  | 'mongolia'
  | 'south_korea'
  | 'germany';

export interface UniversityAdmissionWindow {
  term: { mn: string; en: string };
  openingDate: { mn: string; en: string };
  deadline: { mn: string; en: string };
  resultDate: { mn: string; en: string };
  status: 'open' | 'upcoming' | 'closed' | 'estimated';
}

export interface UniversityDocumentRequirement {
  label: { mn: string; en: string };
  apostille?: boolean;
  conditional?: boolean;
}

export interface UniversityInfo {
  id: string;
  slug: string;
  country: UniversityCountryKey;
  rank: number;
  globalRanking?: number;
  name: { mn: string; en: string };
  nativeName?: string;
  city: { mn: string; en: string };
  type: { mn: string; en: string };
  foundedYear: number;
  undergraduateCount: string;
  internationalShare: string;
  graduationRate: string;
  tuition: { mn: string; en: string };
  currency: string;
  tuitionFeeAnnual: number;
  dormitoryFeeAnnual: number;
  livingCostAnnual: number;
  healthInsuranceAnnual: number;
  applicationFee: number;
  estimatedAnnualCost: number;
  bankBalanceRequirement: { mn: string; en: string };
  acceptanceRate: string;
  minGpa: string;
  ieltsMin: string;
  toeflMin: string;
  satOrExamMin: { mn: string; en: string };
  nativeLangExam?: { mn: string; en: string };
  requiredSubjects: { mn: string; en: string };
  language: { mn: string; en: string };
  languageTracks: { track: string; requirement: { mn: string; en: string } }[];
  scholarships: { mn: string; en: string };
  scholarshipDetails: { title: { mn: string; en: string }; coverage: { mn: string; en: string } }[];
  requirements: { mn: string; en: string };
  requiredDocuments: UniversityDocumentRequirement[];
  submissionMethods: { mn: string; en: string };
  accreditation: { mn: string; en: string };
  deadline: { mn: string; en: string };
  admissionWindows: UniversityAdmissionWindow[];
  topPrograms: string[];
  overview: { mn: string; en: string };
  websiteUrl: string;
  imageUrl?: string;
  campusCaption?: { mn: string; en: string };
}

export type PolicyStageKey =
  | 'proposed'
  | 'discussion'
  | 'passed'
  | 'implementation'
  | 'result';

export type PolicyFocusKey =
  | 'under_18'
  | 'youth_18_25'
  | 'young_families'
  | 'digital_education';

export interface LocalizedText {
  mn: string;
  en: string;
}

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategoryKey, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText[];
  publishedAt: string;
  imageUrl?: string;
  author: LocalizedText;
  readMinutes: number;
  featured?: boolean;
}

export type SurveyQuestionType =
  | 'single'
  | 'multiple'
  | 'yes_no'
  | 'rating'
  | 'number'
  | 'short_text'
  | 'long_text'
  | 'text';

export interface SurveyQuestion {
  id: string;
  prompt: LocalizedText;
  type: SurveyQuestionType;
  required: boolean;
  options?: { id: string; label: LocalizedText }[];
}

export interface SurveyItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  targetAudience: LocalizedText;
  participantsCount: number;
  closingDate: string;
  status: 'open' | 'closing_soon' | 'completed';
  questions: SurveyQuestion[];
  category?: LocalizedText;
  estimatedMinutes?: number;
  methodology?: LocalizedText;
  workflowStatus?: 'draft' | 'published' | 'closed' | 'archived';
}

export interface YouthVoiceOption {
  id: string;
  label: LocalizedText;
  votes: number;
  color: string;
}

export interface ReportItem {
  id: string;
  code: string;
  title: LocalizedText;
  publisher: LocalizedText;
  publishedAt: string;
  pages?: number;
  summary: LocalizedText;
  keyFindings: LocalizedText[];
  sourceUrl?: string;
  sourceLabel?: LocalizedText;
  coverImageUrl?: string;
  accentVariant: 'red' | 'black' | 'cream';
}

export interface YouthOrganization {
  id: string;
  name: LocalizedText;
  region: Exclude<RegionFilterKey, 'all'>;
  regionLabel: LocalizedText;
  focus: LocalizedText;
  memberCount: number;
  establishedYear: number;
  contactEmail?: string;
  phone?: string;
  websiteUrl?: string;
  address?: LocalizedText;
}

export interface RegionalAnalyticsSet {
  kpis: {
    participants: number;
    completedSurveys: number;
    representedProvinces: number;
    researchReports: number;
  };
  ageDistribution: { group: string; share: number }[];
  regionalDistribution: { name: LocalizedText; participants: number; share: number }[];
  educationStats: { name: LocalizedText; value: number; color: string }[];
  youthPriorities: { topic: LocalizedText; percent: number }[];
  participationTrends: { month: string; responses: number }[];
}

export interface YouthHubItem {
  id: string;
  tab: YouthHubTab;
  subCategory: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  summary: LocalizedText;
  details?: LocalizedText;
  eligibility?: LocalizedText;
  highlights?: LocalizedText[];
  externalUrl?: string;
  externalLabel?: LocalizedText;
  deadlineOrMetric: LocalizedText;
  location: LocalizedText;
  actionLabel: LocalizedText;
  imageUrl?: string;
  saved?: boolean;
  joined?: boolean;
}

export interface YouthHubSubcategoryGuide {
  tab: YouthHubTab;
  subCategory: string;
  title: LocalizedText;
  overview: LocalizedText;
  statsLabel: LocalizedText;
  highlights: LocalizedText[];
  externalUrl?: string;
  externalLabel?: LocalizedText;
  imageUrl?: string;
}

export interface DecisionPulseOption {
  id: string;
  label: LocalizedText;
  votes: number;
}

export interface DecisionPulseQuestion {
  id: string;
  topic: LocalizedText;
  question: LocalizedText;
  audience: LocalizedText;
  options: DecisionPulseOption[];
  votedOptionId?: string;
}

export interface PolicyBill {
  id: string;
  billCode: string;
  institution: LocalizedText;
  title: LocalizedText;
  stage: PolicyStageKey;
  focusCategory: PolicyFocusKey;
  targetAgeGroup: LocalizedText;
  under18Relevance: 'high' | 'medium';
  updatedAt: string;
  sourceUrl?: string;
  youthImpactTitle: LocalizedText;
  youthImpactSummary: LocalizedText;
  under18Impact: LocalizedText;
  pros: LocalizedText[];
  cons: LocalizedText[];
  details: LocalizedText;
  keyChanges: LocalizedText[];
  supportersCount: number;
  concernCount: number;
}

export interface SearchResultBundle {
  news: NewsItem[];
  surveys: SurveyItem[];
  reports: ReportItem[];
  organizations: YouthOrganization[];
  youthHubItems: YouthHubItem[];
  policyBills: PolicyBill[];
  totalCount: number;
}

export interface CouponCodeRecord {
  code: string;
  label: string;
  active: boolean;
  maxUses: number;
  usedCount: number;
  expiresAt?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  redeemedByUid?: string;
  redeemedByEmail?: string;
  redeemedAt?: string;
}

export type GateDenyReason =
  | 'UNAUTHENTICATED'
  | 'EMAIL_UNVERIFIED'
  | 'PROFILE_INCOMPLETE'
  | 'COUPON_REQUIRED';

export interface VotingEligibilityResult {
  allowed: boolean;
  reason?: Exclude<GateDenyReason, 'COUPON_REQUIRED'>;
  title?: LocalizedText;
  message?: LocalizedText;
  ctaLabel?: LocalizedText;
}

export interface YouthHubAccessResult {
  allowed: boolean;
  grantedBy?: 'admin' | 'coupon';
  redeemedCouponCode?: string | null;
  reason?: GateDenyReason;
  title?: LocalizedText;
  message?: LocalizedText;
  ctaLabel?: LocalizedText;
}

export type AlertSeverity = 'warning' | 'error' | 'info' | 'success';

export interface PortalAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

