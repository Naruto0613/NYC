import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Plus,
  Search,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import type {
  DecisionPulseQuestion,
  Language,
  NewsCategoryKey,
  NewsItem,
  PolicyBill,
  PolicyFocusKey,
  RegionFilterKey,
  ReportItem,
  SurveyItem,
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

interface AdminPanelProps {
  lang: Language;
  isOpen: boolean;
  initialSection?: AdminSectionKey;
  initialEditId?: string | null;
  adminUid: string | null;
  adminEmail: string;
  serverAdminToken?: string | null;
  seedIdsBySection: Record<AdminSectionKey, Set<string>>;
  hubItems: YouthHubItem[];
  pulseQuestions: DecisionPulseQuestion[];
  policyBills: PolicyBill[];
  surveys: SurveyItem[];
  newsItems: NewsItem[];
  reports: ReportItem[];
  organizations: YouthOrganization[];
  onRecordChanged: (
    record: PortalContentRecord | null,
    deletedMeta?: { section: AdminSectionKey; targetId: string }
  ) => void;
  onClose: () => void;
}

const SECTION_TABS: { key: AdminSectionKey; mn: string; en: string; descMn: string }[] = [
  { key: 'hub', mn: 'YouthHub Хөтөлбөр', en: 'YouthHub Items', descMn: 'Тэтгэлэг, сургалт, сайн дурын ажил' },
  { key: 'pulse', mn: 'Decision Санал', en: 'Pulse Polls', descMn: 'Шуурхай санал асуулга ба сонголтууд' },
  { key: 'policy', mn: 'Хууль (Policy)', en: 'Policy Laws', descMn: 'Монгол Улсын хууль, давуу ба сул тал' },
  { key: 'survey', mn: 'Судалгаа', en: 'Surveys', descMn: 'Залуучуудын дэлгэрэнгүй санал асуулга' },
  { key: 'news', mn: 'Мэдээ, Нийтлэл', en: 'News Briefings', descMn: 'Порталын мэдээ ба бодлогын тойм' },
  { key: 'report', mn: 'Тайлан, Дата', en: 'Reports', descMn: 'Үндэсний тайлан ба судалгааны баримт' },
  { key: 'org', mn: 'Байгууллага', en: 'Organizations', descMn: 'Аймаг, хотын залуучуудын зөвлөлүүд' },
];

const NEWS_CATEGORY_LABELS: Record<Exclude<NewsCategoryKey, 'all'>, { mn: string; en: string }> = {
  national: { mn: 'Үндэсний бодлого', en: 'National Policy' },
  youth: { mn: 'Залуучууд', en: 'Youth' },
  education: { mn: 'Боловсрол', en: 'Education' },
  society: { mn: 'Нийгэм', en: 'Society' },
  international: { mn: 'Олон улс', en: 'International' },
};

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

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  isOpen,
  initialSection = 'hub',
  initialEditId = null,
  adminUid,
  adminEmail,
  serverAdminToken = null,
  seedIdsBySection,
  hubItems,
  pulseQuestions,
  policyBills,
  surveys,
  newsItems,
  reports,
  organizations,
  onRecordChanged,
  onClose,
}) => {
  const [section, setSection] = useState<AdminSectionKey>(initialSection);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  // Tailored Survey / News / Report / Org Fields
  const [surveyAudience, setSurveyAudience] = useState('15–34 нас');
  const [surveyClosingDate, setSurveyClosingDate] = useState('2027.02.15');
  const [surveyParticipants, setSurveyParticipants] = useState('0');

  const [newsCategory, setNewsCategory] = useState<Exclude<NewsCategoryKey, 'all'>>('national');
  const [newsDate, setNewsDate] = useState('2026.12.09');
  const [newsAuthor, setNewsAuthor] = useState('NYV Редакци');

  const [reportCode, setReportCode] = useState('NYV-2027');
  const [reportPublisher, setReportPublisher] = useState('NYV Судалгааны Төв');
  const [reportDate, setReportDate] = useState('2026.12.09');
  const [reportPages, setReportPages] = useState('48');

  const [orgRegion, setOrgRegion] = useState<Exclude<RegionFilterKey, 'all'>>('ulaanbaatar');
  const [orgMembers, setOrgMembers] = useState('0');
  const [orgEmail, setOrgEmail] = useState('info@nyv.mn');
  const [orgYear, setOrgYear] = useState('2024');

  const sectionCounts = useMemo<Record<AdminSectionKey, number>>(
    () => ({
      hub: hubItems.length,
      pulse: pulseQuestions.length,
      policy: policyBills.length,
      survey: surveys.length,
      news: newsItems.length,
      report: reports.length,
      org: organizations.length,
    }),
    [hubItems, pulseQuestions, policyBills, surveys, newsItems, reports, organizations]
  );

  useEffect(() => {
    if (isOpen) {
      setSection(initialSection);
      setSearchQuery('');
      setConfirmDeleteId(null);
      setStatusMsg(null);
      setErrorMsg(null);
      if (initialEditId) {
        loadItemIntoForm(initialSection, initialEditId);
      } else {
        setShowForm(false);
        setEditingId(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialSection, initialEditId]);

  const startCreate = (sec: AdminSectionKey) => {
    setEditingId(null);
    setTitleMn('');
    setTitleEn('');
    setSummaryMn('');
    setSummaryEn('');
    setConfirmDeleteId(null);
    setErrorMsg(null);
    setStatusMsg(null);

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
    } else if (sec === 'news') {
      const n = newsItems.find((i) => i.id === id);
      if (!n) return;
      setTitleMn(n.title.mn);
      setTitleEn(n.title.en);
      setSummaryMn(n.summary.mn);
      setSummaryEn(n.summary.en);
      setNewsCategory(n.category);
      setNewsDate(n.publishedAt);
      setNewsAuthor(n.author.mn);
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
      setReportPages(String(r.pages));
    } else if (sec === 'org') {
      const o = organizations.find((i) => i.id === id);
      if (!o) return;
      setTitleMn(o.name.mn);
      setTitleEn(o.name.en);
      setSummaryMn(o.focus.mn);
      setSummaryEn(o.focus.en);
      setOrgRegion(o.region);
      setOrgMembers(String(o.memberCount));
      setOrgEmail(o.contactEmail);
      setOrgYear(String(o.establishedYear));
    }
  };

  if (!isOpen) return null;

  const rawItems: { id: string; title: string; subtitle: string; isSeed: boolean }[] = (() => {
    switch (section) {
      case 'hub':
        return hubItems.map((i) => ({
          id: i.id,
          title: i.title[lang],
          subtitle: `${i.tab.toUpperCase()} · ${i.subCategory[lang]}`,
          isSeed: seedIdsBySection.hub.has(i.id),
        }));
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
          subtitle: `${s.participantsCount} оролцогч · ${s.closingDate}`,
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
          subtitle: `${r.code} · ${r.pages} хуудас`,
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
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
        ...(hubUrl.trim() ? { externalUrl: hubUrl.trim() } : {}),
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
        stage: existing?.stage ?? 'implementation',
        focusCategory: policyFocus,
        targetAgeGroup: { mn: policyAgeGroup.trim() || '15–34 нас (-18)', en: policyAgeGroup.trim() || 'Ages 15–34' },
        under18Relevance: policyFocus === 'under_18' ? 'high' : 'medium',
        updatedAt: existing?.updatedAt ?? '2026.12.09',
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
        supportersCount: existing?.supportersCount ?? 0,
        concernCount: existing?.concernCount ?? 0,
      };
    } else if (section === 'survey') {
      const existing = surveys.find((s) => s.id === targetId);
      payload = {
        title: { mn: titleMn.trim(), en: enTitle },
        description: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        targetAudience: { mn: surveyAudience.trim() || '15–34 нас', en: surveyAudience.trim() || 'Ages 15–34' },
        closingDate: surveyClosingDate.trim() || '2027.02.15',
        participantsCount: Number(surveyParticipants) || existing?.participantsCount || 0,
        status: existing?.status ?? 'open',
        questions: existing?.questions ?? [
          {
            id: 'q1',
            prompt: { mn: 'Та энэ сэдвээр ямар байр суурьтай байна вэ?', en: 'What is your view?' },
            type: 'single',
            required: true,
            options: [
              { id: 'yes', label: { mn: 'Дэмжиж байна', en: 'Support' } },
              { id: 'improve', label: { mn: 'Шинэчлэх шаардлагатай', en: 'Needs reform' } },
            ],
          },
        ],
      };
    } else if (section === 'news') {
      const existing = newsItems.find((n) => n.id === targetId);
      payload = {
        category: newsCategory,
        categoryLabel: NEWS_CATEGORY_LABELS[newsCategory],
        title: { mn: titleMn.trim(), en: enTitle },
        summary: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        body: existing?.body ?? [{ mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle }],
        publishedAt: newsDate.trim() || '2026.12.09',
        author: { mn: newsAuthor.trim() || 'NYV Редакци', en: newsAuthor.trim() || 'NYV Desk' },
        readMinutes: existing?.readMinutes ?? 3,
        imageUrl: existing?.imageUrl ?? '/src/assets/images/nyv_hero_forum_1796134360031.jpg',
      };
    } else if (section === 'report') {
      const existing = reports.find((r) => r.id === targetId);
      payload = {
        code: reportCode.trim() || 'NYV-2027',
        title: { mn: titleMn.trim(), en: enTitle },
        publisher: { mn: reportPublisher.trim() || 'NYV', en: reportPublisher.trim() || 'NYV' },
        publishedAt: reportDate.trim() || '2026.12.09',
        pages: Number(reportPages) || 48,
        summary: { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        keyFindings: existing?.keyFindings ?? [
          { mn: summaryMn.trim() || titleMn.trim(), en: enSum || enTitle },
        ],
        accentVariant: existing?.accentVariant ?? 'red',
      };
    } else if (section === 'org') {
      payload = {
        name: { mn: titleMn.trim(), en: enTitle },
        region: orgRegion,
        regionLabel: REGION_LABELS[orgRegion],
        focus: { mn: summaryMn.trim() || 'Залуучуудын хөгжил', en: enSum || 'Youth development' },
        memberCount: Number(orgMembers) || 0,
        contactEmail: orgEmail.trim() || 'info@nyv.mn',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/75 backdrop-blur-[2px] p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
    >
      <div className="w-full max-w-5xl bg-white border border-[#E2DFD7] rounded-2xl shadow-2xl overflow-hidden h-[90vh] flex flex-col">
        {/* Top Studio Bar */}
        <div className="px-5 sm:px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between gap-4 shrink-0">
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

                  <div className="relative w-full sm:w-64">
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

                {filteredItems.length === 0 ? (
                  <div className="bg-white border border-[#E2DFD7] rounded-2xl p-8 text-center text-xs text-[#475569]">
                    {lang === 'mn' ? 'Бичлэг олдсонгүй.' : 'No records match your search.'}
                  </div>
                ) : (
                  <div className="bg-white border border-[#E2DFD7] rounded-2xl divide-y divide-[#E2DFD7]">
                    {filteredItems.map((item) => {
                      const isConfirming = confirmDeleteId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF9F6] transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#0B132B] truncate">
                              {item.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#64748B] mt-0.5">
                              <span>{item.subtitle}</span>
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
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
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
                                <button
                                  type="button"
                                  onClick={() => loadItemIntoForm(section, item.id)}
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
                      {editingId
                        ? `${activeSectionMeta[lang]} · ${lang === 'mn' ? 'Засах' : 'Edit'}`
                        : `${activeSectionMeta[lang]} · ${lang === 'mn' ? 'Шинэ нэмэх' : 'Add New'}`}
                    </h3>
                    <p className="text-[11px] text-[#64748B]">
                      {lang === 'mn'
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

                {/* Common Title Row */}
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
                          placeholder="ж.нь: 2027.03.01 хүртэл"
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
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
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

                {/* SECTION: SURVEY */}
                {section === 'survey' && (
                  <div className="space-y-4">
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
                          Оролцогчдын тоо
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
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        Судалгааны тайлбар (MN)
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

                {/* SECTION: NEWS */}
                {section === 'news' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Мэдээний ангилал *
                        </label>
                        <select
                          value={newsCategory}
                          onChange={(e) =>
                            setNewsCategory(e.target.value as Exclude<NewsCategoryKey, 'all'>)
                          }
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        >
                          <option value="national">Үндэсний бодлого</option>
                          <option value="youth">Залуучууд</option>
                          <option value="education">Боловсрол</option>
                          <option value="society">Нийгэм</option>
                          <option value="international">Олон улс</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Нийтэлсэн огноо
                        </label>
                        <input
                          type="text"
                          value={newsDate}
                          onChange={(e) => setNewsDate(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B132B] mb-1">
                          Зохиогч / Редакци
                        </label>
                        <input
                          type="text"
                          value={newsAuthor}
                          onChange={(e) => setNewsAuthor(e.target.value)}
                          className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] mb-1">
                        Мэдээний товч агуулга (MN)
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
                          min={1990}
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
