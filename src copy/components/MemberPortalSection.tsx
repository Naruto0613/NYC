import React from 'react';
import {
  BookmarkCheck,
  CheckCircle2,
  LogIn,
  Shield,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import type { Language } from '../types/portal';
import type { MemberProfile } from '../services/userService';

interface MemberPortalSectionProps {
  lang: Language;
  memberProfile: MemberProfile | null;
  isAuthenticated: boolean;
  userAvatarSrc?: string | null;
  isAdmin?: boolean;
  youthHubUnlocked?: boolean;
  savedUniCount: number;
  joinedHubCount: number;
  policyActionCount: number;
  onOpenAuth: (mode: 'login' | 'register', category?: 'member' | 'admin') => void;
  onOpenYouthHub?: () => void;
  onOpenAdmin?: () => void;
}

export const MemberPortalSection: React.FC<MemberPortalSectionProps> = ({
  lang,
  memberProfile,
  isAuthenticated,
  userAvatarSrc = null,
  isAdmin = false,
  youthHubUnlocked = false,
  savedUniCount,
  joinedHubCount,
  policyActionCount,
  onOpenAuth,
  onOpenYouthHub,
  onOpenAdmin,
}) => {
  return (
    <section
      id="section-member-portal"
      aria-labelledby="heading-member-portal"
      className="w-full py-12 sm:py-16 nyv-navy-hero text-white border-y border-[#1E293B]"
    >
      <div className="max-w-[1260px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#D4943A]">
              <ShieldCheck className="w-4 h-4 text-[#B72429]" />
              <span>
                {lang === 'mn'
                  ? 'ГИШҮҮНЧЛЭЛ · БҮРТГЭЛ БА НЭВТРЭХ'
                  : 'MEMBER REGISTRATION & PORTAL ACCESS'}
              </span>
            </div>

            <h2
              id="heading-member-portal"
              className="font-serif text-[26px] sm:text-[34px] font-semibold leading-[1.15] text-white text-balance"
            >
              {isAuthenticated && memberProfile
                ? lang === 'mn'
                  ? `Тавтай морил, ${memberProfile.fullName}`
                  : `Welcome back, ${memberProfile.fullName}`
                : lang === 'mn'
                ? 'NYV гишүүнээр бүртгүүлж өөрийн сургууль, саналаа хадгалаарай'
                : 'Register your NYV profile with photo & password'}
            </h2>

            <p className="text-sm text-white/75 leading-relaxed max-w-xl">
              {isAuthenticated
                ? lang === 'mn'
                  ? 'Таны профайл зураг, хадгалсан их сургууль болон хуулийн саналууд хадгалагдаж байна.'
                  : 'Your profile photo, bookmarked universities, and policy votes are synced.'
                : lang === 'mn'
                ? 'Зураг, нууц үг эсвэл Google-ээр бүртгүүлж 100 сургууль хадгалах, -18 бодлогод санал өгөх боломжтой.'
                : 'Sign up with photo & password or Google to save universities and vote on Mongolian laws.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            {isAuthenticated ? (
              <div className="bg-[#131C38] border border-white/15 rounded-2xl p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#0B132B] border border-white/20 overflow-hidden flex items-center justify-center shrink-0 text-sm font-bold text-[#D4943A]">
                      {userAvatarSrc ? (
                        <img
                          src={userAvatarSrc}
                          alt={memberProfile?.fullName || 'Member'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <UserCheck className="w-4 h-4 text-[#10B981]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">
                        {memberProfile
                          ? `${memberProfile.region}`
                          : lang === 'mn'
                          ? 'Баталгаажсан гишүүн'
                          : 'Verified User'}
                      </div>
                      {memberProfile?.phone && (
                        <div className="text-[11px] font-mono text-white/60 truncate">
                          {memberProfile.phone}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#D4943A]">ACTIVE</span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-white/5 rounded-xl">
                    <div className="font-mono text-xl font-extrabold text-white tabular-nums">
                      {savedUniCount}
                    </div>
                    <div className="text-[11px] text-white/70 mt-0.5">
                      {lang === 'mn' ? 'Сургууль' : 'Saved Unis'}
                    </div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl">
                    <div className="font-mono text-xl font-extrabold text-white tabular-nums">
                      {joinedHubCount}
                    </div>
                    <div className="text-[11px] text-white/70 mt-0.5">YouthHub</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl">
                    <div className="font-mono text-xl font-extrabold text-white tabular-nums">
                      {policyActionCount}
                    </div>
                    <div className="text-[11px] text-white/70 mt-0.5">
                      {lang === 'mn' ? 'Санал' : 'Votes'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-[11px]">
                  <span className="text-white/75">
                    {youthHubUnlocked
                      ? lang === 'mn'
                        ? 'Youth Hub: Төлбөрийн купон идэвхтэй'
                        : 'Youth Hub: Active'
                      : lang === 'mn'
                      ? 'Youth Hub: Төлбөрийн купон идэвхжээгүй'
                      : 'Youth Hub: Coupon required'}
                  </span>
                  {onOpenYouthHub && (
                    <button
                      type="button"
                      onClick={onOpenYouthHub}
                      className="font-bold text-[#D4943A] hover:underline shrink-0"
                    >
                      {youthHubUnlocked
                        ? lang === 'mn'
                          ? 'Нээх →'
                          : 'Open →'
                        : lang === 'mn'
                        ? 'Код оруулах →'
                        : 'Unlock →'}
                    </button>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#B72429] hover:bg-white hover:text-[#0B132B] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                  >
                    <BookmarkCheck className="w-4 h-4" />
                    <span>
                      {memberProfile
                        ? lang === 'mn'
                          ? 'Профайл & Зураг'
                          : 'My Dashboard'
                        : lang === 'mn'
                        ? 'Бүртгэл бөглөх'
                        : 'Complete Profile'}
                    </span>
                  </button>

                  {isAdmin && onOpenAdmin && (
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#D4943A] hover:bg-white text-[#0B132B] text-xs sm:text-sm font-bold rounded-xl transition-colors"
                    >
                      <Shield className="w-4 h-4" />
                      <span>{lang === 'mn' ? 'Админ самбар' : 'Admin Console'}</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-[#131C38] border border-white/15 rounded-2xl p-6 space-y-4">
                <div className="space-y-2 text-xs text-white/85">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>
                      {lang === 'mn'
                        ? 'Зураг, нууц үг болон Google хаягаар бүртгүүлэх'
                        : 'Register with photo, password, or Google'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>
                      {lang === 'mn'
                        ? '100 их сургууль хадгалах ба -18 хуульд санал өгөх'
                        : 'Save universities & vote with verified age profile'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register', 'member')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#B72429] hover:bg-[#931B1F] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                  >
                    <UserPlus className="w-4 h-4 shrink-0" />
                    <span>{lang === 'mn' ? 'Гишүүн бүртгүүлэх' : 'Register'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login', 'member')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#D4943A] hover:bg-white text-[#0B132B] text-xs sm:text-sm font-bold rounded-xl transition-colors"
                  >
                    <LogIn className="w-4 h-4 shrink-0" />
                    <span>{lang === 'mn' ? 'Гишүүн нэвтрэх' : 'Sign In'}</span>
                  </button>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-white/65">
                    {lang === 'mn' ? 'Удирдлага / Редакцийн эрх:' : 'Staff / Editorial Portal:'}
                  </span>
                  {isAdmin && onOpenAdmin ? (
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="inline-flex items-center gap-1.5 font-bold text-[#D4943A] hover:underline"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>{lang === 'mn' ? 'Админ самбар нээх' : 'Open Admin Studio'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenAuth('login', 'admin')}
                      className="inline-flex items-center gap-1.5 font-bold text-[#D4943A] hover:underline"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>{lang === 'mn' ? 'Админ нэвтрэх →' : 'Admin Login →'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
