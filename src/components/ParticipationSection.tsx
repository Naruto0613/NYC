import React, { useState } from 'react';
import { Mail, MapPin, Users } from 'lucide-react';
import type { Language, RegionFilterKey, YouthOrganization } from '../types/portal';
import { formatNumber } from '../utils/portalLogic';

interface ParticipationSectionProps {
  lang: Language;
  organizations: YouthOrganization[];
  onOpenAbout: () => void;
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
      className="w-full py-16 sm:py-20 bg-[#F6EDDC]/35 border-t border-[#E6EAF0]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
              {lang === 'mn' ? 'ЗАЛУУЧУУДЫН ОРОЛЦОО БА ТҮНШЛЭЛ' : 'CIVIC NETWORK & ORGANIZATIONS'}
            </div>
            <h2
              id="heading-participation"
              className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-tight text-black mb-2.5"
            >
              {lang === 'mn'
                ? 'Залуучуудын байгууллага ба оролцооны сүлжээ'
                : 'Youth Organizations & Participation Network'}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#667085] leading-relaxed">
              {lang === 'mn'
                ? '21 аймаг, 9 дүүрэгт үйл ажиллагаа явуулж буй залуучуудын зөвлөл, судалгааны холбоодын бүртгэл.'
                : 'Registered regional youth councils and civic partner networks across Mongolia.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="px-4 py-2.5 bg-white hover:bg-black text-black hover:text-white border border-[#E6EAF0] hover:border-black text-xs font-bold rounded-xs transition-colors"
          >
            {lang === 'mn' ? 'НҮЗ-ийн бүтэц, дүрэм' : 'NYV Mandate & Governance'}
          </button>
        </div>

        {/* Minimal Region Filter */}
        <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-2 mb-8 border-b border-[#E6EAF0]">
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
                    : 'text-[#667085] border-transparent hover:text-black'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#E6EAF0] border border-[#E6EAF0] rounded-xs gap-px overflow-hidden shadow-[0_8px_24px_-16px_rgba(0,0,0,0.08)]">
          {filtered.map((org) => (
            <article
              key={org.id}
              className="bg-white p-6 sm:p-7 hover:bg-[#F6EDDC]/25 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#667085] mb-3">
                  <span className="inline-flex items-center gap-1 font-bold tracking-[0.06em] uppercase text-[#B72429]">
                    <MapPin className="w-3 h-3" />
                    <span>{org.regionLabel[lang]}</span>
                  </span>
                  <span className="font-mono tabular-nums">
                    {lang === 'mn' ? 'Байгуулагдсан:' : 'Est.'} {org.establishedYear}
                  </span>
                </div>

                <h3 className="font-serif text-[18px] font-semibold text-black mb-1.5">
                  {org.name[lang]}
                </h3>

                <p className="text-xs text-[#667085] mb-6">{org.focus[lang]}</p>
              </div>

              <div className="pt-4 border-t border-[#E6EAF0] flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-black tabular-nums">
                  <Users className="w-3.5 h-3.5 text-[#667085]" />
                  <span>
                    {formatNumber(org.memberCount, lang)}{' '}
                    {lang === 'mn' ? 'гишүүн' : 'members'}
                  </span>
                </span>
                <a
                  href={`mailto:${org.contactEmail}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#B72429] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{org.contactEmail}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
