import React from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { CategoryKey, Language } from '../types/portal';
import { NyvEmblem } from './NyvEmblem';

interface FooterProps {
  lang: Language;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenAbout: () => void;
  onOpenPolicyDoc: (doc: 'methodology' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onSelectCategory,
  onOpenAbout,
  onOpenPolicyDoc,
}) => {
  return (
    <footer className="w-full bg-[#0B132B] text-white border-t border-[#1E293B]">
      <div className="max-w-[1220px] mx-auto px-4 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          {/* LEFT: NYV Logo & Institutional Description */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <NyvEmblem variant="dark" className="w-9 h-9 shrink-0" />
              <div>
                <div className="text-base font-extrabold tracking-tight text-white">
                  NYV · NATIONAL YOUTH VOICE
                </div>
                <div className="text-xs text-[#98A2B3]">
                  {lang === 'mn'
                    ? 'Үндэсний Залуучуудын Дуу Хоолой'
                    : 'National Youth Voice Mongolia'}
                </div>
              </div>
            </div>
            <div className="text-[11px] font-mono font-bold tracking-[0.14em] text-[#D4943A]">
              SPEAK. COLLABORATE. CREATE. IMPACT.
            </div>
            <p className="text-sm text-[#98A2B3] leading-relaxed max-w-md">
              {lang === 'mn'
                ? 'Монгол Улсын өнцөг булан бүрээс залуучуудын санал бодол, судалгаа, статистик өгөгдлийг цуглуулж, ил тод байдлаар бодлогын хэлэлцүүлэгт хүргэх тавцан.'
                : 'Collecting and amplifying youth perspectives from across Mongolia through structured consultation, open data, and policy literacy.'}
            </p>
          </div>

          {/* CENTER: Restored 3-Pillar Links (no News) */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'mn' ? 'Үндсэн булангууд' : 'Explore NYV'}
            </h3>
            <ul className="space-y-2 text-sm text-[#98A2B3]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('youthhub')}
                  className="hover:text-white transition-colors"
                >
                  YOUTH HUB
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('decision')}
                  className="hover:text-white transition-colors"
                >
                  DECISION COMMITTEE
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('policy')}
                  className="hover:text-white transition-colors"
                >
                  POLICY TRACKER
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('surveys')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'mn' ? 'Санал асуулга' : 'Surveys'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('statistics')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'mn' ? 'Залуусын дата (5 график)' : 'Youth Data'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'mn' ? 'NYV-ийн тухай' : 'About NYV'}
                </button>
              </li>
            </ul>
          </div>

          {/* RIGHT: Verified Public Channels */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'mn' ? 'Платформ ба Эх сурвалж' : 'Platform & Sources'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#98A2B3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4943A] shrink-0 mt-0.5" />
                <span>
                  {lang === 'mn'
                    ? 'Улаанбаатар хот, Монгол Улс'
                    : 'Ulaanbaatar, Mongolia'}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4943A] shrink-0" />
                <span>
                  {lang === 'mn'
                    ? 'Нээлттэй санал асуулга ба хуулийн лавлагаа'
                    : 'Open public consultation & policy reference'}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4943A] shrink-0" />
                <a
                  href="https://d.parliament.mn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  d.parliament.mn · legalinfo.mn · 1212.mn
                </a>
              </li>
              <li className="flex items-center gap-2.5 pt-1.5">
                <Globe className="w-4 h-4 text-[#D4943A] shrink-0" />
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-white">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('surveys')}
                    className="hover:text-[#D4943A] transition-colors"
                  >
                    {lang === 'mn' ? 'Судалгаа' : 'Surveys'}
                  </button>
                  <span className="text-white/30">·</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('participation')}
                    className="hover:text-[#D4943A] transition-colors"
                  >
                    {lang === 'mn' ? 'Сүлжээ' : 'Network'}
                  </button>
                  <span className="text-white/30">·</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('reports')}
                    className="hover:text-[#D4943A] transition-colors"
                  >
                    {lang === 'mn' ? 'Тайлан' : 'Reports'}
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#98A2B3]">
          <div>
            Copyright © 2026 NYV · National Youth Voice.{' '}
            {lang === 'mn' ? 'Бүх эрх хуулиар хамгаалагдсан.' : 'All rights reserved.'}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenPolicyDoc('methodology')}
              className="hover:text-white transition-colors"
            >
              {lang === 'mn' ? 'Арга зүй (Methodology)' : 'Methodology'}
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyDoc('privacy')}
              className="hover:text-white transition-colors"
            >
              {lang === 'mn' ? 'Нууцлалын бодлого' : 'Privacy'}
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyDoc('terms')}
              className="hover:text-white transition-colors"
            >
              {lang === 'mn' ? 'Үйлчилгээний нөхцөл' : 'Terms'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
