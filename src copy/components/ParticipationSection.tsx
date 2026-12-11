import React, { useState } from 'react';
import { ArrowUpRight, Edit3, Mail, MapPin, Phone, Plus, Users } from 'lucide-react';
import type { Language, RegionFilterKey, YouthOrganization } from '../types/portal';
import { formatNumber, sanitizeSafeUrl } from '../utils/portalLogic';
import { SafeImage } from './SafeImage';

interface ParticipationSectionProps {
  lang: Language;
  organizations: YouthOrganization[];
  onOpenAbout: () => void;
  isAdmin?: boolean;
  onAdminAdd?: () => void;
  onAdminEdit?: (orgId: string) => void;
}

const REGION_TABS: { key: RegionFilterKey; label: { mn: string; en: string } }[] = [
  { key: 'all', label: { mn: 'Бүх бүс', en: 'All Regions' } },
  { key: 'ulaanbaatar', label: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' } },
  { key: 'central', label: { mn: 'Төвийн бүс', en: 'Central' } },
  { key: 'khangai', label: { mn: 'Хангайн бүс', en: 'Khangai' } },
  { key: 'western', label: { mn: 'Баруун бүс', en: 'Western' } },
  { key: 'eastern', label: { mn: 'Зүүн бүс', en: 'Eastern' } },
];

export const ParticipationSection: React.FC<ParticipationSectionProps> = ({
  lang,
  organizations,
  onOpenAbout,
  isAdmin = false,
  onAdminAdd,
  onAdminEdit,
}) => {
  const [regionFilter, setRegionFilter] = useState<RegionFilterKey>('all');

  const filtered =
    regionFilter === 'all'
      ? organizations
      : organizations.filter((org) => org.region === regionFilter);

  return (
    <section
      id="section-participation"
      aria-labelledby="heading-participation"
      className="w-full py-12 sm:py-16 nyv-canvas"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div className="max-w-xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-1.5">
              {lang === 'mn' ? 'ЗАЛУУЧУУДЫН СҮЛЖЭЭ' : 'CIVIC NETWORK'}
            </div>
            <h2
              id="heading-participation"
              className="font-serif text-[26px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-[#0B132B] mb-1.5"
            >
              {lang === 'mn'
                ? 'Залуучуудын байгууллага ба оролцоо'
                : 'Youth Organizations & Network'}
            </h2>
            <p className="text-sm text-[#475569]">
              {lang === 'mn'
                ? 'Монгол Улсад бодитоор үйл ажиллагаа явуулж буй залуучууд, оюутан, сайн дурын байгууллагуудын баталгаажсан мэдээлэл.'
                : 'Verified directory of active youth, student, and civic volunteer organizations in Mongolia.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {isAdmin && onAdminAdd && (
              <button
                type="button"
                onClick={onAdminAdd}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#0B132B] hover:bg-[#B72429] text-[#D4943A] hover:text-white text-xs font-bold rounded-xl transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Байгууллага нэмэх' : 'Add Org'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAbout}
              className="px-4 py-2.5 min-h-[44px] bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-xl transition-colors"
            >
              {lang === 'mn' ? 'NYV-ийн дүрэм' : 'NYV Governance'}
            </button>
          </div>
        </div>

        {/* 3-Photo Visual Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2DFD7]">
            <SafeImage
              src="/src/assets/images/youth_volunteers_rural_1796663247135.jpg"
              alt={lang === 'mn' ? 'Орон нутгийн залуучууд' : 'Rural youth library network'}
              fallbackTitle="Regional Network"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2DFD7]">
            <SafeImage
              src="/src/assets/images/hub_community_action_1796663245924.jpg"
              alt={lang === 'mn' ? 'Сайн дурын ажил' : 'Youth community volunteers'}
              fallbackTitle="Community Action"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2DFD7]">
            <SafeImage
              src="/src/assets/images/nyv_news_regions_1796134361713.jpg"
              alt={lang === 'mn' ? 'Бүсийн чуулган' : 'Regional youth assembly'}
              fallbackTitle="Youth Councils"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Minimal Region Filter */}
        <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-2 mb-7 border-b border-[#E2DFD7]">
          {REGION_TABS.map((tab) => {
            const active = regionFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRegionFilter(tab.key)}
                className={`pb-2 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  active
                    ? 'text-[#B72429] border-[#B72429]'
                    : 'text-[#475569] border-transparent hover:text-[#0B132B]'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#E2DFD7] border border-[#E2DFD7] rounded-2xl gap-px overflow-hidden shadow-[0_1px_3px_rgba(11,19,43,0.04)]">
          {filtered.map((org) => (
            <article
              key={org.id}
              className="bg-white p-6 sm:p-7 hover:bg-[#FAF9F6] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B] mb-3">
                  <span className="inline-flex items-center gap-1 font-bold tracking-[0.06em] uppercase text-[#B72429]">
                    <MapPin className="w-3 h-3" />
                    <span>{org.regionLabel[lang]}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono tabular-nums">
                      {lang === 'mn' ? 'Байгуулагдсан:' : 'Est.'} {org.establishedYear}
                    </span>
                    {isAdmin && onAdminEdit && (
                      <button
                        type="button"
                        onClick={() => onAdminEdit(org.id)}
                        aria-label="Edit org"
                        className="p-1 text-[#0B132B] hover:text-[#B72429]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-serif text-[18px] font-semibold text-[#0B132B] mb-1.5">
                  {org.name[lang]}
                </h3>

                <p className="text-xs text-[#475569] mb-4">{org.focus[lang]}</p>
                {org.address?.[lang] && (
                  <p className="text-[11px] text-[#64748B] mb-4 leading-relaxed">
                    {org.address[lang]}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0B132B] tabular-nums">
                  <Users className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>
                    {formatNumber(org.memberCount, lang)}{' '}
                    {lang === 'mn' ? 'гишүүн' : 'members'}
                  </span>
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {org.phone && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569]">
                      <Phone className="w-3 h-3 text-[#64748B]" />
                      <span>{org.phone}</span>
                    </span>
                  )}
                  {org.contactEmail && (
                    <a
                      href={`mailto:${org.contactEmail}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#B72429] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{org.contactEmail}</span>
                    </a>
                  )}
                  {sanitizeSafeUrl(org.websiteUrl) && (
                    <a
                      href={sanitizeSafeUrl(org.websiteUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#B72429]"
                    >
                      <span>{lang === 'mn' ? 'Албан ёсны сайт' : 'Website'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
