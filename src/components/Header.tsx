import React, { useState } from 'react';
import { LogIn, Menu, Shield, User, UserPlus, X } from 'lucide-react';
import type { CategoryKey, Language } from '../types/portal';
import { NyvEmblem } from './NyvEmblem';

export type NavPillarKey = 'youthhub' | 'decision' | 'policy';

interface NavPillar {
  id: NavPillarKey;
  label: string;
  category: CategoryKey;
}

interface HeaderProps {
  lang: Language;
  activeNavPillar: NavPillarKey | null;
  onSelectHome: () => void;
  onSelectNavPillar: (pillar: NavPillarKey) => void;
  onToggleLanguage: (lang: Language) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  userName: string | null;
  userAvatarSrc?: string | null;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
}

const THREE_PILLARS: NavPillar[] = [
  {
    id: 'youthhub',
    label: 'YouthHub',
    category: 'youthhub',
  },
  {
    id: 'decision',
    label: 'Decision Committee',
    category: 'decision',
  },
  {
    id: 'policy',
    label: 'Policy Tracker',
    category: 'policy',
  },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  activeNavPillar,
  onSelectHome,
  onSelectNavPillar,
  onToggleLanguage,
  onOpenAuth,
  userName,
  userAvatarSrc = null,
  isAdmin = false,
  onOpenAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E2DFD7] shadow-[0_1px_2px_rgba(11,19,43,0.04)]">
      <div className="max-w-[1260px] mx-auto px-3 sm:px-4 h-16 lg:h-[70px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Left: Mobile Menu Trigger + Brand Wordmark */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'mn' ? 'Цэс нээх' : 'Toggle menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 text-[#0B132B] hover:bg-[#EAE7DF] rounded-xl transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onSelectHome();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 group"
            aria-label="National Youth Voice"
          >
            <NyvEmblem className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <span className="text-[11px] sm:text-[13.5px] font-extrabold tracking-[0.02em] sm:tracking-[0.05em] text-[#0B132B] whitespace-nowrap truncate">
              NATIONAL YOUTH VOICE
            </span>
          </a>
        </div>

        {/* Center 3-Pillar Navigation */}
        <nav
          aria-label={lang === 'mn' ? 'Үндсэн цэс' : 'Primary navigation'}
          className="hidden lg:flex items-center justify-center gap-2 xl:gap-3"
        >
          {THREE_PILLARS.map((pillar) => {
            const active = activeNavPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectNavPillar(pillar.id)}
                aria-current={active ? 'page' : undefined}
                className={`px-4 py-2 text-[13px] font-bold tracking-tight whitespace-nowrap shrink-0 rounded-xl transition-colors duration-150 ${
                  active
                    ? 'bg-[#B72429] text-white shadow-sm'
                    : 'text-[#0B132B] hover:bg-[#EAE7DF] hover:text-[#B72429]'
                }`}
              >
                {pillar.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Switcher + Admin + Login / Register */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            className="inline-flex items-center text-[11px] font-bold tracking-wider shrink-0 bg-[#EAE7DF] rounded-xl p-0.5 border border-[#D8D3C8]"
            role="group"
            aria-label={lang === 'mn' ? 'Хэл сонгох' : 'Language selector'}
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('mn')}
              className={`px-2.5 py-1 rounded-lg transition-colors duration-150 whitespace-nowrap ${
                lang === 'mn'
                  ? 'bg-[#0B132B] text-white'
                  : 'text-[#475569] hover:text-[#0B132B]'
              }`}
            >
              MN
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-2.5 py-1 rounded-lg transition-colors duration-150 whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#0B132B] text-white'
                  : 'text-[#475569] hover:text-[#0B132B]'
              }`}
            >
              EN
            </button>
          </div>

          {isAdmin && onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              data-testid="header-admin-btn"
              className="inline-flex items-center justify-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl bg-[#0B132B] text-[#D4943A] border border-[#D4943A]/45 hover:bg-[#D4943A] hover:text-[#0B132B] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{lang === 'mn' ? 'Админ' : 'Admin'}</span>
            </button>
          )}

          {userName ? (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              aria-label={lang === 'mn' ? 'Хэрэглэгчийн булан' : 'Member account'}
              className="inline-flex items-center justify-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold transition-colors shrink-0 whitespace-nowrap"
            >
              {userAvatarSrc ? (
                <img
                  src={userAvatarSrc}
                  alt={userName}
                  className="w-5 h-5 rounded-md object-cover border border-white/25 shrink-0"
                />
              ) : (
                <User className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="max-w-[100px] truncate">{userName}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                aria-label={lang === 'mn' ? 'Нэвтрэх' : 'Sign in'}
                className="inline-flex items-center justify-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl bg-white border border-[#E2DFD7] hover:border-[#0B132B] text-[#0B132B] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 text-[#B72429] shrink-0" />
                <span className="hidden sm:inline">{lang === 'mn' ? 'Нэвтрэх' : 'Sign In'}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                aria-label={lang === 'mn' ? 'Бүртгүүлэх' : 'Register'}
                className="inline-flex items-center justify-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-xl bg-[#B72429] hover:bg-[#0B132B] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'mn' ? 'Бүртгүүлэх' : 'Register'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2DFD7] bg-[#FAF9F6] px-4 py-3">
          <div className="flex flex-col gap-1.5">
            {THREE_PILLARS.map((pillar) => {
              const active = activeNavPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    onSelectNavPillar(pillar.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-4 py-2.5 text-sm font-bold rounded-xl transition-colors ${
                    active
                      ? 'bg-[#B72429] text-white'
                      : 'text-[#0B132B] hover:bg-[#EAE7DF]'
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
            {isAdmin && onOpenAdmin && (
              <button
                type="button"
                onClick={() => {
                  onOpenAdmin();
                  setMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2.5 text-sm font-bold rounded-xl bg-[#0B132B] text-[#D4943A] flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                <span>{lang === 'mn' ? 'Админ удирдлага' : 'Admin Console'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
