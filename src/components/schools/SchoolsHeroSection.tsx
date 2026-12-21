import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SCHOOLS_HERO_IMAGE, SCHOOLS_PILOT_METRICS } from '../../data/schoolsData';
import { ResilientImage } from '../ResilientImage';
import type { ProjectTrack } from '../Navbar';

interface SchoolsHeroSectionProps {
  onSwitchTrack: (track: ProjectTrack) => void;
}

export function SchoolsHeroSection({ onSwitchTrack }: SchoolsHeroSectionProps) {
  const [messageLang, setMessageLang] = useState<'ar' | 'tr'>('ar');

  return (
    <section id="top" className="border-b border-[#DCE2DF] bg-[#F8F9F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-16 lg:pt-16 lg:pb-24">
        {/* Track Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DCE2DF]">
          <span className="text-xs text-[#61727D]">
            اختر مسار مبادرة «الحُلْم»:
          </span>
          <div
            role="tablist"
            aria-label="مسارات مشروع الحلم"
            className="inline-flex items-center gap-1 p-1 bg-[#EFF2F0]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={true}
              onClick={() => onSwitchTrack('schools')}
              className="px-4 py-1.5 text-xs font-semibold bg-white text-[#11222C] transition-colors whitespace-nowrap shrink-0"
            >
              مسار المدارس (8–12 سنة)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={false}
              onClick={() => onSwitchTrack('universities')}
              className="px-4 py-1.5 text-xs font-semibold text-[#61727D] hover:text-[#11222C] transition-colors whitespace-nowrap shrink-0"
            >
              مسار الجامعات
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Primary Editorial Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#61727D] mb-5">
                مبادرة المدارس (8–12 سنة)
                <span className="mx-2 text-[#DCE2DF]" aria-hidden="true">/</span>
                <span dir="ltr" className="font-mono text-[#3E505B]">Hayal Projesi</span>
                <span className="mx-2 text-[#DCE2DF]" aria-hidden="true">·</span>
                كفالة علمية – أخوة إنسانية – صناعة مستقبل
              </p>

              <h1
                className="font-display font-bold text-[#11222C] leading-[1.2] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)' }}
              >
                حلمك ليس وحدك... نحن معك
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#165B43] font-medium" dir="ltr">
                Bir Hayalin Var, Yalnız Değilsin! — Hayalin İçin Birlikteyiz
              </p>

              {/* Bilingual Child-Friendly Message Switcher */}
              <div className="mt-8 border border-[#DCE2DF] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFF2F0]">
                  <span className="text-xs font-semibold text-[#3E505B]">
                    الرسالة التسويقية الموجهة للأطفال وأسرهم
                  </span>
                  <div
                    role="tablist"
                    aria-label="لغة الرسالة"
                    className="inline-flex items-center gap-1 p-1 bg-[#EFF2F0]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={messageLang === 'ar'}
                      onClick={() => setMessageLang('ar')}
                      className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        messageLang === 'ar'
                          ? 'bg-white text-[#11222C]'
                          : 'text-[#61727D] hover:text-[#11222C]'
                      }`}
                    >
                      العربية
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={messageLang === 'tr'}
                      onClick={() => setMessageLang('tr')}
                      className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        messageLang === 'tr'
                          ? 'bg-white text-[#11222C]'
                          : 'text-[#61727D] hover:text-[#11222C]'
                      }`}
                    >
                      Türkçe
                    </button>
                  </div>
                </div>

                {messageLang === 'ar' ? (
                  <p className="mt-4 text-base sm:text-lg leading-[1.85] text-[#11222C]">
                    «أنت تحلم أن تصبح طبيباً أو مهندساً أو معلماً. هناك طفل في غزة لديه حلم يشبه حلمك. قد لا تستطيع أن تذهب إليه، لكن تستطيع أن تكون صديقاً له، وأن تساعده على مواصلة طريقه إلى العلم.»
                  </p>
                ) : (
                  <p
                    dir="ltr"
                    className="mt-4 text-base sm:text-lg leading-[1.8] text-[#11222C] text-left"
                  >
                    «Bir Öğrenciden Bir Öğrenciye... Geleceği Birlikte İnşa Edelim. Hayalin İçin Birlikteyiz — Gazze&apos;de senin gibi doktor, mühendis veya öğretmen olmayı hayal eden bir arkadaşın var. Eğitim yolculuğunda yanında olabilirsin.»
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#schools-companions"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors whitespace-nowrap shrink-0"
              >
                <span>استكشف برنامج رفاق الحلم</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a
                href="#schools-letter"
                className="text-sm font-semibold text-[#11222C] border-b border-[#11222C]/30 hover:border-[#165B43] hover:text-[#165B43] py-1 transition-colors whitespace-nowrap shrink-0"
              >
                رسالة مدير المدرسة وأولياء الأمور
              </a>
            </div>
          </div>

          {/* Framed Visual Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-full overflow-hidden border border-[#DCE2DF] bg-[#0E1F2A]">
              <ResilientImage
                src={SCHOOLS_HERO_IMAGE}
                alt="طلاب المدارس في مشروع الحلم — أخوة إنسانية وتعليم"
                fallbackTitle="مشروع الحُلْم — مسار المدارس"
                fallbackSubtitle="Bir Hayalin Var, Yalnız Değilsin!"
                monogram="8–12"
                tone="dark"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1F2A]/90 via-[#0E1F2A]/50 to-transparent p-6 text-white">
                <p className="text-xs text-white/75">المرحلة التجريبية الأولى</p>
                <p className="mt-1 font-display font-semibold text-base leading-snug">
                  5 مدارس عربية + 5 مدارس تركية · ربط الأطفال بأقرانهم في غزة
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 6-Metric Pilot KPI Strip */}
        <div className="mt-14 pt-10 border-t border-[#DCE2DF]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2 className="font-display text-sm font-semibold text-[#11222C]">
              أهداف المرحلة التجريبية في المدارس العشر
            </h2>
            <p className="text-xs text-[#61727D]">
              مؤشرات تخطيطية مقترحة وليست ضماناً للنتائج — انتظام التقارير شهرياً
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
            {SCHOOLS_PILOT_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span
                    dir="ltr"
                    className="font-mono font-semibold text-2xl sm:text-3xl text-[#11222C] tabular-nums tracking-tight"
                  >
                    {metric.value}
                  </span>
                  <span className="text-xs font-medium text-[#165B43]">
                    {metric.unit}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#61727D]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
