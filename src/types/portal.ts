export type Language = 'mn' | 'en';

export type PillarKey = 'home' | 'youthhub' | 'decision' | 'policy';

export type CategoryKey =
  | 'home'
  | 'youthhub'
  | 'decision'
  | 'policy'
  | 'news'
  | 'surveys'
  | 'statistics'
  | 'reports';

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

export type YouthHubTab = 'opportunities' | 'learn' | 'act' | 'impact';

export type PolicyStageKey =
  | 'proposed'
  | 'discussion'
  | 'passed'
  | 'implementation'
  | 'result';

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

export interface SurveyQuestion {
  id: string;
  prompt: LocalizedText;
  type: 'single' | 'text';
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
  pages: number;
  summary: LocalizedText;
  keyFindings: LocalizedText[];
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
  contactEmail: string;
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
  updatedAt: string;
  youthImpactTitle: LocalizedText;
  youthImpactSummary: LocalizedText;
  details: LocalizedText;
  keyChanges: LocalizedText[];
  supportersCount: number;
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
