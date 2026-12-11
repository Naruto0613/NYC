import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Columns3,
  Edit3,
  GraduationCap,
  KeyRound,
  Lock,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Ticket,
  X,
} from 'lucide-react';
import type {
  Language,
  UniversityCountryKey,
  YouthHubAccessResult,
  YouthHubItem,
  YouthHubTab,
} from '../types/portal';
import type { CouponRedeemResult } from '../services/couponService';
import {
  TOP_UNIVERSITIES_BY_COUNTRY,
  UNIVERSITY_COUNTRIES,
} from '../data/universitiesData';
import {
  filterUniversities,
  filterYouthHubItems,
  parseAcceptancePercentage,
  sanitizeSafeUrl,
  type AcceptanceTierFilter,
  type TuitionTierFilter,
} from '../utils/portalLogic';
import { InlineWarningBanner } from './AlertSystem';
import { SafeImage } from './SafeImage';
import { UniversityProfileView } from './UniversityProfileView';

const DEFAULT_GUIDE_IMAGES: Record<Exclude<YouthHubTab, 'university'>, string> = {
  opportunities: '/src/assets/images/hub_scholarships_campus_1796663245291.jpg',
  learn: '/src/assets/images/hub_debate_leadership_1796663246588.jpg',
  act: '/src/assets/images/hub_community_action_1796663245924.jpg',
  impact: '/src/assets/images/youth_volunteers_rural_1796663247135.jpg',
};

const COUNTRY_ISO: Record<UniversityCountryKey, string> = {
  usa: 'US',
  china: 'CN',
  mongolia: 'MN',
  south_korea: 'KR',
  germany: 'DE',
};

interface YouthHubSectionProps {
  lang: Language;
  items: YouthHubItem[];
  activeTab: YouthHubTab;
  onSelectTab: (tab: YouthHubTab) => void;
  onToggleJoin: (itemId: string) => void;
  focusedItemId?: string | null;
  savedUniversityIds?: string[];
  onToggleSaveUniversity?: (uniId: string) => void;
  externalSelectedUniId?: string | null;
  onClearExternalSelectedUni?: () => void;
  hideInlineTabs?: boolean;
  youthHubAccess: YouthHubAccessResult;
  onRedeemCoupon: (code: string) => Promise<CouponRedeemResult>;
  onRequireAuth: (mode?: 'login' | 'register') => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (itemId: string) => void;
}

const HUB_TABS: {
  key: YouthHubTab;
  title: string;
}[] = [
  { key: 'opportunities', title: 'OPPORTUNITIES' },
  { key: 'learn', title: 'LEARN' },
  { key: 'act', title: 'ACT' },
  { key: 'impact', title: 'IMPACT' },
  { key: 'university', title: 'UNIVERSITY' },
];

export const YouthHubSection: React.FC<YouthHubSectionProps> = ({
  lang,
  items,
  activeTab,
  onSelectTab,
  onToggleJoin,
  focusedItemId = null,
  savedUniversityIds = [],
  onToggleSaveUniversity,
  externalSelectedUniId = null,
  onClearExternalSelectedUni,
  hideInlineTabs = false,
  youthHubAccess,
  onRedeemCoupon,
  onRequireAuth,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(focusedItemId);
  const [selectedCountry, setSelectedCountry] = useState<UniversityCountryKey>('usa');
  const [expandedUniId, setExpandedUniId] = useState<string | null>(null);
  const [uniSearchQuery, setUniSearchQuery] = useState('');
  const [tuitionTier, setTuitionTier] = useState<TuitionTierFilter>('all');
  const [acceptanceTier, setAcceptanceTier] = useState<AcceptanceTierFilter>('all');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareDrawer, setShowCompareDrawer] = useState(false);

  const [couponInput, setCouponInput] = useState('');
  const [couponSubmitting, setCouponSubmitting] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  useEffect(() => {
    if (focusedItemId) {
      setExpandedItemId(focusedItemId);
    }
  }, [focusedItemId]);

  useEffect(() => {
    if (externalSelectedUniId) {
      setExpandedUniId(externalSelectedUniId);
      onClearExternalSelectedUni?.();
    }
  }, [externalSelectedUniId, onClearExternalSelectedUni]);

  const filteredItems =
    activeTab === 'university' ? [] : filterYouthHubItems(items, activeTab, 'all');

  const allUniversities = useMemo(
    () => Object.values(TOP_UNIVERSITIES_BY_COUNTRY).flat(),
    []
  );

  const displayedUniversities = useMemo(() => {
    const hasGlobalFilter =
      uniSearchQuery.trim().length > 0 ||
      tuitionTier !== 'all' ||
      acceptanceTier !== 'all';
    const pool = uniSearchQuery.trim()
      ? allUniversities
      : TOP_UNIVERSITIES_BY_COUNTRY[selectedCountry];
    return filterUniversities(hasGlobalFilter && uniSearchQuery.trim() ? allUniversities : pool, {
      query: uniSearchQuery,
      tuitionTier,
      acceptanceTier,
    });
  }, [allUniversities, selectedCountry, uniSearchQuery, tuitionTier, acceptanceTier]);

  const selectedUniversity = useMemo(
    () => allUniversities.find((u) => u.id === expandedUniId) ?? null,
    [allUniversities, expandedUniId]
  );

  const compareUniversities = useMemo(
    () => allUniversities.filter((u) => compareIds.includes(u.id)),
    [allUniversities, compareIds]
  );

  const handleTabSwitch = (tab: YouthHubTab) => {
    onSelectTab(tab);
    setExpandedItemId(null);
    setExpandedUniId(null);
  };

  const handleCountrySwitch = (country: UniversityCountryKey) => {
    setSelectedCountry(country);
    setUniSearchQuery('');
    setExpandedUniId(null);
  };

  const toggleCompare = (uniId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(uniId)) {
        const next = prev.filter((id) => id !== uniId);
        if (next.length === 0) setShowCompareDrawer(false);
        return next;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), uniId];
      }
      return [...prev, uniId];
    });
  };

  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);

    if (!couponInput.trim()) {
      setCouponError(
        lang === 'mn'
          ? 'Төлбөрийн купон кодоо оруулна уу. Хүчинтэй кодгүйгээр Youth Hub ашиглах боломжгүй.'
          : 'Please enter a valid payment coupon code to unlock Youth Hub.'
      );
      return;
    }

    setCouponSubmitting(true);
    try {
      const result = await onRedeemCoupon(couponInput);
      if (!result.success) {
        setCouponError(
          result.error ||
            (lang === 'mn'
              ? 'Оруулсан купон код бүртгэлгүй эсвэл хүчингүй байна.'
              : 'Invalid or unrecognized coupon code.')
        );
      } else {
        setCouponInput('');
        setCouponError(null);
      }
    } catch (err) {
      setCouponError(
        err instanceof Error
          ? err.message
          : lang === 'mn'
          ? 'Купон шалгах явцад алдаа гарлаа.'
          : 'Failed to verify coupon code.'
      );
    } finally {
      setCouponSubmitting(false);
    }
  };

  return (
    <section
      id="section-youthhub"
      aria-labelledby="heading-youthhub"
      className="w-full py-12 sm:py-16 nyv-canvas border-b border-[#E2DFD7]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn'
                ? 'ТЭТГЭЛЭГ БА 100 ИХ СУРГУУЛЬ · ГИШҮҮНЧЛЭЛИЙН ЭРХ'
                : 'OPPORTUNITIES & 100 GLOBAL UNIVERSITIES · PREMIUM HUB'}
            </div>
            <h2
              id="heading-youthhub"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-[#0B132B]"
            >
              YOUTH HUB
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {youthHubAccess.allowed ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs font-bold rounded-xl">
                <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                <span>
                  {youthHubAccess.grantedBy === 'admin'
                    ? lang === 'mn'
                      ? 'Админ эрхээр нээлттэй'
                      : 'Admin Access'
                    : youthHubAccess.redeemedCouponCode
                    ? lang === 'mn'
                      ? `Төлбөрийн эрх идэвхтэй · ${youthHubAccess.redeemedCouponCode}`
                      : `Unlocked · ${youthHubAccess.redeemedCouponCode}`
                    : lang === 'mn'
                    ? 'Youth Hub эрх идэвхтэй'
                    : 'Youth Hub Active'}
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FEF2F2] border border-[#FECACA] text-[#B72429] text-xs font-bold rounded-xl">
                <Lock className="w-3.5 h-3.5" />
                <span>
                  {lang === 'mn' ? 'Төлбөртэй хэсэг (Түгжээтэй)' : 'Paid Access Required'}
                </span>
              </div>
            )}

            {isAdmin && onAdminAdd && (
              <button
                type="button"
                onClick={onAdminAdd}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Хөтөлбөр нэмэх' : 'Add Item'}</span>
              </button>
            )}

            {youthHubAccess.allowed && activeTab !== 'university' && (
              <button
                type="button"
                onClick={() => handleTabSwitch('university')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#E2DFD7] hover:border-[#B72429] text-xs font-bold text-[#0B132B] rounded-xl transition-colors whitespace-nowrap shadow-xs"
              >
                <GraduationCap className="w-4 h-4 text-[#B72429]" />
                <span>
                  {lang === 'mn' ? '100 Их сургуулийн дата' : '100 Universities'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* PAID ACCESS GATE: Blocks all Youth Hub cards and 100-University directory until valid coupon redeemed */}
        {!youthHubAccess.allowed ? (
          <div data-testid="youthhub-paywall" className="space-y-6">
            <InlineWarningBanner
              testId="youthhub-gate-warning"
              severity={youthHubAccess.reason === 'COUPON_REQUIRED' ? 'warning' : 'error'}
              title={
                youthHubAccess.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Анхаар: Нэвтэрч бүртгүүлээгүй байна'
                    : 'Authentication Required'
                  : youthHubAccess.reason === 'EMAIL_UNVERIFIED'
                  ? lang === 'mn'
                    ? 'Анхаар: И-мэйл баталгаажаагүй байна'
                    : 'Email Verification Required'
                  : youthHubAccess.reason === 'PROFILE_INCOMPLETE'
                  ? lang === 'mn'
                    ? 'Анхаар: Гишүүний бүртгэл дутуу байна'
                    : 'Member Profile Incomplete'
                  : lang === 'mn'
                  ? 'Анхаар: Youth Hub төлбөр баталгаажаагүй байна'
                  : 'Youth Hub Payment / Coupon Required'
              }
              message={
                youthHubAccess.message?.[lang] ??
                (lang === 'mn'
                  ? 'Youth Hub хэсгийг нээхийн тулд хүчинтэй купон код оруулна уу.'
                  : 'Enter a valid coupon code to unlock Youth Hub.')
              }
              actionLabel={
                youthHubAccess.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Бүртгүүлэх'
                    : 'Register'
                  : youthHubAccess.reason !== 'COUPON_REQUIRED'
                  ? lang === 'mn'
                    ? 'Баталгаажуулах'
                    : 'Complete Verification'
                  : undefined
              }
              onAction={
                youthHubAccess.reason === 'UNAUTHENTICATED'
                  ? () => onRequireAuth('register')
                  : youthHubAccess.reason !== 'COUPON_REQUIRED'
                  ? () => onRequireAuth('login')
                  : undefined
              }
              secondaryActionLabel={
                youthHubAccess.reason === 'UNAUTHENTICATED'
                  ? lang === 'mn'
                    ? 'Нэвтрэх'
                    : 'Sign In'
                  : undefined
              }
              onSecondaryAction={
                youthHubAccess.reason === 'UNAUTHENTICATED'
                  ? () => onRequireAuth('login')
                  : undefined
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 7 Cols: Institutional Value & Paid Access Policy */}
              <div className="lg:col-span-7 nyv-navy-hero text-white border border-[#1E293B] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4943A]/15 border border-[#D4943A]/40 rounded-lg text-[11px] font-mono font-bold text-[#D4943A]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'mn'
                        ? 'ТӨЛБӨРТЭЙ МЭДЭЭЛЛИЙН САН · КУПОН ЭРХ'
                        : 'PREMIUM DIRECTORY · COUPON ACCESS'}
                    </span>
                  </div>

                  <h3 className="font-serif text-[22px] sm:text-[28px] font-semibold leading-snug text-white">
                    {lang === 'mn'
                      ? '100 их сургууль, тэтгэлэг ба залуусын боломжууд'
                      : '100 Global Universities, Scholarships & Opportunities'}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {lang === 'mn'
                      ? 'Youth Hub хэсэгт 5 улсын шилдэг 100 их сургуулийн бодит элсэлтийн босго, зардлын тооцоолуур, тэтгэлэг болон сайн дурын хөтөлбөрүүдийг төлбөртэй эрхээр нээж ашиглана.'
                      : 'Access curated admissions thresholds, tuition breakdowns for 100 top universities across 5 countries, verified scholarships, and leadership programs.'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                    {[
                      lang === 'mn'
                        ? '5 улсын 100 их сургуулийн нарийвчилсан профайл'
                        : '100 university admission dossiers across 5 nations',
                      lang === 'mn'
                        ? 'Тэтгэлэг, олон улсын хөтөлбөр ба дадлагын сан'
                        : 'Verified scholarships, internships & MUN listings',
                      lang === 'mn'
                        ? 'Сургалтын төлбөр ба тэнцэх магадлалын харьцуулалт'
                        : 'Side-by-side tuition & selectivity comparison',
                      lang === 'mn'
                        ? 'Өөрийн бүртгэлд сургууль болон хөтөлбөр хадгалах'
                        : 'Bookmark universities & track deadlines in your profile',
                    ].map((benefit, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.06] border border-white/10"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4943A] shrink-0 mt-0.5" />
                        <span className="text-white/90 leading-snug">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-white/75">
                  <span>
                    {lang === 'mn'
                      ? 'Төлбөр баталгаажсаны дараа купон код нэг удаа идэвхжүүлэхэд таны бүртгэлд бүрэн нээгдэнэ.'
                      : 'Once your payment is confirmed, redeem your issued coupon code once to unlock your account.'}
                  </span>
                </div>
              </div>

              {/* Right 5 Cols: Coupon Redemption Box */}
              <div className="lg:col-span-5 bg-white border border-[#E2DFD7] rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FAF9F6] border border-[#E2DFD7] flex items-center justify-center text-[#B72429]">
                      <Ticket className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0B132B]">
                        {lang === 'mn'
                          ? 'Купон кодоор эрх нээх'
                          : 'Redeem Coupon Code'}
                      </h3>
                      <p className="text-[11px] text-[#64748B]">
                        {lang === 'mn'
                          ? 'Төлбөр төлсөн баталгаажуулах кодоо оруулна уу'
                          : 'Enter your official Youth Hub coupon code'}
                      </p>
                    </div>
                  </div>

                  {couponError && (
                    <div
                      role="alert"
                      data-testid="coupon-error-alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#B72429]/40 border-l-4 border-l-[#B72429] rounded-xl text-xs font-semibold text-[#991B1B]"
                    >
                      <AlertTriangle className="w-4 h-4 text-[#B72429] shrink-0 mt-0.5" />
                      <span>{couponError}</span>
                    </div>
                  )}

                  <form
                    data-testid="coupon-redeem-form"
                    onSubmit={handleCouponSubmit}
                    className="space-y-3.5"
                  >
                    <div>
                      <label
                        htmlFor="youthhub-coupon-input"
                        className="block text-xs font-bold text-[#0B132B] mb-1.5"
                      >
                        {lang === 'mn' ? 'Купон код *' : 'Coupon Code *'}
                      </label>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="youthhub-coupon-input"
                          data-testid="coupon-code-input"
                          type="text"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value.toUpperCase());
                            if (couponError) setCouponError(null);
                          }}
                          placeholder="NYV-XXXX-XXXX"
                          autoComplete="off"
                          spellCheck={false}
                          maxLength={64}
                          className="w-full h-11 pl-10 pr-3.5 font-mono text-sm uppercase tracking-wider bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      data-testid="coupon-redeem-btn"
                      disabled={couponSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 bg-[#B72429] hover:bg-[#0B132B] disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                    >
                      <span>
                        {couponSubmitting
                          ? lang === 'mn'
                            ? 'Купон шалгаж байна...'
                            : 'Verifying Code...'
                          : lang === 'mn'
                          ? 'Купон код баталгаажуулах'
                          : 'Activate Youth Hub'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2DFD7] text-[11px] text-[#475569] space-y-2">
                  <p>
                    {lang === 'mn'
                      ? 'Код таарахгүй, хугацаа дууссан эсвэл төлбөр баталгаажаагүй тохиолдолд Youth Hub руу нэвтрэх боломжгүй.'
                      : 'Youth Hub cannot be accessed if the code is invalid, inactive, expired, or unpaid.'}
                  </p>
                  {youthHubAccess.reason !== 'COUPON_REQUIRED' && (
                    <button
                      type="button"
                      onClick={() =>
                        onRequireAuth(
                          youthHubAccess.reason === 'UNAUTHENTICATED' ? 'register' : 'login'
                        )
                      }
                      className="font-bold text-[#B72429] hover:underline"
                    >
                      {youthHubAccess.reason === 'UNAUTHENTICATED'
                        ? lang === 'mn'
                          ? 'Эхлээд гишүүнээр бүртгүүлэх / нэвтрэх →'
                          : 'Register or sign in first →'
                        : lang === 'mn'
                        ? 'Гишүүний баталгаажуулалтаа дуусгах →'
                        : 'Finish member verification →'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Single Clean Underline Tab Bar */}
            {!hideInlineTabs && (
              <div
                role="tablist"
                aria-label="YouthHub Mongolia pillars"
                className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-2.5 mb-7 border-b border-[#D8D3C8]"
              >
                {HUB_TABS.map((tab, idx) => {
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabSwitch(tab.key)}
                      className={`pb-2 text-xs font-bold tracking-[0.06em] whitespace-nowrap shrink-0 border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                        isActive
                          ? 'text-[#B72429] border-[#B72429]'
                          : 'text-[#475569] border-transparent hover:text-[#0B132B]'
                      }`}
                    >
                      <span className="font-mono text-[10.5px] opacity-75">0{idx + 1}</span>
                      <span>{tab.title}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* NYV UNIVERSITY DIRECTORY */}
            {activeTab === 'university' ? (
          <div data-testid="university-directory" className="space-y-6">
            {/* NYV Navy & Gold Admissions Explorer Header */}
            <div className="nyv-navy-hero text-white rounded-2xl p-4 sm:p-7 border border-[#1E293B]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#D4943A]">
                    {lang === 'mn'
                      ? 'NYV ОЛОН УЛСЫН ЭЛСЭЛТИЙН САН'
                      : 'NYV GLOBAL ADMISSIONS EXPLORER'}
                  </div>
                  <h3 className="font-serif text-[20px] sm:text-[26px] font-semibold leading-tight text-white">
                    {lang === 'mn'
                      ? '5 улсын шилдэг 100 их сургуулийн элсэлт, төлбөр ба тэтгэлэг'
                      : 'Direct admissions, tuition & scholarship data for 100 top universities'}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75">
                    {lang === 'mn'
                      ? 'Эх хэл дээрх албан ёсны нэр · Шаардлагатай шалгалт · 1 жилийн зардлын задаргаа'
                      : 'Authentic native names · Entrance thresholds · Itemized annual cost breakdown'}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
                  <div className="px-2.5 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-center">
                    <div className="font-mono text-lg sm:text-xl font-bold text-[#D4943A] tabular-nums">
                      100
                    </div>
                    <div className="text-[10.5px] text-white/70">
                      {lang === 'mn' ? 'Их сургууль' : 'Universities'}
                    </div>
                  </div>
                  <div className="px-2.5 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-center">
                    <div className="font-mono text-lg sm:text-xl font-bold text-white tabular-nums">
                      5
                    </div>
                    <div className="text-[10.5px] text-white/70">
                      {lang === 'mn' ? 'Улс' : 'Countries'}
                    </div>
                  </div>
                  <div className="px-2.5 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-center">
                    <div className="font-mono text-lg sm:text-xl font-bold text-[#10B981] tabular-nums">
                      {displayedUniversities.length}
                    </div>
                    <div className="text-[10.5px] text-white/70">
                      {lang === 'mn' ? 'Илэрц' : 'Shown'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Country Selector + Structured Filter Bar */}
            <div className="bg-white border border-[#E2DFD7] rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label={lang === 'mn' ? 'Улс сонгох' : 'Select country'}
                  className="flex flex-wrap items-center gap-2"
                >
                  {UNIVERSITY_COUNTRIES.map((country) => {
                    const active = !uniSearchQuery.trim() && selectedCountry === country.key;
                    return (
                      <button
                        key={country.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleCountrySwitch(country.key)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#0B132B] text-white'
                            : 'bg-[#FAF9F6] text-[#0B132B] border border-[#E2DFD7] hover:border-[#B72429]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                            active ? 'bg-[#D4943A] text-[#0B132B]' : 'bg-[#EAE7DF] text-[#475569]'
                          }`}
                        >
                          {COUNTRY_ISO[country.key]}
                        </span>
                        <span>{country.label[lang]}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            active ? 'text-white/75' : 'text-[#64748B]'
                          }`}
                        >
                          20
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-80 shrink-0">
                  <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={uniSearchQuery}
                    onChange={(e) => {
                      setUniSearchQuery(e.target.value);
                      setExpandedUniId(null);
                    }}
                    placeholder={
                      lang === 'mn'
                        ? 'Сургууль, хот, хөтөлбөр хайх (ж: TUM, Hansung)...'
                        : 'Search university, city, major (e.g. TUM, Hansung)...'
                    }
                    aria-label={lang === 'mn' ? 'Их сургууль хайх' : 'Search universities'}
                    className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                  />
                  {uniSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setUniSearchQuery('')}
                      aria-label={lang === 'mn' ? 'Хайлт цэвэрлэх' : 'Clear search'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded-lg text-[#475569] hover:text-[#0B132B]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Tuition, Selectivity & Compare Bar */}
              <div className="pt-3 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#475569]">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#B72429]" />
                    <span>{lang === 'mn' ? 'Шүүлтүүр:' : 'Filters:'}</span>
                  </span>

                  <select
                    aria-label={lang === 'mn' ? 'Сургалтын төлбөрийн ангилал' : 'Tuition range'}
                    value={tuitionTier}
                    onChange={(e) => setTuitionTier(e.target.value as TuitionTierFilter)}
                    className="h-9 w-full sm:w-auto px-2.5 text-xs font-semibold bg-[#FAF9F6] border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                  >
                    <option value="all">
                      {lang === 'mn' ? 'Бүх төлбөр' : 'All Tuition Tiers'}
                    </option>
                    <option value="low">
                      {lang === 'mn' ? 'Үнэгүй / Бага (<$5k)' : 'Low / Free (<$5k)'}
                    </option>
                    <option value="mid">
                      {lang === 'mn' ? 'Дундаж ($5k–$20k)' : 'Moderate ($5k–$20k)'}
                    </option>
                    <option value="high">
                      {lang === 'mn' ? 'Өндөр (>$20k)' : 'Premium (>$20k)'}
                    </option>
                  </select>

                  <select
                    aria-label={lang === 'mn' ? 'Элсэлтийн өрсөлдөөн' : 'Selectivity'}
                    value={acceptanceTier}
                    onChange={(e) => setAcceptanceTier(e.target.value as AcceptanceTierFilter)}
                    className="h-9 w-full sm:w-auto px-2.5 text-xs font-semibold bg-[#FAF9F6] border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                  >
                    <option value="all">
                      {lang === 'mn' ? 'Бүх тэнцэх хувь' : 'All Acceptance Rates'}
                    </option>
                    <option value="selective">
                      {lang === 'mn' ? 'Өндөр өрсөлдөөнт (<20%)' : 'Highly Selective (<20%)'}
                    </option>
                    <option value="moderate">
                      {lang === 'mn' ? 'Дундаж (20–50%)' : 'Moderate (20–50%)'}
                    </option>
                    <option value="accessible">
                      {lang === 'mn' ? 'Нээлттэй (>50%)' : 'Accessible (>50%)'}
                    </option>
                  </select>

                  {(tuitionTier !== 'all' || acceptanceTier !== 'all') && (
                    <button
                      type="button"
                      onClick={() => {
                        setTuitionTier('all');
                        setAcceptanceTier('all');
                      }}
                      className="text-[11px] font-bold text-[#B72429] hover:underline"
                    >
                      {lang === 'mn' ? 'Цэвэрлэх' : 'Reset'}
                    </button>
                  )}
                </div>

                {compareUniversities.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowCompareDrawer((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    <Columns3 className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'mn'
                        ? `Харьцуулах (${compareUniversities.length}/3)`
                        : `Compare (${compareUniversities.length}/3)`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Side-by-Side Comparison Matrix */}
            {showCompareDrawer && compareUniversities.length > 0 && !selectedUniversity && (
              <div className="bg-white border border-[#0B132B] rounded-2xl overflow-hidden shadow-md">
                <div className="px-5 py-3.5 bg-[#0B132B] text-white flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Columns3 className="w-4 h-4 text-[#D4943A]" />
                    <span>
                      {lang === 'mn'
                        ? 'Сонгосон сургуулиудын харьцуулалт'
                        : 'Side-by-Side University Comparison'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setCompareIds([]);
                        setShowCompareDrawer(false);
                      }}
                      className="text-[11px] text-white/75 hover:text-white"
                    >
                      {lang === 'mn' ? 'Бүгдийг цэвэрлэх' : 'Clear all'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCompareDrawer(false)}
                      aria-label="Close comparison"
                      className="text-white/75 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#FAF9F6] border-b border-[#E2DFD7]">
                        <th className="p-3.5 font-bold text-[#64748B] w-40">
                          {lang === 'mn' ? 'Үзүүлэлт' : 'Metric'}
                        </th>
                        {compareUniversities.map((u) => (
                          <th key={u.id} className="p-3.5 font-bold text-[#0B132B] min-w-[200px]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate">{u.name[lang]}</span>
                              <button
                                type="button"
                                onClick={() => toggleCompare(u.id)}
                                className="text-[#64748B] hover:text-[#B72429]"
                                aria-label="Remove from compare"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2DFD7]">
                      <tr>
                        <td className="p-3.5 font-semibold text-[#475569]">
                          {lang === 'mn' ? 'Тэнцэх хувь' : 'Acceptance'}
                        </td>
                        {compareUniversities.map((u) => (
                          <td key={u.id} className="p-3.5 font-mono font-bold text-[#B72429] tabular-nums">
                            {u.acceptanceRate}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-[#475569]">
                          {lang === 'mn' ? 'Сургалтын төлбөр' : 'Annual Tuition'}
                        </td>
                        {compareUniversities.map((u) => (
                          <td key={u.id} className="p-3.5 font-mono font-bold text-[#0B132B] tabular-nums">
                            {u.tuition[lang]}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-[#475569]">
                          {lang === 'mn' ? 'Дүнгийн босго' : 'Min GPA'}
                        </td>
                        {compareUniversities.map((u) => (
                          <td key={u.id} className="p-3.5 font-mono text-[#0B132B] tabular-nums">
                            {u.minGpa}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-[#475569]">
                          {lang === 'mn' ? 'Хэлний шаардлага' : 'Language Exam'}
                        </td>
                        {compareUniversities.map((u) => (
                          <td key={u.id} className="p-3.5 text-[#0B132B]">
                            {u.nativeLangExam ? u.nativeLangExam[lang] : `IELTS ${u.ieltsMin}`}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-[#475569]">
                          {lang === 'mn' ? 'Профайл' : 'Dossier'}
                        </td>
                        {compareUniversities.map((u) => (
                          <td key={u.id} className="p-3.5">
                            <button
                              type="button"
                              onClick={() => setExpandedUniId(u.id)}
                              className="font-bold text-[#B72429] hover:underline"
                            >
                              {lang === 'mn' ? 'Дэлгэрэнгүй нээх →' : 'Open Profile →'}
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {selectedUniversity ? (
              <UniversityProfileView
                lang={lang}
                uni={selectedUniversity}
                onBack={() => setExpandedUniId(null)}
                isSaved={savedUniversityIds.includes(selectedUniversity.id)}
                onToggleSave={
                  onToggleSaveUniversity
                    ? () => onToggleSaveUniversity(selectedUniversity.id)
                    : undefined
                }
              />
            ) : displayedUniversities.length === 0 ? (
              <div className="bg-white border border-[#E2DFD7] rounded-2xl p-8 text-center">
                <p className="text-sm font-semibold text-[#0B132B] mb-1">
                  {lang === 'mn'
                    ? 'Хайлт ба шүүлтүүрт тохирох их сургууль олдсонгүй.'
                    : 'No matching universities found.'}
                </p>
                <p className="text-xs text-[#475569] mb-4">
                  {lang === 'mn'
                    ? 'Шүүлтүүр эсвэл хайлтын үгээ өөрчилж үзнэ үү.'
                    : 'Try resetting your tuition/selectivity filters or search keyword.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setUniSearchQuery('');
                    setTuitionTier('all');
                    setAcceptanceTier('all');
                  }}
                  className="px-4 py-2 text-xs font-bold bg-[#B72429] text-white rounded-xl"
                >
                  {lang === 'mn' ? 'Бүх шүүлтүүр цэвэрлэх' : 'Reset All Filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedUniversities.map((uni) => {
                  const isSaved = savedUniversityIds.includes(uni.id);
                  const isCompared = compareIds.includes(uni.id);
                  const acceptPct = parseAcceptancePercentage(uni.acceptanceRate);
                  const sealLetter = uni.name.en.trim().charAt(0).toUpperCase();

                  return (
                    <article
                      key={uni.id}
                      data-testid={`uni-card-${uni.id}`}
                      onClick={() => setExpandedUniId(uni.id)}
                      className={`flex flex-col justify-between bg-white border rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#B72429] hover:shadow-md cursor-pointer transition-all duration-150 group ${
                        isCompared ? 'border-[#0B132B]' : 'border-[#E2DFD7]'
                      }`}
                    >
                      <div>
                        <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2DFD7] bg-[#F3F1EC]">
                          <SafeImage
                            src={
                              uni.imageUrl ??
                              '/src/assets/images/uni_campus_usa_1796842695859.jpg'
                            }
                            alt={`${uni.name[lang]} campus`}
                            fallbackTitle={uni.name[lang]}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-5 pb-0">
                          {/* BNX-Style Header: Monogram Seal + Rank + Actions */}
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                aria-hidden="true"
                                className="w-9 h-9 rounded-xl bg-[#0B132B] text-[#D4943A] font-serif text-base font-bold flex items-center justify-center shrink-0"
                              >
                                {sealLetter}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[11px]">
                                  <span className="font-mono font-bold text-[#B72429] tabular-nums">
                                    #{String(uni.rank).padStart(2, '0')}
                                  </span>
                                  <span className="text-[#64748B]" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="text-[#475569] font-semibold truncate">
                                    {uni.city[lang]}
                                  </span>
                                </div>
                                <div className="text-[10.5px] text-[#64748B] truncate">
                                  {uni.type[lang]}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCompare(uni.id);
                                }}
                                title={lang === 'mn' ? 'Харьцуулах' : 'Compare'}
                                aria-label={lang === 'mn' ? 'Харьцуулах' : 'Compare university'}
                                className={`px-2 py-1 text-[10.5px] font-bold rounded-lg border transition-colors ${
                                  isCompared
                                    ? 'bg-[#0B132B] text-[#D4943A] border-[#0B132B]'
                                    : 'bg-[#FAF9F6] text-[#475569] border-[#E2DFD7] hover:border-[#0B132B]'
                                }`}
                              >
                                {isCompared ? '✓' : '+'}
                              </button>

                              {onToggleSaveUniversity && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleSaveUniversity(uni.id);
                                  }}
                                  aria-label={
                                    isSaved
                                      ? lang === 'mn'
                                        ? 'Хадгалснаас хасах'
                                        : 'Remove saved university'
                                      : lang === 'mn'
                                      ? 'Сургууль хадгалах'
                                      : 'Save university'
                                  }
                                  className={`p-1.5 rounded-lg transition-colors ${
                                    isSaved
                                      ? 'text-[#B72429] bg-[#FEF2F2]'
                                      : 'text-[#475569] hover:text-[#B72429]'
                                  }`}
                                >
                                  {isSaved ? (
                                    <BookmarkCheck className="w-3.5 h-3.5" />
                                  ) : (
                                    <Bookmark className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Authentic Original-Language Name */}
                          <h3 className="text-[15.5px] font-bold leading-snug text-[#0B132B] group-hover:text-[#B72429] transition-colors mb-1 line-clamp-2">
                            {uni.name[lang]}
                          </h3>

                          {uni.nativeName && (
                            <div className="text-[11px] text-[#64748B] mb-2.5 truncate">
                              {uni.nativeName}
                            </div>
                          )}

                          {/* Featured Majors Strip (max 2 for uncluttered density) */}
                          <div className="text-[11px] text-[#475569] mb-3 truncate">
                            {uni.topPrograms.slice(0, 2).join(' · ')}
                          </div>

                          {/* Acceptance Progress Bar + Metrics */}
                          <div className="space-y-2.5 pt-3 border-t border-[#E2DFD7]">
                            <div>
                              <div className="flex items-center justify-between text-[11px] mb-1">
                                <span className="text-[#64748B]">
                                  {lang === 'mn' ? 'Тэнцэх магадлал' : 'Acceptance Rate'}
                                </span>
                                <span className="font-mono font-bold text-[#B72429] tabular-nums">
                                  {uni.acceptanceRate}
                                </span>
                              </div>
                              <div className="h-1.5 w-full bg-[#F3F1EC] rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#D4943A] rounded-full"
                                  style={{ width: `${Math.min(100, Math.max(4, acceptPct))}%` }}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-[11px]">
                              <div>
                                <div className="text-[#64748B]">Min GPA</div>
                                <div className="font-mono font-bold text-[#0B132B] tabular-nums truncate">
                                  {uni.minGpa.split(' ')[0]}
                                </div>
                              </div>
                              <div>
                                <div className="text-[#64748B]">
                                  {lang === 'mn' ? 'Хэлний шалгалт' : 'Language Exam'}
                                </div>
                                <div className="font-mono font-bold text-[#0B132B] tabular-nums truncate">
                                  {uni.nativeLangExam
                                    ? uni.nativeLangExam[lang].split('(')[0].trim()
                                    : `IELTS ${uni.ieltsMin}`}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mx-5 mb-5 mt-4 pt-3 border-t border-[#E2DFD7] flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[11px] font-bold text-[#0B132B] tabular-nums truncate">
                          {uni.tuition[lang]}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedUniId(uni.id);
                          }}
                          aria-expanded={false}
                          className="inline-flex items-center gap-1 font-bold text-[#B72429] group-hover:underline shrink-0 transition-colors whitespace-nowrap"
                        >
                          <span>{lang === 'mn' ? 'Профайл үзэх' : 'Profile'}</span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* STANDARD PILLAR CARDS GRID (OPPORTUNITIES, LEARN, ACT, IMPACT) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => {
              const isExpanded = expandedItemId === item.id;
              const safeExternalUrl = sanitizeSafeUrl(item.externalUrl);

              if (isExpanded) {
                return (
                  <article
                    key={item.id}
                    data-testid={`expanded-hub-card-${item.id}`}
                    className="col-span-1 md:col-span-2 lg:col-span-3 bg-white border border-[#0B132B] border-t-2 border-t-[#B72429] rounded-2xl p-4 sm:p-9 shadow-md transition-all duration-200"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E2DFD7]">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                        <span className="font-bold tracking-[0.06em] uppercase text-[#B72429]">
                          {item.subCategory[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.deadlineOrMetric[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.organization[lang]}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isAdmin && onAdminEdit && (
                          <button
                            type="button"
                            onClick={() => onAdminEdit(item.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-[#0B132B] text-[#D4943A] rounded-xl"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{lang === 'mn' ? 'Засах' : 'Edit'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setExpandedItemId(null)}
                          aria-label={`${lang === 'mn' ? 'Хураах:' : 'Collapse:'} ${item.title[lang]}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#475569] hover:text-[#0B132B] border border-[#E2DFD7] rounded-xl transition-colors"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span>{lang === 'mn' ? 'Хураах' : 'Collapse'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-8 space-y-4">
                        <h3 className="font-serif text-[22px] sm:text-[26px] font-semibold leading-snug text-[#0B132B]">
                          {item.title[lang]}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-[#0B132B] leading-relaxed max-w-2xl">
                          {item.details ? item.details[lang] : item.summary[lang]}
                        </p>

                        {item.eligibility && (
                          <div className="pt-2">
                            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-1">
                              {lang === 'mn' ? 'ХАМРАХ ХҮРЭЭ' : 'ELIGIBILITY'}
                            </div>
                            <p className="text-sm text-[#0B132B]">{item.eligibility[lang]}</p>
                          </div>
                        )}

                        {item.highlights && item.highlights.length > 0 && (
                          <div className="pt-2">
                            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-2">
                              {lang === 'mn' ? 'ОНЦЛОХ МЭДЭЭЛЭЛ' : 'KEY DETAILS'}
                            </div>
                            <ul className="space-y-2">
                              {item.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-[#475569]"
                                >
                                  <span className="font-mono text-xs font-bold text-[#B72429] mt-0.5 tabular-nums">
                                    0{i + 1}
                                  </span>
                                  <span>{h[lang]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between bg-[#FAF9F6] border border-[#E2DFD7] rounded-2xl overflow-hidden">
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2DFD7]">
                          <SafeImage
                            src={
                              item.imageUrl ??
                              DEFAULT_GUIDE_IMAGES[
                                item.tab === 'university' ? 'learn' : item.tab
                              ]
                            }
                            alt={item.title[lang]}
                            fallbackTitle={item.title[lang]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 space-y-4">
                          <dl className="space-y-2.5 text-xs">
                            <div>
                              <dt className="text-[#64748B] mb-0.5">
                                {lang === 'mn' ? 'Зохион байгуулагч' : 'Organization'}
                              </dt>
                              <dd className="font-semibold text-[#0B132B]">
                                {item.organization[lang]}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#64748B] mb-0.5">
                                {lang === 'mn' ? 'Байршил' : 'Location'}
                              </dt>
                              <dd className="font-semibold text-[#0B132B] inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#B72429]" />
                                <span>{item.location[lang]}</span>
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#64748B] mb-0.5">
                                {lang === 'mn' ? 'Хугацаа / Төлөв' : 'Timeline / Metric'}
                              </dt>
                              <dd className="font-mono font-semibold text-[#0B132B] tabular-nums">
                                {item.deadlineOrMetric[lang]}
                              </dd>
                            </div>
                          </dl>

                          <div className="space-y-2.5 pt-2 border-t border-[#E2DFD7]">
                            {safeExternalUrl && safeExternalUrl.includes('bnx-six') ? (
                              <button
                                type="button"
                                onClick={() => handleTabSwitch('university')}
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors"
                              >
                                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {lang === 'mn'
                                    ? 'NYV Их сургуулийн дата нээх'
                                    : 'Open NYV University Database'}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                              </button>
                            ) : safeExternalUrl ? (
                              <a
                                href={safeExternalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors"
                              >
                                <span>
                                  {item.externalLabel
                                    ? item.externalLabel[lang]
                                    : 'Open External Link'}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            ) : null}

                            <button
                              type="button"
                              onClick={() => onToggleJoin(item.id)}
                              className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                                item.joined
                                  ? 'bg-white text-[#0B132B] border border-[#B72429]'
                                  : 'bg-[#0B132B] hover:bg-[#B72429] text-white'
                              }`}
                            >
                              {item.joined ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B72429]" />
                                  <span>
                                    {lang === 'mn' ? 'Бүртгэгдсэн' : 'Saved / Joined'}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span>{item.actionLabel[lang]}</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={item.id}
                  data-testid={`hub-card-${item.id}`}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a, button')) return;
                    setExpandedItemId(item.id);
                  }}
                  className="flex flex-col bg-white border border-[#E2DFD7] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(11,19,43,0.04)] hover:border-[#B72429] hover:shadow-md cursor-pointer transition-all duration-150 group"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2DFD7] relative">
                    <SafeImage
                      src={
                        item.imageUrl ??
                        DEFAULT_GUIDE_IMAGES[
                          item.tab === 'university' ? 'learn' : item.tab
                        ]
                      }
                      alt={item.title[lang]}
                      fallbackTitle={item.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {isAdmin && onAdminEdit && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdminEdit(item.id);
                        }}
                        aria-label="Edit item"
                        className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 bg-[#0B132B]/90 text-[#D4943A] hover:bg-[#B72429] hover:text-white text-[11px] font-bold rounded-lg transition-colors"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{lang === 'mn' ? 'Засах' : 'Edit'}</span>
                      </button>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B] mb-2">
                      <span className="font-bold tracking-[0.04em] uppercase text-[#B72429] truncate">
                        {item.subCategory[lang]}
                      </span>
                      <span className="font-mono tabular-nums truncate shrink-0">
                        {item.deadlineOrMetric[lang]}
                      </span>
                    </div>

                    <h3 className="text-[15.5px] font-bold leading-snug text-[#0B132B] group-hover:text-[#B72429] transition-colors mb-1.5 line-clamp-2">
                      {item.title[lang]}
                    </h3>

                    <p className="text-xs text-[#475569] leading-relaxed mb-4 line-clamp-1">
                      {item.summary[lang]}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#E2DFD7] flex items-center justify-between gap-3 text-xs">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedItemId(item.id);
                        }}
                        aria-expanded={false}
                        className="inline-flex items-center gap-1 font-bold text-[#0B132B] group-hover:text-[#B72429] transition-colors"
                      >
                        <span>{lang === 'mn' ? 'Дэлгэрэнгүй' : 'Expand details'}</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>

                      {safeExternalUrl && safeExternalUrl.includes('bnx-six') ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTabSwitch('university');
                          }}
                          className="inline-flex items-center gap-1 font-bold text-[#B72429] hover:underline shrink-0"
                        >
                          <span>{lang === 'mn' ? 'Сургуулийн дата' : 'Universities'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : safeExternalUrl ? (
                        <a
                          href={safeExternalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-bold text-[#B72429] hover:underline shrink-0"
                        >
                          <span>{lang === 'mn' ? 'Холбоос' : 'Open'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleJoin(item.id);
                          }}
                          className={`inline-flex items-center gap-1 font-semibold shrink-0 transition-colors ${
                            item.joined
                              ? 'text-[#B72429]'
                              : 'text-[#475569] hover:text-[#0B132B]'
                          }`}
                        >
                          {item.joined ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{lang === 'mn' ? 'Бүртгэгдсэн' : 'Saved'}</span>
                            </>
                          ) : (
                            <span>{item.actionLabel[lang]}</span>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
          </>
        )}
      </div>
    </section>
  );
};
