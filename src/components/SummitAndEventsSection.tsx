import { useState } from 'react';
import {
  CONFERENCE_AGENDA,
  EXHIBITION_IMAGE_URL,
  SUMMIT_AGENDA,
  SUMMIT_IMAGE_URL,
  UNIVERSITY_CHALLENGE_CRITERIA,
} from '../data/planData';
import { ResilientImage } from './ResilientImage';

export function SummitAndEventsSection() {
  const [agendaTab, setAgendaTab] = useState<'summit' | 'conference'>('summit');
  const activeAgenda = agendaTab === 'summit' ? SUMMIT_AGENDA : CONFERENCE_AGENDA;
  const totalMinutes = activeAgenda.reduce((acc, item) => acc + item.minutes, 0);

  return (
    <section id="summit" className="bg-[#0E1F2A] text-[#F1F5F4] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Flagship Summit Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-white/15">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#D4B875] mb-3">
                06. الفعالية المركزية والأنشطة الجامعية
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.25]">
                ملتقى الحلم الجامعي
              </h2>
              <p dir="ltr" className="mt-2 text-sm font-mono text-white/70 text-right">
                Üniversiteler Hayal Buluşması
              </p>
              <p className="mt-5 text-base leading-[1.85] text-white/80">
                أهم حدث إعلامي للمشروع في إسطنبول؛ يجمع ممثلي الجامعات العشر، والطلاب الأتراك والعرب والدوليين، وأعضاء هيئة التدريس، والمؤسسات التعليمية والإنسانية في مساحة حوار وشراكة واحدة.
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/80">
                {[
                  'التعريف الرسمي بمشروع الحلم',
                  'الإعلان عن فرق سفراء الحلم',
                  'عرض قصص الطلاب بموافقتهم',
                  'تقديم نماذج المبادرات الجامعية',
                  'فتح باب الشراكات الجديدة',
                  'تكريم الفرق التأسيسية',
                ].map((goal) => (
                  <li key={goal} className="flex items-baseline gap-2.5">
                    <span className="text-[#D4B875]" aria-hidden="true">–</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex items-baseline gap-3">
              <span className="font-mono text-2xl font-semibold text-white tabular-nums">
                {totalMinutes}
              </span>
              <span className="text-xs text-white/70">
                دقيقة · المدة الإجمالية المقترحة لبرنامج {agendaTab === 'summit' ? 'الملتقى المركزي' : 'مؤتمر الحلم'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[280px] overflow-hidden border border-white/15 bg-[#152B39]">
              <ResilientImage
                src={SUMMIT_IMAGE_URL}
                alt="ملتقى الحلم الجامعي — جمع طلابي وأكاديمي"
                fallbackTitle="ملتقى الحلم الجامعي"
                fallbackSubtitle="Üniversiteler Hayal Buluşması · إسطنبول"
                monogram="SUMMIT"
                tone="dark"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1F2A]/95 via-[#0E1F2A]/45 to-transparent p-6">
                <p className="text-xs text-[#D4B875]">عنوان مؤتمر الحلم</p>
                <p className="mt-1 font-display font-semibold text-base text-white">
                  «التعليم يصنع المستقبل: كيف نكون شركاء في استمرار أحلام طلاب غزة؟»
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Tabbed Agenda */}
        <div className="py-14 border-b border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h3 className="font-display font-bold text-xl text-white">
              البرنامج الزمني المقترح
            </h3>
            <div
              role="tablist"
              aria-label="اختيار البرنامج"
              className="inline-flex items-center gap-1 p-1 bg-[#152B39] border border-white/10 w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={agendaTab === 'summit'}
                onClick={() => setAgendaTab('summit')}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  agendaTab === 'summit'
                    ? 'bg-white text-[#0E1F2A]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                ملتقى الحلم الجامعي
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={agendaTab === 'conference'}
                onClick={() => setAgendaTab('conference')}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  agendaTab === 'conference'
                    ? 'bg-white text-[#0E1F2A]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                مؤتمر الحلم داخل الجامعة
              </button>
            </div>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/15">
            {activeAgenda.map((item, idx) => {
              const widthPct = Math.round((item.minutes / 30) * 100);
              return (
                <div
                  key={item.activity}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center"
                >
                  <div className="sm:col-span-6 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#D4B875] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base text-white/95 font-medium">
                      {item.activity}
                    </span>
                  </div>
                  <div className="sm:col-span-4 hidden sm:block">
                    <div className="h-1.5 bg-white/10 w-full overflow-hidden">
                      <div
                        className="h-full bg-[#D4B875]"
                        style={{ width: `${Math.min(100, widthPct)}%` }}
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2 text-right sm:text-left font-mono text-xs text-white/75 tabular-nums">
                    {item.duration}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Supporting Campus Events + University Challenge */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <article className="border border-white/15 bg-[#152B39] flex flex-col">
            <div className="aspect-[16/9] border-b border-white/15 overflow-hidden">
              <ResilientImage
                src={EXHIBITION_IMAGE_URL}
                alt="معرض الحلم داخل الحرم الجامعي"
                fallbackTitle="معرض الحلم"
                fallbackSubtitle="نشاط تعريفي وتطوعي داخل الحرم"
                tone="dark"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-mono text-[#D4B875]">الفعالية 01</p>
              <h3 className="mt-2 font-display font-bold text-lg text-white">
                معرض الحلم
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-white/75">
                يقام داخل الحرم الجامعي ويتضمن لوحات لأحلام الطلاب، وقصصاً تعليمية موثقة، وعرضاً تعريفياً بالمشروع، وركن التسجيل التطوعي والكفالات، ومساحة للرسائل التعليمية.
              </p>
            </div>
          </article>

          <article className="border border-white/15 bg-[#152B39] p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-[#D4B875]">الفعالية 03</p>
              <h3 className="mt-2 font-display font-bold text-lg text-white">
                يوم رفاق الحلم
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-white/75">
                يوم يجمع الطلاب العرب والأتراك والدوليين في نشاط تعليمي وثقافي، يتضمن رسائل متبادلة وعروضاً طلابية وأعمالاً إبداعية تحتفي بقيمة العلم والأمل.
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-white/10 text-xs text-white/65">
              يعزز روح الانتماء المشترك والتبادل الثقافي بين الطلاب
            </p>
          </article>

          <article className="border border-white/15 bg-[#152B39] p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-[#D4B875]">الفعالية 04</p>
              <h3 className="mt-2 font-display font-bold text-lg text-white">
                تحدي الجامعات
              </h3>
              <p className="mt-2 text-sm leading-[1.75] text-white/75">
                تنافس إيجابي لا يقوم على حجم المبالغ المجموعة، بل على جودة الأثر والاستمرارية والشفافية:
              </p>
              <ul className="mt-4 space-y-2 text-xs text-white/80">
                {UNIVERSITY_CHALLENGE_CRITERIA.map((criterion) => (
                  <li key={criterion} className="flex items-baseline gap-2">
                    <span className="text-[#D4B875]" aria-hidden="true">–</span>
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 pt-4 border-t border-white/10 text-xs text-white/65">
              يحمي العمل الإنساني من التحول إلى منافسة مالية
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
