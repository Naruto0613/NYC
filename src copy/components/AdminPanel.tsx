import React, { useEffect, useMemo, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Copy,
  Edit3,
  KeyRound,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Ticket,
  Trash2,
  X,
} from 'lucide-react';
import {
  getCouponStatusCategory,
  normalizeCouponCode,
  sanitizeSafeUrl,
  summarizeCouponStatuses,
} from '../utils/portalLogic';
import type {
  CouponCodeRecord,
  DecisionPulseQuestion,
  Language,
  NewsItem,
  PolicyBill,
  PolicyFocusKey,
  PolicyStageKey,
  RegionFilterKey,
  ReportItem,
  SurveyItem,
  SurveyQuestion,
  SurveyQuestionType,
  YouthHubItem,
  YouthHubTab,
  YouthOrganization,
} from '../types/portal';
import {
  deletePortalContentItem,
  upsertPortalContentItem,
  type AdminSectionKey,
  type PortalContentRecord,
} from '../services/adminService';
import {
  adminDeleteCoupon,
  adminListCoupons,
  adminSyncCouponsToFirestore,
  adminUpsertCoupon,
} from '../services/couponService';

type AdminWorkspaceKey = AdminSectionKey | 'coupons';

interface AdminPanelProps {
  lang: Language;
  isOpen: boolean;
  initialSection?: AdminWorkspaceKey;
  initialEditId?: string | null;
  adminUid: string | null;
  adminEmail: string;
  firebaseUser?: FirebaseUser | null;
  serverAdminToken?: string | null;
  seedIdsBySection: Record<AdminSectionKey, Set<string>>;
  hubItems: YouthHubItem[];
  pulseQuestions: DecisionPulseQuestion[];
  policyBills: PolicyBill[];
  surveys: SurveyItem[];
  newsItems?: NewsItem[];
  reports: ReportItem[];
  organizations: YouthOrganization[];
  onRecordChanged: (
    record: PortalContentRecord | null,
    deletedMeta?: { section: AdminSectionKey; targetId: string }
  ) => void;
  onClose: () => void;
}

const SECTION_TABS: { key: AdminWorkspaceKey; mn: string; en: string; descMn: string }[] = [
  { key: 'hub', mn: 'YOUTH HUB Хөтөлбөр', en: 'YOUTH HUB Items', descMn: 'Тэтгэлэг, сургалт, сайн дурын ажил' },
  { key: 'coupons', mn: 'Купон код (Youth Hub)', en: 'Youth Hub Coupons', descMn: 'Төлбөртэй Youth Hub нээх баталгаажуулах кодууд' },
  { key: 'pulse', mn: 'DECISION COMMITTEE Санал', en: 'DECISION COMMITTEE Polls', descMn: 'Шуурхай санал асуулга ба сонголтууд' },
  { key: 'policy', mn: 'POLICY TRACKER (Хууль)', en: 'POLICY TRACKER (Laws)', descMn: 'Монгол Улсын хууль, давуу ба сул тал' },
  { key: 'survey', mn: 'Судалгаа', en: 'Surveys', descMn: 'Залуучуудын дэлгэрэнгүй санал асуулга' },
  { key: 'news', mn: 'Мэдээ, нийтлэл', en: 'News & Briefings', descMn: 'Албан ёсны мэдээ, зарлал ба нийтлэлүүд' },
  { key: 'report', mn: 'Тайлан, Дата', en: 'Reports', descMn: 'Үндэсний тайлан ба судалгааны баримт' },
  { key: 'org', mn: 'Байгууллага', en: 'Organizations', descMn: 'Аймаг, хотын залуучуудын зөвлөлүүд' },
];

const REGION_LABELS: Record<Exclude<RegionFilterKey, 'all'>, { mn: string; en: string }> = {
  ulaanbaatar: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
  central: { mn: 'Төвийн бүс', en: 'Central' },
  khangai: { mn: 'Хангайн бүс', en: 'Khangai' },
  western: { mn: 'Баруун бүс', en: 'Western' },
  eastern: { mn: 'Зүүн бүс', en: 'Eastern' },
};

interface PulseOptionDraft {
  id: string;
  label: string;
  votes: number;
}

interface SurveyOptionDraft {
  id: string;
  labelMn: string;
  labelEn: string;
}

interface SurveyQuestionDraft {
  id: string;
  type: SurveyQuestionType;
  promptMn: string;
  promptEn: string;
  required: boolean;
  options: SurveyOptionDraft[];
}

const DEFAULT_SURVEY_QUESTION = (): SurveyQuestionDraft => ({
  id: `q_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
  type: 'single',
  promptMn: '',
  promptEn: '',
  required: true,
  options: [
    { id: 'opt_1', labelMn: 'Дэмжиж байна', labelEn: 'Support' },
    { id: 'opt_2', labelMn: 'Шинэчлэх шаардлагатай', labelEn: 'Needs improvement' },
  ],
});

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  isOpen,
  initialSection = 'hub',
  initialEditId = null,
  adminUid,
  adminEmail,
  firebaseUser = null,
  serverAdminToken = null,
  seedIdsBySection,
  hubItems,
  pulseQuestions,
  policyBills,
  surveys,
  newsItems = [],
  reports,
  organizations,
  onRecordChanged,
  onClose,
}) => {
  const [section, setSection] = useState<AdminWorkspaceKey>(initialSection);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Coupon Management State
  const [coupons, setCoupons] = useState<CouponCodeRecord[]>([]);
  const [loadingCoupons, setLoadingCoupons] = useState(false);
  const [couponFilter, setCouponFilter] = useState<'all' | 'available' | 'invalid'>('all');
  const [syncingCoupons, setSyncingCoupons] = useState(false);
  const [copiedCouponCode, setCopiedCouponCode] = useState<string | null>(null);
  const [editingCouponCode, setEditingCouponCode] = useState<string | null>(null);
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [couponLabelInput, setCouponLabelInput] = useState('');
  const [couponMaxUsesInput, setCouponMaxUsesInput] = useState('1');
  const [couponExpiresAtInput, setCouponExpiresAtInput] = useState('');
  const [couponActiveInput, setCouponActiveInput] = useState(true);

  // Common Form Fields
  const [titleMn, setTitleMn] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryMn, setSummaryMn] = useState('');
  const [summaryEn, setSummaryEn] = useState('');

  // Tailored YouthHub Fields
  const [hubTab, setHubTab] = useState<Exclude<YouthHubTab, 'university'>>('opportunities');
  const [hubSubCategory, setHubSubCategory] = useState('');
  const [hubOrg, setHubOrg] = useState('');
  const [hubDeadline, setHubDeadline] = useState('');
  const [hubLocation, setHubLocation] = useState('');
  const [hubUrl, setHubUrl] = useState('');

  // Tailored Pulse Fields
  const [pulseTopic, setPulseTopic] = useState('');
  const [pulseAudience, setPulseAudience] = useState('');
  const [pulseOptions, setPulseOptions] = useState<PulseOptionDraft[]>([
    { id: 'opt_1', label: 'Дэмжинэ', votes: 0 },
    { id: 'opt_2', label: 'Шинэчлэх шаардлагатай', votes: 0 },
  ]);

  // Tailored Policy Fields
  const [policyFocus, setPolicyFocus] = useState<PolicyFocusKey>('under_18');
  const [policyStage, setPolicyStage] = useState<PolicyStageKey>('implementation');
  const [policyCode, setPolicyCode] = useState('МУ-ХУУЛЬ');
  const [policyInstitution, setPolicyInstitution] = useState('Улсын Их Хурал');
  const [policyAgeGroup, setPolicyAgeGroup] = useState('15–34 нас (-18)');
  const [policyUnder18Note, setPolicyUnder18Note] = useState('');
  const [policyPros, setPolicyPros] = useState<string[]>([
    'Залуучуудын эрх зүйн баталгааг нэмэгдүүлнэ.',
    'Боловсрол, оролцооны дэмжлэг үзүүлнэ.',
  ]);
  const [policyCons, setPolicyCons] = useState<string[]>([
    'Орон нутгийн хэрэгжилт харилцан адилгүй.',
    '-18 насныхны бие даасан эрх хязгаарлагдмал.',
  ]);

  // Tailored Survey / Report / Org Fields
  const [surveyAudience, setSurveyAudience] = useState('15–34 нас');
  const [surveyClosingDate, setSurveyClosingDate] = useState('2026.12.30');
  const [surveyParticipants, setSurveyParticipants] = useState('0');
  const [surveyCategory, setSurveyCategory] = useState('Нийгмийн оролцоо');
  const [surveyEstimatedMinutes, setSurveyEstimatedMinutes] = useState('3');
  const [surveyWorkflowStatus, setSurveyWorkflowStatus] = useState<
    'draft' | 'published' | 'closed' | 'archived'
  >('published');
  const [surveyMethodology, setSurveyMethodology] = useState('');
  const [surveyQuestions, setSurveyQuestions] = useState<SurveyQuestionDraft[]>([
    DEFAULT_SURVEY_QUESTION(),
  ]);

  const [reportCode, setReportCode] = useState('СУДАЛГАА-2026');
  const [reportPublisher, setReportPublisher] = useState('Үндэсний судалгааны эх сурвалж');
  const [reportDate, setReportDate] = useState('2026.12.10');
  const [reportPages, setReportPages] = useState('');

  const [orgRegion, setOrgRegion] = useState<Exclude<RegionFilterKey, 'all'>>('ulaanbaatar');
  const [orgMembers, setOrgMembers] = useState('0');
  const [orgEmail, setOrgEmail] = useState('');
  const [orgYear, setOrgYear] = useState('2024');

  const couponSummary = useMemo(() => summarizeCouponStatuses(coupons), [coupons]);

  const sectionCounts = useMemo<Record<AdminWorkspaceKey, number>>(
    () => ({
      hub: hubItems.length,
      coupons: coupons.length,
      pulse: pulseQuestions.length,
      policy: policyBills.length,
      survey: surveys.length,
      news: newsItems.length,
      report: reports.length,
      org: organizations.length,
    }),
    [hubItems, coupons, pulseQuestions, policyBills, surveys, newsItems, reports, organizations]
  );

  const loadCoupons = async () => {
    setLoadingCoupons(true);
    try {
      const list = await adminListCoupons(serverAdminToken, firebaseUser);
      setCoupons(list);
    } catch {
      // Ignore transient error; toast shown on actions
    } finally {
      setLoadingCoupons(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setSection(initialSection);
      setSearchQuery('');
      setConfirmDeleteId(null);
      setStatusMsg(null);
      setErrorMsg(null);
      void loadCoupons();
      if (initialEditId && initialSection !== 'coupons') {
        loadItemIntoForm(initialSection, initialEditId);
      } else {
        setShowForm(false);
        setEditingId(null);
        setEditingCouponCode(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialSection, initialEditId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const generateRandomCouponCode = () => {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = new Uint8Array(8);
    window.crypto.getRandomValues(bytes);
    const part1 = Array.from(bytes.slice(0, 4))
      .map((b) => alphabet[b % alphabet.length])
      .join('');
    const part2 = Array.from(bytes.slice(4, 8))
      .map((b) => alphabet[b % alphabet.length])
      .join('');
    setCouponCodeInput(`NYV-${part1}-${part2}`);
  };

  const startCreate = (sec: AdminWorkspaceKey) => {
    setEditingId(null);
    setEditingCouponCode(null);
    setTitleMn('');
    setTitleEn('');
    setSummaryMn('');
    setSummaryEn('');
    setConfirmDeleteId(null);
    setErrorMsg(null);
    setStatusMsg(null);

    if (sec === 'coupons') {
      setCouponCodeInput('');
      setCouponLabelInput('Youth Hub нэг удаагийн гишүүнчлэлийн эрх');
      setCouponMaxUsesInput('1');
      setCouponExpiresAtInput('');
      setCouponActiveInput(true);
      setShowForm(true);
      return;
    }

    if (sec === 'hub') {
      setHubTab('opportunities');
      setHubSubCategory('Тэтгэлэг');
      setHubOrg('NYV');
      setHubDeadline('Нээлттэй');
      setHubLocation('Улсын хэмжээнд');
      setHubUrl('');
    } else if (sec === 'pulse') {
      setPulseTopic('Боловсрол ба Бодлого');
      setPulseAudience('Бүх залуучууд');
      setPulseOptions([
        { id: 'opt_1', label: 'Дэмжиж байна', votes: 0 },
        { id: 'opt_2', label: 'Шинэчлэх шаардлагатай', votes: 0 },
      ]);
    } else if (sec === 'policy') {
      setPolicyFocus('under_18');
      setPolicyStage('proposed');
      setPolicyCode('МУ-ХУУЛЬ');
      setPolicyInstitution('Улсын Их Хурал');
      setPolicyAgeGroup('15–34 нас (-18)');
      setPolicyUnder18Note('');
      setPolicyPros([
        'Залуучуудын эрх зүйн баталгааг нэмэгдүүлнэ.',
        'Боловсрол, оролцооны дэмжлэг үзүүлнэ.',
      ]);
      setPolicyCons([
        'Орон нутгийн хэрэгжилт харилцан адилгүй.',
        '-18 насныхны бие даасан эрх хязгаарлагдмал.',
      ]);
    } else if (sec === 'survey') {
      setSurveyAudience('15–34 нас');
      setSurveyClosingDate('2026.12.30');
      setSurveyParticipants('0');
      setSurveyCategory('Нийгмийн оролцоо');
      setSurveyEstimatedMinutes('3');
      setSurveyWorkflowStatus('published');
      setSurveyMethodology('');
      setSurveyQuestions([DEFAULT_SURVEY_QUESTION()]);
    }
    setShowForm(true);
  };

  const loadItemIntoForm = (sec: AdminSectionKey, id: string) => {
    setEditingId(id);
    setShowForm(true);
    setConfirmDeleteId(null);
    setErrorMsg(null);
    setStatusMsg(null);

    if (sec === 'hub') {
      const item = hubItems.find((i) => i.id === id);
      if (!item) return;
      setTitleMn(item.title.mn);
      setTitleEn(item.title.en);
      setSummaryMn(item.summary.mn);
      setSummaryEn(item.summary.en);
      setHubTab(item.tab === 'university' ? 'opportunities' : item.tab);
      setHubSubCategory(item.subCategory.mn);
      setHubOrg(item.organization.mn);
      setHubDeadline(item.deadlineOrMetric.mn);
      setHubLocation(item.location.mn);
      setHubUrl(item.externalUrl ?? '');
    } else if (sec === 'pulse') {
      const q = pulseQuestions.find((i) => i.id === id);
      if (!q) return;
      setTitleMn(q.question.mn);
      setTitleEn(q.question.en);
      setPulseTopic(q.topic.mn);
      setPulseAudience(q.audience.mn);
      setPulseOptions(
        q.options.map((o) => ({
          id: o.id,
          label: o.label.mn,
          votes: o.votes,
        }))
      );
    } else if (sec === 'policy') {
      const b = policyBills.find((i) => i.id === id);
      if (!b) return;
      setTitleMn(b.title.mn);
      setTitleEn(b.title.en);
      setSummaryMn(b.youthImpactSummary.mn);
      setPolicyUnder18Note(b.under18Impact.mn);
      setPolicyFocus(b.focusCategory);
      setPolicyStage(b.stage);
      setPolicyCode(b.billCode);
      setPolicyInstitution(b.institution.mn);
      setPolicyAgeGroup(b.targetAgeGroup.mn);
      setPolicyPros(b.pros.map((p) => p.mn));
      setPolicyCons(b.cons.map((c) => c.mn));
    } else if (sec === 'survey') {
      const s = surveys.find((i) => i.id === id);
      if (!s) return;
      setTitleMn(s.title.mn);
      setTitleEn(s.title.en);
      setSummaryMn(s.description.mn);
      setSummaryEn(s.description.en);
      setSurveyAudience(s.targetAudience.mn);
      setSurveyClosingDate(s.closingDate);
      setSurveyParticipants(String(s.participantsCount));
      setSurveyCategory(s.category?.mn ?? 'Нийгмийн оролцоо');
      setSurveyEstimatedMinutes(String(s.estimatedMinutes ?? 3));
      setSurveyWorkflowStatus(s.workflowStatus ?? 'published');
      setSurveyMethodology(s.methodology?.mn ?? '');
      setSurveyQuestions(
        s.questions.length > 0
          ? s.questions.map((q) => ({
              id: q.id,
              type: q.type,
              promptMn: q.prompt.mn,
              promptEn: q.prompt.en,
              required: q.required,
              options: (q.options ?? []).map((opt) => ({
                id: opt.id,
                labelMn: opt.label.mn,
                labelEn: opt.label.en,
              })),
            }))
          : [DEFAULT_SURVEY_QUESTION()]
      );
    } else if (sec === 'report') {
      const r = reports.find((i) => i.id === id);
      if (!r) return;
      setTitleMn(r.title.mn);
      setTitleEn(r.title.en);
      setSummaryMn(r.summary.mn);
      setSummaryEn(r.summary.en);
      setReportCode(r.code);
      setReportPublisher(r.publisher.mn);
      setReportDate(r.publishedAt);
      setReportPages(r.pages ? String(r.pages) : '');
    } else if (sec === 'news') {
      const n = newsItems.find((i) => i.id === id);
      if (!n) return;
      setTitleMn(n.title.mn);
      setTitleEn(n.title.en);
      setSummaryMn(n.summary.mn);
      setSummaryEn(n.summary.en);
    } else if (sec === 'org') {
      const o = organizations.find((i) => i.id === id);
      if (!o) return;
      setTitleMn(o.name.mn);
      setTitleEn(o.name.en);
      setSummaryMn(o.focus.mn);
      setSummaryEn(o.focus.en);
      setOrgRegion(o.region);
      setOrgMembers(String(o.memberCount));
      setOrgEmail(o.contactEmail ?? '');
      setOrgYear(String(o.establishedYear));
    }
  };

  if (!isOpen) return null;

  const rawItems: { id: string; title: string; subtitle: string; isSeed: boolean; active?: boolean }[] = (() => {
    switch (section) {
      case 'hub':
        return hubItems.map((i) => ({
          id: i.id,
          title: i.title[lang],
          subtitle: `${i.tab.toUpperCase()} · ${i.subCategory[lang]}`,
          isSeed: seedIdsBySection.hub.has(i.id),
        }));
      case 'coupons':
        return coupons
          .filter((c) => {
            if (couponFilter === 'all') return true;
            const status = getCouponStatusCategory(c);
            return couponFilter === 'available' ? status === 'available' : status !== 'available';
          })
          .map((c) => {
            const status = getCouponStatusCategory(c);
            const redeemerLabel = c.redeemedByEmail || c.redeemedByUid;
            return {
              id: c.code,
              title: c.code,
              subtitle: `${c.label || 'Youth Hub'} · ${c.usedCount}/${c.maxUses === 0 ? '∞' : c.maxUses}${
                c.expiresAt ? ` · ${c.expiresAt}` : ''
              }${
                redeemerLabel
                  ? ` · ${lang === 'mn' ? 'Ашигласан' : 'Used by'}: ${redeemerLabel}`
                  : ''
              }`,
              isSeed: false,
              active: status === 'available',
            };
          });
      case 'pulse':
        return pulseQuestions.map((q) => ({
          id: q.id,
          title: q.question[lang],
          subtitle: `${q.topic[lang]} · ${q.options.length} сонголт`,
          isSeed: seedIdsBySection.pulse.has(q.id),
        }));
      case 'policy':
        return policyBills.map((b) => ({
          id: b.id,
          title: b.title[lang],
          subtitle: `${b.billCode} · ${b.targetAgeGroup[lang]}`,
          isSeed: seedIdsBySection.policy.has(b.id),
        }));
      case 'survey':
        return surveys.map((s) => ({
          id: s.id,
          title: s.title[lang],
          subtitle: `${s.workflowStatus ?? 'published'} · ${s.questions.length} асуулт · ${s.participantsCount} оролцогч`,
          isSeed: seedIdsBySection.survey.has(s.id),
        }));
      case 'news':
        return newsItems.map((n) => ({
          id: n.id,
          title: n.title[lang],
          subtitle: `${n.categoryLabel[lang]} · ${n.publishedAt}`,
          isSeed: seedIdsBySection.news.has(n.id),
        }));
      case 'report':
        return reports.map((r) => ({
          id: r.id,
          title: r.title[lang],
          subtitle: r.pages ? `${r.code} · ${r.pages} хуудас` : `${r.code} · ${r.publishedAt}`,
          isSeed: seedIdsBySection.report.has(r.id),
        }));
      case 'org':
        return organizations.map((o) => ({
          id: o.id,
          title: o.name[lang],
          subtitle: `${o.regionLabel[lang]} · ${o.memberCount} гишүүн`,
          isSeed: seedIdsBySection.org.has(o.id),
        }));
    }
  })();

  const filteredItems = searchQuery.trim()
    ? rawItems.filter(
        (i) =>
          i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : rawItems;

  const activeSectionMeta = SECTION_TABS.find((t) => t.key === section)!;

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeCouponCode(couponCodeInput);
    if (!normalized) {
      setErrorMsg(
        lang === 'mn'
          ? 'Купон код 4–64 тэмдэгт урттай, зөвхөн латин үсэг, тоо, - эсвэл _ байна.'
          : 'Coupon code must be 4–64 chars (A–Z, 0–9, -, _).'
      );
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const savedCoupon = await adminUpsertCoupon(
        {
          code: normalized,
          label: couponLabelInput.trim() || `Youth Hub эрх (${normalized})`,
          active: couponActiveInput,
          maxUses: Math.max(0, Number(couponMaxUsesInput) || 0),
          expiresAt: couponExpiresAtInput.trim() || undefined,
        },
        serverAdminToken,
        firebaseUser
      );
      setCoupons((prev) => {
        const idx = prev.findIndex((c) => c.code === savedCoupon.code);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = savedCoupon;
          return copy;
        }
        return [savedCoupon, ...prev];
      });
      setShowForm(false);
      setEditingCouponCode(null);
      setStatusMsg(
        lang === 'mn'
          ? `Купон код (${savedCoupon.code}) хадгалагдлаа.`
          : `Coupon ${savedCoupon.code} saved.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Купон хадгалах үед алдаа гарлаа.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleCouponActive = async (c: CouponCodeRecord) => {
    if (!c.active && c.maxUses > 0 && c.usedCount >= c.maxUses) {
      setErrorMsg(
        lang === 'mn'
          ? `${c.code} нь ашиглалтын хязгаар (${c.usedCount}/${c.maxUses}) дүүрч хүчингүй болсон тул дахин идэвхжүүлэхийн тулд "Засах" хэсгээс ашиглах дээд хязгаарыг өөрчилнө үү.`
          : `${c.code} is already exhausted (${c.usedCount}/${c.maxUses}). Edit its max uses to reactivate.`
      );
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const updated = await adminUpsertCoupon(
        {
          code: c.code,
          label: c.label,
          active: !c.active,
          maxUses: c.maxUses,
          expiresAt: c.expiresAt,
        },
        serverAdminToken,
        firebaseUser
      );
      setCoupons((prev) => prev.map((item) => (item.code === updated.code ? updated : item)));
      setStatusMsg(
        updated.active
          ? `${updated.code} идэвхжүүллээ.`
          : `${updated.code} түр хаалаа.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Купон шинэчлэх үед алдаа гарлаа.');
    } finally {
      setSaving(false);
    }
  };

  const handleSyncCouponsToFirestore = async () => {
    if (!firebaseUser) return;
    setSyncingCoupons(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const syncedCount = await adminSyncCouponsToFirestore(coupons, firebaseUser);
      setStatusMsg(
        lang === 'mn'
          ? `Нийт ${syncedCount} купон код Firestore руу амжилттай синк хийгдлээ.`
          : `Synced ${syncedCount} coupons to Firestore.`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Firestore руу синк хийхэд алдаа гарлаа.'
      );
    } finally {
      setSyncingCoupons(false);
    }
  };

  const handleCopyCouponCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCouponCode(code);
      window.setTimeout(() => {
        setCopiedCouponCode((curr) => (curr === code ? null : curr));
      }, 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (section === 'coupons') {
      await handleSaveCoupon(e);
      return;
    }
    if (!titleMn.trim()) {
      setErrorMsg('Гарчиг (Монгол) заавал оруулна уу.');
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);

    const targetId = editingId || `custom_${section}_${Date.now()}`;
    const enTitle = titleEn.trim() || titleMn.trim();
    const enSum = summaryEn.trim() || summaryMn.trim();

    let payload: Record<string, unknown> = {};

    if (section === 'hub') {
      const existing = hubItems.find((i) => i.id === targetId);
      const rawUrl = hubUrl.trim();
      const safeHubUrl = rawUrl ? sanitizeSafeUrl(rawUrl) : null;
      if (rawUrl && !safeHubUrl) {
        setSaving(false);
        setErrorMsg(
          lang === 'mn'
            ? 'Холбоос зөвхөн http:// эсвэл https:// хаягтай байх ёстой.'
            : 'External URL must use http:// or https://.'
        );
        return;
      }
      payload = {
        tab: hubTab,
        subCategory: { mn: hubSubCategory.trim() || 'Хөтөлбөр', en: hubSubCategory.trim() || 'Program' },
        title: { mn: titleMn.trim(), en: enTitle },
        organization: { mn: hubOrg.trim() || 'NYV', en: hubOrg.trim() || 'NYV' },
        summary: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        details: existing?.details ?? {
          mn: summaryMn.trim() || titleMn.trim(),
          en: enSum || enTitle,
        },
        deadlineOrMetric: { mn: hubDeadline.trim() || 'Нээлттэй', en: hubDeadline.trim() || 'Open' },
        location: { mn: hubLocation.trim() || 'Улсын хэмжээнд', en: hubLocation.trim() || 'Nationwide' },
        actionLabel: existing?.actionLabel ?? { mn: 'Оролцох', en: 'Join' },
        ...(safeHubUrl ? { externalUrl: safeHubUrl } : {}),
      };
    } else if (section === 'pulse') {
      const validOptions = pulseOptions
        .filter((o) => o.label.trim().length > 0)
        .map((o, idx) => ({
          id: o.id || `opt_${idx + 1}`,
          label: { mn: o.label.trim(), en: o.label.trim() },
          votes: Math.max(0, Number(o.votes) || 0),
        }));
      if (validOptions.length < 2) {
        setSaving(false);
        setErrorMsg('Хамгийн багадаа 2 санал өгөх сонголт оруулна уу.');
        return;
      }
      payload = {
        topic: { mn: pulseTopic.trim() || 'Бодлого', en: pulseTopic.trim() || 'Policy' },
        question: { mn: titleMn.trim(), en: enTitle },
        audience: { mn: pulseAudience.trim() || 'Залуучууд', en: pulseAudience.trim() || 'Youth' },
        options: validOptions,
      };
    } else if (section === 'policy') {
      const existing = policyBills.find((b) => b.id === targetId);
      const cleanPros = policyPros
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => ({ mn: s, en: s }));
      const cleanCons = policyCons
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => ({ mn: s, en: s }));

      payload = {
        billCode: policyCode.trim() || 'МУ-ХУУЛЬ',
        institution: { mn: policyInstitution.trim() || 'Улсын Их Хурал', en: policyInstitution.trim() || 'Parliament' },
        title: { mn: titleMn.trim(), en: enTitle },
        stage: policyStage,
        focusCategory: policyFocus,
        targetAgeGroup: { mn: policyAgeGroup.trim() || '15–34 нас (-18)', en: policyAgeGroup.trim() || 'Ages 15–34' },
        under18Relevance: policyFocus === 'under_18' ? 'high' : 'medium',
        updatedAt: existing?.updatedAt ?? '2026.12.11',
        youthImpactTitle: { mn: 'Бодит давуу ба сул тал', en: 'Pros & cons' },
        youthImpactSummary: {
          mn: summaryMn.trim() || titleMn.trim(),
          en: summaryMn.trim() || enTitle,
        },
        under18Impact: {
          mn: policyUnder18Note.trim() || '-18 насныханд чиглэсэн шинжилгээ.',
          en: policyUnder18Note.trim() || 'Under-18 impact analysis.',
        },
        pros:
          cleanPros.length > 0
            ? cleanPros
            : [{ mn: 'Эрх зүйн хамгаалалт бүрдүүлсэн.', en: 'Provides statutory protection.' }],
        cons:
          cleanCons.length > 0
            ? cleanCons
            : [{ mn: 'Хэрэгжилтийн ялгаатай байдал бий.', en: 'Implementation varies locally.' }],
        details: existing?.details ?? { mn: summaryMn.trim() || titleMn.trim(), en: enTitle },
        keyChanges: existing?.keyChanges ?? [
          { mn: 'Үндсэн хуулийн зохицуулалт', en: 'Core statutory provision' },
        ],
        ...(existing?.sourceUrl ? { sourceUrl: existing.sourceUrl } : {}),
        supportersCount: existing?.supportersCount ?? 0,
        concernCount: existing?.concernCount ?? 0,
      };
    } else if (section === 'survey') {
      const existing = surveys.find((s) => s.id === targetId);
      if (surveyQuestions.length === 0) {
        setSaving(false);
        setErrorMsg(
          lang === 'mn'
            ? 'Хамгийн багадаа 1 асуулт нэмнэ үү.'
            : 'Add at least 1 survey question.'
        );
        return;
      }

      const formattedQuestions: SurveyQuestion[] = [];
      for (let i = 0; i < surveyQuestions.length; i += 1) {
        const q = surveyQuestions[i];
        if (!q.promptMn.trim()) {
          setSaving(false);
          setErrorMsg(
            lang === 'mn'
              ? `Асуулт ${i + 1}-ийн текстийг оруулна уу.`
              : `Please enter question prompt for question ${i + 1}.`
          );
          return;
        }
        const needsOptions = q.type === 'single' || q.type === 'multiple';
        const cleanOpts = q.options
          .filter((opt) => opt.labelMn.trim().length > 0)
          .map((opt, oIdx) => ({
            id: opt.id || `opt_${oIdx + 1}`,
            label: {
              mn: opt.labelMn.trim(),
              en: opt.labelEn.trim() || opt.labelMn.trim(),
            },
          }));
        if (needsOptions && cleanOpts.length < 2) {
          setSaving(false);
          setErrorMsg(
            lang === 'mn'
              ? `Асуулт ${i + 1} нь сонголттой тул дор хаяж 2 сонголт оруулна уу.`
              : `Question ${i + 1} requires at least 2 options.`
          );
          return;
        }
        formattedQuestions.push({
          id: q.id || `q_${i + 1}`,
          prompt: {
            mn: q.promptMn.trim(),
            en: q.promptEn.trim() || q.promptMn.trim(),
          },
          type: q.type,
          required: q.required,
          ...(needsOptions ? { options: cleanOpts } : {}),
        });
      }

      payload = {
        title: { mn: titleMn.trim(), en: enTitle },
        description: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        targetAudience: { mn: surveyAudience.trim() || '15–34 нас', en: surveyAudience.trim() || 'Ages 15–34' },
        closingDate: surveyClosingDate.trim() || '2026.12.30',
        participantsCount: Number(surveyParticipants) || existing?.participantsCount || 0,
        status:
          surveyWorkflowStatus === 'closed' || surveyWorkflowStatus === 'archived'
            ? 'closing_soon'
            : existing?.status === 'completed'
            ? 'completed'
            : 'open',
        category: {
          mn: surveyCategory.trim() || 'Ерөнхий',
          en: surveyCategory.trim() || 'General',
        },
        estimatedMinutes: Math.max(1, Number(surveyEstimatedMinutes) || 3),
        ...(surveyMethodology.trim()
          ? {
              methodology: {
                mn: surveyMethodology.trim(),
                en: surveyMethodology.trim(),
              },
            }
          : {}),
        workflowStatus: surveyWorkflowStatus,
        questions: formattedQuestions,
      };
    } else if (section === 'news') {
      payload = {
        title: { mn: titleMn.trim(), en: enTitle },
        summary: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        publishedAt: new Date().toISOString().slice(0, 10),
      };
    } else if (section === 'report') {
      const existing = reports.find((r) => r.id === targetId);
      const parsedPages = Number(reportPages);
      payload = {
        code: reportCode.trim() || 'СУДАЛГАА-2026',
        title: { mn: titleMn.trim(), en: enTitle },
        publisher: { mn: reportPublisher.trim() || 'NYV', en: reportPublisher.trim() || 'NYV' },
        publishedAt: reportDate.trim() || '2026.12.10',
        ...(Number.isFinite(parsedPages) && parsedPages > 0 ? { pages: parsedPages } : {}),
        summary: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        keyFindings: existing?.keyFindings ?? [
          { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        ],
        ...(existing?.sourceUrl ? { sourceUrl: existing.sourceUrl } : {}),
        ...(existing?.sourceLabel ? { sourceLabel: existing.sourceLabel } : {}),
        accentVariant: existing?.accentVariant ?? 'red',
      };
    } else if (section === 'org') {
      const existing = organizations.find((o) => o.id === targetId);
      const cleanEmail = orgEmail.trim();
      payload = {
        name: { mn: titleMn.trim(), en: enTitle },
        region: orgRegion,
        regionLabel: REGION_LABELS[orgRegion],
        focus: { mn: summaryMn.trim() || 'Залуучуудын хөгжил', en: enSum || 'Youth development' },
        memberCount: Number(orgMembers) || 0,
        ...(cleanEmail ? { contactEmail: cleanEmail } : {}),
        ...(existing?.phone ? { phone: existing.phone } : {}),
        ...(existing?.websiteUrl ? { websiteUrl: existing.websiteUrl } : {}),
        ...(existing?.address ? { address: existing.address } : {}),
        establishedYear: Number(orgYear) || 2024,
      };
    }

    try {
      const saved = await upsertPortalContentItem({
        section,
        targetId,
        payload,
        adminUid,
        serverAdminToken,
      });
      onRecordChanged(saved);
      setShowForm(false);
      setEditingId(null);
      setStatusMsg(
        lang === 'mn' ? 'Өөрчлөлт амжилттай хадгалагдлаа.' : 'Saved successfully.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Хадгалах үед алдаа гарлаа.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (targetId: string) => {
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      if (section === 'coupons') {
        await adminDeleteCoupon(targetId, serverAdminToken, firebaseUser);
        setCoupons((prev) => prev.filter((c) => c.code !== targetId));
        setConfirmDeleteId(null);
        setStatusMsg(lang === 'mn' ? 'Купон код устгагдлаа.' : 'Coupon deleted.');
        return;
      }
      const isSeedItem = seedIdsBySection[section].has(targetId);
      const res = await deletePortalContentItem({
        section,
        targetId,
        isSeedItem,
        adminUid,
        serverAdminToken,
      });
      onRecordChanged(res, { section, targetId });
      setConfirmDeleteId(null);
      setStatusMsg(lang === 'mn' ? 'Амжилттай устгагдлаа.' : 'Deleted successfully.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Устгах үед алдаа гарлаа.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/75 backdrop-blur-[2px] p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl bg-white border border-[#E2DFD7] rounded-2xl shadow-2xl overflow-hidden h-[92vh] sm:h-[90vh] flex flex-col">
        {/* Top Studio Bar */}
        <div className="px-4 sm:px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#D4943A] text-[#0B132B] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="admin-panel-title" className="text-sm sm:text-base font-bold truncate">
                {lang === 'mn'
                  ? 'NYV Админ Удирдлагын Студи'
                  : 'NYV Admin Content Studio'}
              </h2>
              <div className="text-[11px] text-white/70 truncate">
                {adminEmail} · {lang === 'mn' ? 'Бүрэн удирдах эрх' : 'Full Editorial Access'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!showForm && (
              <button
                type="button"
                onClick={() => startCreate(section)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#B72429] hover:bg-white hover:text-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {lang === 'mn' ? 'Шинэ бичлэг нэмэх' : 'Add Record'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-white/75 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Body: Left Navigation Rail + Right Workspace */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Left Section Rail */}
          <aside className="lg:w-64 bg-[#F3F1EC] border-b lg:border-b-0 lg:border-r border-[#E2DFD7] p-3 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-y-auto shrink-0">
            {SECTION_TABS.map((tab) => {
              const active = section === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setSection(tab.key);
                    setShowForm(false);
                    setEditingId(null);
                    setConfirmDeleteId(null);
                    setSearchQuery('');
                    setStatusMsg(null);
                    setErrorMsg(null);
                  }}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-left whitespace-nowrap lg:whitespace-normal shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0B132B] text-white shadow-xs'
                      : 'text-[#0B132B] hover:bg-white/70'
                  }`}
                >
                  <span className="text-xs font-bold">{tab[lang]}</span>
                  <span
                    className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md tabular-nums ${
                      active ? 'bg-[#D4943A] text-[#0B132B]' : 'bg-white text-[#475569]'
                    }`}
                  >
                    {sectionCounts[tab.key]}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Right Main Workspace */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#FAF9F6] space-y-4">
            {errorMsg && (
              <div className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-xs font-semibold text-[#B72429]">
                {errorMsg}
              </div>
            )}

            {statusMsg && (
              <div className="flex items-center gap-2 p-3.5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-xs font-semibold text-[#065F46]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMsg}</span>
              </div>
            )}

            {!showForm ? (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#0B132B]">
                      {activeSectionMeta[lang]}
                    </h3>
                    <p className="text-xs text-[#475569]">{activeSectionMeta.descMn}</p>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {section === 'coupons' && (
                      <>
                        {firebaseUser && coupons.length > 0 && (
                          <button
                            type="button"
                            onClick={() => void handleSyncCouponsToFirestore()}
                            disabled={syncingCoupons}
                            className="inline-flex items-center gap-1 h-9 px-3 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl shrink-0 transition-colors"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${syncingCoupons ? 'animate-spin' : ''}`} />
                            <span className="hidden sm:inline">
                              {lang === 'mn' ? 'Firestore синк' : 'Sync Firestore'}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void loadCoupons()}
                          disabled={loadingCoupons}
                          className="inline-flex items-center gap-1 h-9 px-3 bg-white border border-[#E2DFD7] hover:border-[#0B132B] text-xs font-bold text-[#0B132B] rounded-xl shrink-0"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${loadingCoupons ? 'animate-spin' : ''}`} />
                          <span>{lang === 'mn' ? 'Шинэчлэх' : 'Refresh'}</span>
                        </button>
                      </>
                    )}
                    <div className="relative flex-1 sm:w-64">
                      <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'mn' ? 'Бичлэг хайх...' : 'Filter records...'}
                        className="w-full h-9 pl-8 pr-3 text-xs bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>
                  </div>
                </div>

                {/* Coupon Status Summary Dashboard & Filter Pills */}
                {section === 'coupons' && (
                  <div data-testid="admin-coupon-summary" className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-white border border-[#E2DFD7] rounded-xl p-3.5">
                        <div className="text-[11px] font-bold text-[#64748B]">
                          {lang === 'mn' ? 'Нийт купон' : 'Total Coupons'}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#0B132B] tabular-nums mt-0.5">
                          {couponSummary.total}
                        </div>
                      </div>
                      <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-3.5">
                        <div className="text-[11px] font-bold text-[#065F46]">
                          {lang === 'mn' ? 'Хүчинтэй (Ашиглаагүй)' : 'Available (Unused)'}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#059669] tabular-nums mt-0.5">
                          {couponSummary.available}
                        </div>
                      </div>
                      <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
                        <div className="text-[11px] font-bold text-[#991B1B]">
                          {lang === 'mn' ? 'Ашиглагдсан (Хүчингүй)' : 'Redeemed (Invalid)'}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#B72429] tabular-nums mt-0.5">
                          {couponSummary.exhausted}
                        </div>
                      </div>
                      <div className="bg-[#F3F1EC] border border-[#E2DFD7] rounded-xl p-3.5">
                        <div className="text-[11px] font-bold text-[#475569]">
                          {lang === 'mn' ? 'Хаагдсан / Хугацаа дууссан' : 'Disabled / Expired'}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#334155] tabular-nums mt-0.5">
                          {couponSummary.inactive + couponSummary.expired}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-[#E2DFD7] rounded-xl px-3.5 py-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(
                          [
                            {
                              key: 'all' as const,
                              label: lang === 'mn' ? `Бүгд (${couponSummary.total})` : `All (${couponSummary.total})`,
                            },
                            {
                              key: 'available' as const,
                              label:
                                lang === 'mn'
                                  ? `Хүчинтэй (${couponSummary.available})`
                                  : `Available (${couponSummary.available})`,
                            },
                            {
                              key: 'invalid' as const,
                              label:
                                lang === 'mn'
                                  ? `Ашиглагдсан · Хүчингүй (${couponSummary.invalidTotal})`
                                  : `Used / Invalid (${couponSummary.invalidTotal})`,
                            },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setCouponFilter(tab.key)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                              couponFilter === tab.key
                                ? 'bg-[#0B132B] text-white'
                                : 'bg-[#FAF9F6] text-[#475569] hover:text-[#0B132B]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                      <span className="text-[11px] text-[#64748B]">
                        {lang === 'mn'
                          ? '1 бүртгэл = 1 купон · Ашиглагдсан купон автоматаар хүчингүй болно'
                          : '1 account = 1 coupon · Redeemed codes deactivate automatically'}
                      </span>
                    </div>
                  </div>
                )}

                {filteredItems.length === 0 ? (
                  <div className="bg-white border border-[#E2DFD7] rounded-2xl p-8 text-center space-y-2">
                    <p className="text-xs text-[#475569]">
                      {section === 'coupons'
                        ? lang === 'mn'
                          ? 'Энэ шүүлтүүрт тохирох купон код олдсонгүй.'
                          : 'No coupon codes match this filter.'
                        : lang === 'mn'
                        ? 'Бичлэг олдсонгүй.'
                        : 'No records match your search.'}
                    </p>
                  </div>
                ) : (
                  <div className="bg-white border border-[#E2DFD7] rounded-2xl divide-y divide-[#E2DFD7]">
                    {filteredItems.map((item) => {
                      const isConfirming = confirmDeleteId === item.id;
                      const couponObj =
                        section === 'coupons'
                          ? coupons.find((c) => c.code === item.id)
                          : undefined;
                      const couponStatus = couponObj ? getCouponStatusCategory(couponObj) : null;
                      return (
                        <div
                          key={item.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF9F6] transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              {section === 'coupons' && (
                                <Ticket
                                  className={`w-4 h-4 shrink-0 ${
                                    couponStatus === 'available' ? 'text-[#059669]' : 'text-[#B72429]'
                                  }`}
                                />
                              )}
                              <div
                                className={`text-sm font-bold text-[#0B132B] truncate ${
                                  section === 'coupons' ? 'font-mono tracking-wider' : ''
                                }`}
                              >
                                {item.title}
                              </div>
                              {couponObj && couponStatus && (
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold ${
                                    couponStatus === 'available'
                                      ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]'
                                      : couponStatus === 'exhausted'
                                      ? 'bg-[#FEF2F2] text-[#B72429] border border-[#FECACA]'
                                      : couponStatus === 'expired'
                                      ? 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]'
                                      : 'bg-[#F3F1EC] text-[#475569] border border-[#E2DFD7]'
                                  }`}
                                >
                                  {couponStatus === 'available'
                                    ? lang === 'mn'
                                      ? 'Хүчинтэй'
                                      : 'Available'
                                    : couponStatus === 'exhausted'
                                    ? lang === 'mn'
                                      ? 'Ашиглагдсан · Хүчингүй'
                                      : 'Redeemed · Invalid'
                                    : couponStatus === 'expired'
                                    ? lang === 'mn'
                                      ? 'Хугацаа дууссан'
                                      : 'Expired'
                                    : lang === 'mn'
                                    ? 'Идэвхгүй'
                                    : 'Disabled'}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#64748B] mt-0.5">
                              <span>{item.subtitle}</span>
                              {couponObj?.redeemedAt && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{couponObj.redeemedAt.slice(0, 16).replace('T', ' ')}</span>
                                </>
                              )}
                              {section !== 'coupons' && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className={item.isSeed ? 'text-[#475569]' : 'text-[#B72429] font-bold'}>
                                    {item.isSeed
                                      ? lang === 'mn'
                                        ? 'Үндсэн дата'
                                        : 'Default'
                                      : lang === 'mn'
                                      ? 'Админ нэмсэн'
                                      : 'Custom'}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {isConfirming ? (
                              <>
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={() => handleDelete(item.id)}
                                  className="px-3 py-1.5 bg-[#B72429] text-white text-xs font-bold rounded-lg"
                                >
                                  {lang === 'mn' ? 'Тийм, устгах' : 'Confirm'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2.5 py-1.5 bg-white border border-[#E2DFD7] text-xs font-semibold text-[#475569] rounded-lg"
                                >
                                  {lang === 'mn' ? 'Цуцлах' : 'Cancel'}
                                </button>
                              </>
                            ) : (
                              <>
                                {couponObj && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => void handleCopyCouponCode(couponObj.code)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#E2DFD7] hover:border-[#0B132B] bg-white text-xs font-bold text-[#0B132B] rounded-lg"
                                    >
                                      <Copy className="w-3.5 h-3.5 text-[#475569]" />
                                      <span>
                                        {copiedCouponCode === couponObj.code
                                          ? lang === 'mn'
                                            ? 'Хуулсан'
                                            : 'Copied'
                                          : lang === 'mn'
                                          ? 'Хуулах'
                                          : 'Copy'}
                                      </span>
                                    </button>
                                    <button
                                      type="button"
                                      disabled={
                                        saving ||
                                        (couponStatus === 'exhausted' && !couponObj.active)
                                      }
                                      onClick={() => void handleToggleCouponActive(couponObj)}
                                      className={`px-2.5 py-1.5 border text-xs font-bold rounded-lg disabled:opacity-50 ${
                                        couponObj.active
                                          ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]'
                                          : 'border-[#E2DFD7] bg-[#F3F1EC] text-[#475569]'
                                      }`}
                                    >
                                      {couponObj.active
                                        ? lang === 'mn'
                                          ? 'Идэвхгүй болгох'
                                          : 'Disable'
                                        : couponStatus === 'exhausted'
                                        ? lang === 'mn'
                                          ? 'Ашиглагдсан'
                                          : 'Exhausted'
                                        : lang === 'mn'
                                        ? 'Идэвхжүүлэх'
                                        : 'Enable'}
                                    </button>
                                  </>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (couponObj) {
                                      setEditingCouponCode(couponObj.code);
                                      setCouponCodeInput(couponObj.code);
                                      setCouponLabelInput(couponObj.label);
                                      setCouponMaxUsesInput(String(couponObj.maxUses));
                                      setCouponExpiresAtInput(couponObj.expiresAt ?? '');
                                      setCouponActiveInput(couponObj.active);
                                      setShowForm(true);
                                    } else if (section !== 'coupons') {
                                      loadItemIntoForm(section, item.id);
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#E2DFD7] hover:border-[#0B132B] bg-white text-xs font-bold text-[#0B132B] rounded-lg"
                                >
                                  <Edit3 className="w-3.5 h-3.5 text-[#0B132B]" />
                                  <span>{lang === 'mn' ? 'Засах' : 'Edit'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#FECACA] hover:bg-[#B72429] hover:text-white bg-[#FEF2F2] text-xs font-bold text-[#B72429] rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{lang === 'mn' ? 'Устгах' : 'Delete'}</span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* Dedicated Tailored Section Form */
              <form
                onSubmit={handleSave}
                className="bg-white border border-[#E2DFD7] rounded-2xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#E2DFD7]">
                  <div>
                    <h3 className="text-base font-bold text-[#0B132B]">
                      {editingId || editingCouponCode
                        ? `${activeSectionMeta[lang]} · ${lang === 'mn' ? 'Засах' : 'Edit'}`
                        : `${activeSectionMeta[lang]} · ${lang === 'mn' ? 'Шинэ нэмэх' : 'Add New'}`}
                    </h3>
                    <p className="text-[11px] text-[#64748B]">
                      {section === 'coupons'
                        ? lang === 'mn'
                          ? 'Төлбөр төлсөн хэрэглэгчдэд өгөх Youth Hub нээх кодыг удирдана уу.'
                          : 'Create or update Youth Hub redemption codes.'
                        : lang === 'mn'
                        ? 'Англи гарчиг хоосон үлдээвэл Монгол гарчиг автоматаар орно.'
                        : 'Optional English fields default to the primary entry if blank.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#475569] hover:text-[#0B132B]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{lang === 'mn' ? 'Жагсаалт' : 'Back'}</span>
                  </button>
                </div>

                {/* SECTION: COUPONS */}
                {section === 'coupons' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Купон код *
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            required
                            disabled={Boolean(editingCouponCode)}
                            value={couponCodeInput}
                            onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                            placeholder="NYV-XXXX-XXXX"
                            className="flex-1 h-10 px-3 font-mono text-sm uppercase bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429] disabled:opacity-60"
                          />
                          {!editingCouponCode && (
                            <button
                              type="button"
                              onClick={generateRandomCouponCode}
                              className="inline-flex items-center gap-1 h-10 px-3 bg-[#F3F1EC] hover:bg-[#0B132B] hover:text-white text-[#0B132B] text-xs font-bold rounded-xl transition-colors shrink-0"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                              <span>Үүсгэх</span>
                            </button>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Тайлбар нэршил
                        </label>
                        <input
                          type="text"
                          value={couponLabelInput}
                          onChange={(e) => setCouponLabelInput(e.target.value)}
                          placeholder="ж.нь: 2026 Хаврын гишүүнчлэл"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Ашиглах дээд хязгаар (0 = Хязгааргүй)
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={couponMaxUsesInput}
                          onChange={(e) => setCouponMaxUsesInput(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хүчинтэй хугацаа (сонголттой)
                        </label>
                        <input
                          type="date"
                          value={couponExpiresAtInput}
                          onChange={(e) => setCouponExpiresAtInput(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <label className="inline-flex items-center gap-2.5 h-10 px-3.5 bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl cursor-pointer">
                        <input
                          type="checkbox"
                          checked={couponActiveInput}
                          onChange={(e) => setCouponActiveInput(e.target.checked)}
                          className="w-4 h-4 accent-[#B72429]"
                        />
                        <span className="text-xs font-bold text-[#0B132B]">
                          Идэвхтэй купон код
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Common Title Row */}
                {section !== 'coupons' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        {section === 'pulse'
                          ? 'Санал асуулгын асуулт (MN) *'
                          : section === 'org'
                          ? 'Байгууллагын нэр (MN) *'
                          : 'Гарчиг (MN) *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={titleMn}
                        onChange={(e) => setTitleMn(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        {section === 'pulse' ? 'Question (EN, сонголттой)' : 'Title (EN, сонголттой)'}
                      </label>
                      <input
                        type="text"
                        value={titleEn}
                        onChange={(e) => setTitleEn(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>
                  </div>
                )}

                {/* SECTION: NEWS */}
                {section === 'news' && (
                  <div>
                    <label className="block text-xs font-bold text-[#0B132B] mb-1">
                      Товч агуулга (MN)
                    </label>
                    <textarea
                      rows={3}
                      value={summaryMn}
                      onChange={(e) => setSummaryMn(e.target.value)}
                      className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                    />
                  </div>
                )}

                {/* SECTION: YOUTHHUB */}
                {section === 'hub' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хөтөлбөрийн төрөл *
                        </label>
                        <select
                          value={hubTab}
                          onChange={(e) =>
                            setHubTab(e.target.value as Exclude<YouthHubTab, 'university'>)
                          }
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        >
                          <option value="opportunities">OPPORTUNITIES (Тэтгэлэг / Боломж)</option>
                          <option value="learn">LEARN (Сургалт / Гарын авлага)</option>
                          <option value="act">ACT (Сайн дур / Оролцоо)</option>
                          <option value="impact">IMPACT (Төсөл / Нөлөө)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Дэд ангилал
                        </label>
                        <input
                          type="text"
                          value={hubSubCategory}
                          onChange={(e) => setHubSubCategory(e.target.value)}
                          placeholder="ж.нь: Тэтгэлэг, Дадлага"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Зохион байгуулагч
                        </label>
                        <input
                          type="text"
                          value={hubOrg}
                          onChange={(e) => setHubOrg(e.target.value)}
                          placeholder="ж.нь: БШУЯ / NYV"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хугацаа / Хэмжүүр
                        </label>
                        <input
                          type="text"
                          value={hubDeadline}
                          onChange={(e) => setHubDeadline(e.target.value)}
                          placeholder="ж.нь: 2026 оны хавар / Нээлттэй"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Байршил
                        </label>
                        <input
                          type="text"
                          value={hubLocation}
                          onChange={(e) => setHubLocation(e.target.value)}
                          placeholder="ж.нь: Улаанбаатар / Цахим"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Холбоос (URL, сонголттой)
                        </label>
                        <input
                          type="url"
                          value={hubUrl}
                          onChange={(e) => setHubUrl(e.target.value)}
                          placeholder="https://..."
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        Товч тайлбар (MN)
                      </label>
                      <textarea
                        rows={2}
                        value={summaryMn}
                        onChange={(e) => setSummaryMn(e.target.value)}
                        className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>
                  </div>
                )}

                {/* SECTION: DECISION PULSE */}
                {section === 'pulse' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Сэдэв (Topic)
                        </label>
                        <input
                          type="text"
                          value={pulseTopic}
                          onChange={(e) => setPulseTopic(e.target.value)}
                          placeholder="ж.нь: -18 нас ба Эрх зүй"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хамрах бүлэг (Audience)
                        </label>
                        <input
                          type="text"
                          value={pulseAudience}
                          onChange={(e) => setPulseAudience(e.target.value)}
                          placeholder="ж.нь: 15–25 насныхан"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    {/* Visual Poll Options Builder */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#0B132B]">
                          Санал асуулгын сонголтууд
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setPulseOptions((prev) => [
                              ...prev,
                              { id: `opt_${prev.length + 1}`, label: '', votes: 0 },
                            ])
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#B72429] hover:underline"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Сонголт нэмэх</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        {pulseOptions.map((opt, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={opt.label}
                              onChange={(e) => {
                                const val = e.target.value;
                                setPulseOptions((prev) =>
                                  prev.map((o, i) => (i === idx ? { ...o, label: val } : o))
                                );
                              }}
                              placeholder={`Сонголт ${idx + 1}`}
                              className="flex-1 h-9 px-3 text-xs bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                            />
                            <input
                              type="number"
                              min={0}
                              value={opt.votes}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setPulseOptions((prev) =>
                                  prev.map((o, i) => (i === idx ? { ...o, votes: val } : o))
                                );
                              }}
                              className="w-24 h-9 px-2.5 text-xs font-mono bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                              title="Анхны саналын тоо"
                            />
                            {pulseOptions.length > 2 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPulseOptions((prev) => prev.filter((_, i) => i !== idx))
                                }
                                className="p-2 text-[#64748B] hover:text-[#B72429]"
                                aria-label="Remove option"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTION: POLICY LAWS */}
                {section === 'policy' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Ангилал *
                        </label>
                        <select
                          value={policyFocus}
                          onChange={(e) => setPolicyFocus(e.target.value as PolicyFocusKey)}
                          className="w-full h-10 px-2.5 text-xs font-semibold bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        >
                          <option value="under_18">-18 нас (Хүүхэд, Өсвөр үе)</option>
                          <option value="youth_18_25">18–25 нас (Оюутан, Хөдөлмөр)</option>
                          <option value="young_families">Залуу гэр бүл, Орон сууц</option>
                          <option value="digital_education">Боловсрол ба Цахим орчин</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хуулийн үе шат *
                        </label>
                        <select
                          value={policyStage}
                          onChange={(e) => setPolicyStage(e.target.value as PolicyStageKey)}
                          className="w-full h-10 px-2.5 text-xs font-semibold bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        >
                          <option value="proposed">01 · Санал (Proposed)</option>
                          <option value="discussion">02 · Хэлэлцүүлэг (Discussed)</option>
                          <option value="passed">03 · Батлагдсан (Passed)</option>
                          <option value="implementation">04 · Хэрэгжилт (Implemented)</option>
                          <option value="result">05 · Үр дүн (Evaluated)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хуулийн дугаар
                        </label>
                        <input
                          type="text"
                          value={policyCode}
                          onChange={(e) => setPolicyCode(e.target.value)}
                          placeholder="МУ-ХУУЛЬ"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хариуцах байгууллага
                        </label>
                        <input
                          type="text"
                          value={policyInstitution}
                          onChange={(e) => setPolicyInstitution(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Насны бүлэг
                        </label>
                        <input
                          type="text"
                          value={policyAgeGroup}
                          onChange={(e) => setPolicyAgeGroup(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хуулийн товч дүгнэлт (MN)
                        </label>
                        <textarea
                          rows={2}
                          value={summaryMn}
                          onChange={(e) => setSummaryMn(e.target.value)}
                          className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#B72429] mb-1">
                          -18 насныханд тусгайлан нөлөөлөх байдал
                        </label>
                        <textarea
                          rows={2}
                          value={policyUnder18Note}
                          onChange={(e) => setPolicyUnder18Note(e.target.value)}
                          className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    {/* Visual Pros & Cons Row Builders */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2 p-3.5 bg-[#ECFDF5]/60 border border-[#A7F3D0] rounded-xl">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#065F46]">Давуу талууд (+)</span>
                          <button
                            type="button"
                            onClick={() => setPolicyPros((p) => [...p, ''])}
                            className="text-[11px] font-bold text-[#065F46] hover:underline"
                          >
                            + Нэмэх
                          </button>
                        </div>
                        {policyPros.map((pro, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <input
                              type="text"
                              value={pro}
                              onChange={(e) => {
                                const val = e.target.value;
                                setPolicyPros((prev) =>
                                  prev.map((item, i) => (i === idx ? val : item))
                                );
                              }}
                              placeholder="Давуу тал..."
                              className="flex-1 h-8 px-2.5 text-xs bg-white border border-[#A7F3D0] rounded-lg focus:outline-none"
                            />
                            {policyPros.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPolicyPros((prev) => prev.filter((_, i) => i !== idx))
                                }
                                className="text-[#065F46]/70 hover:text-[#B72429]"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2 p-3.5 bg-[#FEF2F2]/70 border border-[#FECACA] rounded-xl">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#B72429]">
                            Сул тал & Анхаарах (-)
                          </span>
                          <button
                            type="button"
                            onClick={() => setPolicyCons((c) => [...c, ''])}
                            className="text-[11px] font-bold text-[#B72429] hover:underline"
                          >
                            + Нэмэх
                          </button>
                        </div>
                        {policyCons.map((con, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <input
                              type="text"
                              value={con}
                              onChange={(e) => {
                                const val = e.target.value;
                                setPolicyCons((prev) =>
                                  prev.map((item, i) => (i === idx ? val : item))
                                );
                              }}
                              placeholder="Сул тал / Эрсдэл..."
                              className="flex-1 h-8 px-2.5 text-xs bg-white border border-[#FECACA] rounded-lg focus:outline-none"
                            />
                            {policyCons.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPolicyCons((prev) => prev.filter((_, i) => i !== idx))
                                }
                                className="text-[#B72429]/70 hover:text-[#0B132B]"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTION: SURVEY (NO-CODE QUESTION & OPTION BUILDER) */}
                {section === 'survey' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Ангилал (Category)
                        </label>
                        <input
                          type="text"
                          value={surveyCategory}
                          onChange={(e) => setSurveyCategory(e.target.value)}
                          placeholder="ж.нь: Боловсрол, Ажил"
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хугацаа (Минут)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={60}
                          value={surveyEstimatedMinutes}
                          onChange={(e) => setSurveyEstimatedMinutes(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Нийтлэлтийн төлөв *
                        </label>
                        <select
                          value={surveyWorkflowStatus}
                          onChange={(e) =>
                            setSurveyWorkflowStatus(
                              e.target.value as 'draft' | 'published' | 'closed' | 'archived'
                            )
                          }
                          className="w-full h-10 px-3 text-xs font-bold bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        >
                          <option value="published">Published (Олон нийтэд нээлттэй)</option>
                          <option value="draft">Draft (Ноорог · нууцлагдмал)</option>
                          <option value="closed">Closed (Хаагдсан)</option>
                          <option value="archived">Archived (Архив)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Зорилтот бүлэг
                        </label>
                        <input
                          type="text"
                          value={surveyAudience}
                          onChange={(e) => setSurveyAudience(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хаах огноо
                        </label>
                        <input
                          type="text"
                          value={surveyClosingDate}
                          onChange={(e) => setSurveyClosingDate(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Оролцогчдын эхлэх тоо
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={surveyParticipants}
                          onChange={(e) => setSurveyParticipants(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Судалгааны тайлбар (MN)
                        </label>
                        <textarea
                          rows={2}
                          value={summaryMn}
                          onChange={(e) => setSummaryMn(e.target.value)}
                          className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Арга зүй ба Тайлбар (Methodology note)
                        </label>
                        <textarea
                          rows={2}
                          value={surveyMethodology}
                          onChange={(e) => setSurveyMethodology(e.target.value)}
                          placeholder="ж.нь: Сайн дурын нээлттэй оролцоо, зөвхөн нэгтгэсэн дүнг нийтэлнэ."
                          className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    {/* Visual No-Code Question Builder */}
                    <div className="border-t border-[#E2DFD7] pt-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                            NO-CODE АСУУЛТЫН БҮТЭЭГЧ ({surveyQuestions.length})
                          </div>
                          <p className="text-[11px] text-[#64748B]">
                            Код бичихгүйгээр асуулт нэмэх, дараалал солих, төрөл болон хариултын хувилбарыг тохируулна уу.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSurveyQuestions((prev) => [...prev, DEFAULT_SURVEY_QUESTION()])
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Асуулт нэмэх</span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        {surveyQuestions.map((q, qIdx) => {
                          const hasOptions = q.type === 'single' || q.type === 'multiple';
                          return (
                            <div
                              key={q.id}
                              className="bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-xs font-bold text-[#B72429]">
                                  Асуулт 0{qIdx + 1}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={qIdx === 0}
                                    onClick={() =>
                                      setSurveyQuestions((prev) => {
                                        if (qIdx === 0) return prev;
                                        const copy = [...prev];
                                        [copy[qIdx - 1], copy[qIdx]] = [copy[qIdx], copy[qIdx - 1]];
                                        return copy;
                                      })
                                    }
                                    title="Дээш зөөх"
                                    className="p-1.5 bg-white border border-[#E2DFD7] rounded-lg text-[#475569] hover:text-[#0B132B] disabled:opacity-40"
                                  >
                                    <ArrowUp className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={qIdx === surveyQuestions.length - 1}
                                    onClick={() =>
                                      setSurveyQuestions((prev) => {
                                        if (qIdx === prev.length - 1) return prev;
                                        const copy = [...prev];
                                        [copy[qIdx], copy[qIdx + 1]] = [copy[qIdx + 1], copy[qIdx]];
                                        return copy;
                                      })
                                    }
                                    title="Доош зөөх"
                                    className="p-1.5 bg-white border border-[#E2DFD7] rounded-lg text-[#475569] hover:text-[#0B132B] disabled:opacity-40"
                                  >
                                    <ArrowDown className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSurveyQuestions((prev) => {
                                        const clone: SurveyQuestionDraft = {
                                          ...q,
                                          id: `q_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                                          options: q.options.map((o) => ({ ...o })),
                                        };
                                        const copy = [...prev];
                                        copy.splice(qIdx + 1, 0, clone);
                                        return copy;
                                      })
                                    }
                                    title="Хувилах"
                                    className="p-1.5 bg-white border border-[#E2DFD7] rounded-lg text-[#475569] hover:text-[#0B132B]"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                  </button>
                                  {surveyQuestions.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setSurveyQuestions((prev) =>
                                          prev.filter((_, i) => i !== qIdx)
                                        )
                                      }
                                      title="Устгах"
                                      className="p-1.5 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-[#B72429] hover:bg-[#B72429] hover:text-white"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <div className="sm:col-span-2">
                                  <input
                                    type="text"
                                    value={q.promptMn}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setSurveyQuestions((prev) =>
                                        prev.map((item, idx) =>
                                          idx === qIdx ? { ...item, promptMn: val } : item
                                        )
                                      );
                                    }}
                                    placeholder="Асуултын текст (Монгол) *"
                                    className="w-full h-9 px-3 text-xs bg-white border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                                  />
                                </div>
                                <div>
                                  <select
                                    value={q.type}
                                    onChange={(e) => {
                                      const nextType = e.target.value as SurveyQuestionType;
                                      setSurveyQuestions((prev) =>
                                        prev.map((item, idx) =>
                                          idx === qIdx
                                            ? {
                                                ...item,
                                                type: nextType,
                                                options:
                                                  (nextType === 'single' || nextType === 'multiple') &&
                                                  item.options.length < 2
                                                    ? DEFAULT_SURVEY_QUESTION().options
                                                    : item.options,
                                              }
                                            : item
                                        )
                                      );
                                    }}
                                    className="w-full h-9 px-2.5 text-xs font-semibold bg-white border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                                  >
                                    <option value="single">Нэг сонголт (Single Choice)</option>
                                    <option value="multiple">Олон сонголт (Multiple Choice)</option>
                                    <option value="yes_no">Тийм / Үгүй (Yes / No)</option>
                                    <option value="rating">1–5 Үнэлгээ (Rating)</option>
                                    <option value="number">Тоон хариулт (Number)</option>
                                    <option value="short_text">Богино бичвэр (Short Text)</option>
                                    <option value="long_text">Дэлгэрэнгүй бичвэр (Long Text)</option>
                                  </select>
                                </div>
                              </div>

                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <input
                                  type="text"
                                  value={q.promptEn}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setSurveyQuestions((prev) =>
                                      prev.map((item, idx) =>
                                        idx === qIdx ? { ...item, promptEn: val } : item
                                      )
                                    );
                                  }}
                                  placeholder="Question prompt (EN, optional)"
                                  className="flex-1 h-8 px-3 text-xs bg-white border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                                />
                                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B132B] cursor-pointer shrink-0">
                                  <input
                                    type="checkbox"
                                    checked={q.required}
                                    onChange={(e) => {
                                      const checked = e.target.checked;
                                      setSurveyQuestions((prev) =>
                                        prev.map((item, idx) =>
                                          idx === qIdx ? { ...item, required: checked } : item
                                        )
                                      );
                                    }}
                                    className="accent-[#B72429] w-3.5 h-3.5"
                                  />
                                  <span>Заавал бөглөх (Required)</span>
                                </label>
                              </div>

                              {hasOptions && (
                                <div className="pl-3 border-l-2 border-[#EA580C]/40 space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-bold text-[#475569]">
                                      Хариултын хувилбарууд (Options)
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setSurveyQuestions((prev) =>
                                          prev.map((item, idx) =>
                                            idx === qIdx
                                              ? {
                                                  ...item,
                                                  options: [
                                                    ...item.options,
                                                    {
                                                      id: `opt_${item.options.length + 1}`,
                                                      labelMn: '',
                                                      labelEn: '',
                                                    },
                                                  ],
                                                }
                                              : item
                                          )
                                        )
                                      }
                                      className="text-[11px] font-bold text-[#B72429] hover:underline"
                                    >
                                      + Хувилбар нэмэх
                                    </button>
                                  </div>
                                  {q.options.map((opt, oIdx) => (
                                    <div key={oIdx} className="flex items-center gap-2">
                                      <input
                                        type="text"
                                        value={opt.labelMn}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setSurveyQuestions((prev) =>
                                            prev.map((item, idx) =>
                                              idx === qIdx
                                                ? {
                                                    ...item,
                                                    options: item.options.map((o, oi) =>
                                                      oi === oIdx ? { ...o, labelMn: val } : o
                                                    ),
                                                  }
                                                : item
                                            )
                                          );
                                        }}
                                        placeholder={`Сонголт ${oIdx + 1} (MN)`}
                                        className="flex-1 h-8 px-2.5 text-xs bg-white border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                                      />
                                      <input
                                        type="text"
                                        value={opt.labelEn}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setSurveyQuestions((prev) =>
                                            prev.map((item, idx) =>
                                              idx === qIdx
                                                ? {
                                                    ...item,
                                                    options: item.options.map((o, oi) =>
                                                      oi === oIdx ? { ...o, labelEn: val } : o
                                                    ),
                                                  }
                                                : item
                                            )
                                          );
                                        }}
                                        placeholder={`Option ${oIdx + 1} (EN)`}
                                        className="flex-1 h-8 px-2.5 text-xs bg-white border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                                      />
                                      {q.options.length > 2 && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setSurveyQuestions((prev) =>
                                              prev.map((item, idx) =>
                                                idx === qIdx
                                                  ? {
                                                      ...item,
                                                      options: item.options.filter(
                                                        (_, oi) => oi !== oIdx
                                                      ),
                                                    }
                                                  : item
                                              )
                                            )
                                          }
                                          className="p-1 text-[#64748B] hover:text-[#B72429]"
                                          aria-label="Remove option"
                                        >
                                          <X className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTION: REPORT */}
                {section === 'report' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Тайлангийн код
                        </label>
                        <input
                          type="text"
                          value={reportCode}
                          onChange={(e) => setReportCode(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Нийтэлсэн огноо
                        </label>
                        <input
                          type="text"
                          value={reportDate}
                          onChange={(e) => setReportDate(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Хуудасны тоо
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={reportPages}
                          onChange={(e) => setReportPages(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Байгууллага
                        </label>
                        <input
                          type="text"
                          value={reportPublisher}
                          onChange={(e) => setReportPublisher(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        Тайлангийн дүгнэлт (MN)
                      </label>
                      <textarea
                        rows={3}
                        value={summaryMn}
                        onChange={(e) => setSummaryMn(e.target.value)}
                        className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>
                  </div>
                )}

                {/* SECTION: ORGANIZATION */}
                {section === 'org' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Бүс нутаг *
                        </label>
                        <select
                          value={orgRegion}
                          onChange={(e) =>
                            setOrgRegion(e.target.value as Exclude<RegionFilterKey, 'all'>)
                          }
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        >
                          <option value="ulaanbaatar">Улаанбаатар</option>
                          <option value="central">Төвийн бүс</option>
                          <option value="khangai">Хангайн бүс</option>
                          <option value="western">Баруун бүс</option>
                          <option value="eastern">Зүүн бүс</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Гишүүдийн тоо
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={orgMembers}
                          onChange={(e) => setOrgMembers(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Байгуулагдсан он
                        </label>
                        <input
                          type="number"
                          min={1900}
                          max={2030}
                          value={orgYear}
                          onChange={(e) => setOrgYear(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Холбоо барих имэйл
                        </label>
                        <input
                          type="email"
                          value={orgEmail}
                          onChange={(e) => setOrgEmail(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        Үйл ажиллагааны чиглэл (MN)
                      </label>
                      <textarea
                        rows={2}
                        value={summaryMn}
                        onChange={(e) => setSummaryMn(e.target.value)}
                        className="w-full p-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E2DFD7]">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 text-xs font-bold text-[#475569] hover:text-[#0B132B]"
                  >
                    {lang === 'mn' ? 'Болих' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 bg-[#B72429] hover:bg-[#0B132B] disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                  >
                    {saving
                      ? lang === 'mn'
                        ? 'Хадгалж байна...'
                        : 'Saving...'
                      : lang === 'mn'
                      ? 'Хадгалах & Нийтлэх'
                      : 'Save & Publish'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
