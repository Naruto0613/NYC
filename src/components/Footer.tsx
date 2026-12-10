import React from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { CategoryKey, Language } from '../types/portal';
import { NyvEmblem } from './NyvEmblem';

interface FooterProps {
  lang: Language;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenAbout: () => void;
  onOpenPolicyDoc: (doc: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onSelectCategory,
  onOpenAbout,
  onOpenPolicyDoc,
}) => {
  return (
    <footer className="w-full bg-[#0B132B] text-white border-t border-[#1E293B]">
      <div className="max-w-[1260px] mx-auto px-4 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* LEFT: NYV Logo & Institutional Description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <NyvEmblem variant="dark" className="w-10 h-10 shrink-0" />
              <div>
                <div className="text-base font-extrabold tracking-tight text-white">
                  NATIONAL YOUTH VOICE
                </div>
                <div className="text-xs text-[#98A2B3]">
                  {lang === 'mn'
                    ? 'Үндэсний Залуучуудын Дуу Хоолой'
                    : 'National Youth Participation Platform'}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#98A2B3] leading-relaxed max-w-md">
              {lang === 'mn'
                ? 'Монгол Улсын залуучуудын санал бодол, судалгаа, статистик мэдээллийг нэгтгэн шийдвэр гаргах түвшинд хүргэх үндэсний хэмжээний нээлттэй иргэний оролцооны платформ.'
                : 'A national public participation and research portal connecting young citizens across Mongolia with evidence-based policymaking.'}
            </p>
          </div>

          {/* CENTER: Institutional Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'mn' ? 'Үндсэн булангууд' : 'Portal Sections'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#98A2B3]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('youthhub')}
                  className="hover:text-white transition-colors"
                >
                  YouthHub Mongolia
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('decision')}
                  className="hover:text-white transition-colors"
                >
                  National Youth Decision Platform
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('policy')}
                  className="hover:text-white transition-colors"
                >
                  National Youth Policy Tracker
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('news')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'mn' ? 'Мэдээ, мэдээлэл' : 'News & Media'}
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
                  onClick={onOpenAbout}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'mn' ? 'НҮЗ-ийн тухай' : 'About NYV'}
                </button>
              </li>
            </ul>
          </div>

          {/* RIGHT: Contact Information & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'mn' ? 'Холбоо барих' : 'Contact Information'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#98A2B3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B72429] shrink-0 mt-0.5" />
                <span>
                  {lang === 'mn'
                    ? 'Улаанбаатар хот, Сүхбаатар дүүрэг, 8-р хороо, Иргэний танхимын байр'
                    : 'Civic Hall Building, 8th Khoroo, Sukhbaatar District, Ulaanbaatar'}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B72429] shrink-0" />
                <a href="mailto:contact@nyv.mn" className="hover:text-white transition-colors">
                  contact@nyv.mn
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B72429] shrink-0" />
                <span className="tabular-nums">+976 11-320-202</span>
              </li>
              <li className="flex items-center gap-2.5 pt-2">
                <Globe className="w-4 h-4 text-[#B72429] shrink-0" />
                <div className="flex items-center gap-3 text-xs font-bold text-white">
                  <a href="#section-news" className="hover:text-[#B72429] transition-colors">
                    Facebook
                  </a>
                  <span className="text-white/30">·</span>
                  <a href="#section-surveys" className="hover:text-[#B72429] transition-colors">
                    X / Twitter
                  </a>
                  <span className="text-white/30">·</span>
                  <a href="#section-reports" className="hover:text-[#B72429] transition-colors">
                    YouTube
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#98A2B3]">
          <div>
            Copyright © 2026 National Youth Voice.{' '}
            {lang === 'mn' ? 'Бүх эрх хуулиар хамгаалагдсан.' : 'All rights reserved.'}
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenPolicyDoc('privacy')}
              className="hover:text-white transition-colors"
            >
              {lang === 'mn' ? 'Нууцлалын бодлого' : 'Privacy Policy'}
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyDoc('terms')}
              className="hover:text-white transition-colors"
            >
              {lang === 'mn' ? 'Үйлчилгээний нөхцөл' : 'Terms of Use'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
