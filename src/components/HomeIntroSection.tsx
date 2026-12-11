import React from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  GraduationCap,
  Scale,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import type { CategoryKey, Language } from '../types/portal';

interface HomeIntroSectionProps {
  lang: Language;
  userName: string | null;
  onNavigateCategory: (category: CategoryKey) => void;
  onOpenVoiceModal: () => void;
  onOpenMethodology: () => void;
  onOpenPrivacy: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const HomeIntroSection: React.FC<HomeIntroSectionProps> = ({
  lang,
  userName,
  onNavigateCategory,
  onOpenVoiceModal,
  onOpenMethodology,
  onOpenPrivacy,
  onOpenAuth,
}) => {
  const pillars = [
    {
      index: '01',
      name: 'YOUTH HUB',
      icon: GraduationCap,
      summary: {
        mn: 'АНУ, Хятад, Монгол, Солонгос, Германы 100 их сургуулийн хөтөч, тэтгэлэг ба хөтөлбөрүүд.',
        en: '100 curated university profiles, tuition estimates, scholarships, and action programs.',
      },
      action: () => onNavigateCategory('youthhub'),
    },
    {
      index: '02',
      name: 'DECISION COMMITTEE',
      icon: BarChart3,
      summary: {
        mn: 'Санал асуулга, 0-ээс эхэлсэн 5 график бүхий Залуусын Дата болон албан ёсны судалгааны тайлангууд.',
        en: 'Interactive youth surveys, zero-baseline analytics charts, and official published reports.',
      },
      action: () => onNavigateCategory('decision'),
    },
    {
      index: '03',
      name: 'POLICY TRACKER',
      icon: Scale,
      summary: {
        mn: 'Хуулийн 5 шатлалт явц, давуу ба эрсдэлийн харьцуулалт болон -18 насныхны хяналт.',
        en: '5-stage Mongolian legislation tracking with clear pros, risks, and under-18 notes.',
      },
      action: () => onNavigateCategory('policy'),
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      label: 'SPEAK',
      title: { mn: 'Санал асуулга ба Шууд индекс', en: 'Surveys & Live Pulse' },
      desc: {
        mn: 'Залуусын байр суурийг 0-ээс эхлэн бүтэцтэй өгөгдөл болгоно.',
        en: 'Capture structured youth priorities starting from zero.',
      },
      onClick: () => onNavigateCategory('surveys'),
    },
    {
      step: '02',
      label: 'COLLABORATE',
      title: { mn: 'Залуучуудын сүлжээ', en: 'Youth Network' },
      desc: {
        mn: 'Орон нутаг болон үндэсний залуусын байгууллагуудтай холбогдоно.',
        en: 'Connect across regional youth councils and civic groups.',
      },
      onClick: () => onNavigateCategory('participation'),
    },
    {
      step: '03',
      label: 'CREATE',
      title: { mn: 'YouthHub ба Боловсрол', en: 'YouthHub & 100 Unis' },
      desc: {
        mn: 'Тэтгэлэг, сайн дурын хөтөлбөр, 100 их сургуулийн мэдээлэлд хандана.',
        en: 'Use vetted university admission guides and civic grants.',
      },
      onClick: () => onNavigateCategory('youthhub'),
    },
    {
      step: '04',
      label: 'IMPACT',
      title: { mn: 'Хуулийн хяналт ба Дата', en: 'Policy & Open Data' },
      desc: {
        mn: 'Бодлогын шийдвэр ба бүс нутгийн статистикийг нээлттэй хянана.',
        en: 'Track draft laws and examine anonymized aggregate trends.',
      },
      onClick: () => onNavigateCategory('policy'),
    },
  ];

  return (
    <section
      id="section-home-intro"
      aria-labelledby="heading-home-intro"
      className="relative w-full nyv-canvas text-[#0B132B] overflow-hidden"
    >
      {/* Subtle architectural corner horizon accent — keeps the canvas structured, never plain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1160px] h-px bg-gradient-to-r from-transparent via-[#B72429]/25 to-transparent"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 py-12 sm:py-16 space-y-12 sm:space-y-14">
        {/* 01. Minimal Editorial Introduction + 3 Core Pillar Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#B72429] mb-2">
                {lang === 'mn' ? '01. Төслийн танилцуулга' : '01. Project Overview'}
              </div>
              <h2
                id="heading-home-intro"
                className="font-serif text-[26px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-[#0B132B] text-balance"
              >
                {lang === 'mn'
                  ? 'National Youth Voice (NYV)'
                  : 'National Youth Voice (NYV)'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E2DFD7]">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#0B132B] mb-1.5">
                  {lang === 'mn' ? 'Асуудал' : 'The Challenge'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  {lang === 'mn'
                    ? 'Залуучуудын санал бодол тархай бутархай байдлаар үлдэж, их сургуулийн бодит зардал ба хуулийн өөрчлөлтийн мэдээлэл нэг дор ойлгомжтой байх нь хомс байдаг.'
                    : 'Youth perspectives remain fragmented without transparent methodology, while draft laws and university admissions data stay hard to navigate.'}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#B72429] mb-1.5">
                  {lang === 'mn' ? 'Шийдэл' : 'Our Solution'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  {lang === 'mn'
                    ? 'NYV нь санал асуулгыг 0-ээс эхлэн бодит дата болгож, 100 их сургуулийн төлөвлөгч ба 5 шатлалт хуулийн хяналтыг нэг минимал цонхоор хүргэнэ.'
                    : 'NYV transforms youth surveys into verifiable open charts alongside 100 vetted university profiles and plain-language legislation tracking.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenVoiceModal}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors"
              >
                <span>{lang === 'mn' ? 'Шууд санал өгөх' : 'Share Your Voice'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateCategory('statistics')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 bg-white/80 hover:bg-white border border-[#D8D3C8] hover:border-[#0B132B] text-[#0B132B] text-xs sm:text-sm font-bold rounded-lg transition-colors"
              >
                <BarChart3 className="w-4 h-4 text-[#B72429] shrink-0" />
                <span>{lang === 'mn' ? 'Залуусын дата (5 график)' : 'Youth Data'}</span>
              </button>
            </div>
          </div>

          {/* Right 6 Cols: Crisp Hairline Navigation Directory for the 3 Pillars */}
          <div className="lg:col-span-6 border border-[#E2DFD7] bg-white/85 backdrop-blur-xs rounded-xl divide-y divide-[#E2DFD7]">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.name}
                  type="button"
                  onClick={pillar.action}
                  className="w-full text-left px-5 py-4 sm:py-5 hover:bg-[#F3F1EC]/70 transition-colors flex items-start justify-between gap-4 group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-mono text-[11px] font-bold text-[#B72429]">
                        {pillar.index}
                      </span>
                      <span className="text-sm font-extrabold tracking-[0.04em] text-[#0B132B] group-hover:text-[#B72429] transition-colors">
                        {pillar.name}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {pillar.summary[lang]}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 pt-0.5 text-[#64748B] group-hover:text-[#0B132B]">
                    <Icon className="w-4 h-4" />
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 02. Minimal 4-Stage Method Strip */}
        <div className="border-y border-[#E2DFD7] bg-white/60 backdrop-blur-xs rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2DFD7]">
            {workflowSteps.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="text-left p-5 hover:bg-white transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold mb-2">
                    <span className="text-[#B72429]">
                      {item.step} · {item.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0B132B] transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <h3 className="font-serif text-[16px] font-semibold text-[#0B132B] mb-1">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 03. Research Credibility, Under-18 Privacy & Member Portal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#047857]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'mn'
                  ? 'Судалгааны ёс зүй & -18 насныхны хамгаалалт'
                  : 'Research Ethics & Under-18 Safeguards'}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed max-w-2xl">
              {lang === 'mn'
                ? 'Бүх тоолуур бодит 0-ээс эхэлж "NYV оролцогчдын дунд..." зарчмаар тайлагнана. 5-аас цөөн хариулттай бүс нутгийн задаргааг нууцлах ба 18-аас доош насны гишүүний утасны дугаар хадгалахгүй, олон нийтийн сэтгэгдэлд жинхэнэ нэр харагдуулахгүй.'
                : 'All counters begin at 0 under an explicit "Among NYV respondents..." methodology. Subgroups under 5 responses are withheld, and under-18 accounts never store phone numbers or display real names in public comment threads.'}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold">
              <button
                type="button"
                onClick={onOpenMethodology}
                className="inline-flex items-center gap-1.5 text-[#0B132B] hover:text-[#B72429] transition-colors min-h-[36px]"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Арга зүй унших' : 'Methodology'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="inline-flex items-center gap-1.5 text-[#0B132B] hover:text-[#B72429] transition-colors min-h-[36px]"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{lang === 'mn' ? 'Нууцлалын бодлого' : 'Privacy Policy'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full lg:w-auto flex flex-wrap sm:flex-nowrap items-center gap-2.5 bg-white/90 border border-[#E2DFD7] rounded-xl p-3">
              {userName ? (
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'mn' ? `Миний булан · ${userName}` : `Member: ${userName}`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
                  >
                    <UserPlus className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'mn' ? 'Бүртгүүлэх' : 'Register'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 bg-[#F3F1EC] hover:bg-[#EAE7DF] text-[#0B132B] text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
                  >
                    {lang === 'mn' ? 'Нэвтрэх' : 'Sign In'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
