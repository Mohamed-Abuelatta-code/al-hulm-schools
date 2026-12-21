import { useState } from 'react';
import {
  BUDGET_ITEMS,
  ROADMAP_PHASES,
  UNIVERSITY_TOOLKIT,
} from '../data/planData';

export function RoadmapBudgetSection() {
  const [activePhaseId, setActivePhaseId] = useState<string>(ROADMAP_PHASES[0].id);
  const activePhase =
    ROADMAP_PHASES.find((p) => p.id === activePhaseId) ?? ROADMAP_PHASES[0];

  const totalBudget = BUDGET_ITEMS.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section
      id="roadmap"
      className="bg-[#F8F9F7] border-b border-[#DCE2DF] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* 90-Day Interactive Roadmap */}
        <div className="pb-20 border-b border-[#DCE2DF]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              07. الخطة الزمنية التنفيذية
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
              أول 90 يوماً في جامعات إسطنبول
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3E505B]">
              ثلاث مراحل متسلسلة من تأسيس العلاقات المؤسسية حتى إطلاق الكفالات وتقييم أداء الجامعات العشر.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="مراحل الخطة الزمنية"
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
          >
            {ROADMAP_PHASES.map((phase, idx) => {
              const isActive = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`text-right p-6 border transition-colors ${
                    isActive
                      ? 'bg-[#11222C] text-white border-[#11222C]'
                      : 'bg-white text-[#11222C] border-[#DCE2DF] hover:border-[#165B43]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono ${
                      isActive ? 'text-[#D4B875]' : 'text-[#165B43]'
                    }`}
                  >
                    المرحلة 0{idx + 1} · {phase.range}
                  </p>
                  <h3 className="mt-2 font-display font-bold text-lg">
                    {phase.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isActive ? 'text-white/75' : 'text-[#61727D]'
                    }`}
                  >
                    {phase.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#DCE2DF] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EFF2F0]">
              <h3 className="font-display font-bold text-lg text-[#11222C]">
                مخرجات {activePhase.title} ({activePhase.range})
              </h3>
              <span className="text-xs text-[#61727D]">
                {activePhase.tasks.length} خطوات تنفيذية
              </span>
            </div>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {activePhase.tasks.map((task, idx) => (
                <li key={task} className="flex items-baseline gap-3 text-sm text-[#3E505B]">
                  <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Budget Breakdown & Financial Target */}
        <div className="py-20 border-b border-[#DCE2DF] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              08. الميزانية المقترحة للمسار الجامعي
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C] leading-[1.3]">
              ميزانية تشغيل وتسويق مستقلة وقابلة للتخفيض
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#3E505B]">
              تقديرات أولية مستقلة عن مسار المدارس، ويمكن خفضها عملياً عبر استضافة الجامعات للفعاليات وتوفير المتطوعين واستخدام القاعات والمرافق دون مقابل.
            </p>

            <div className="mt-8 border-t border-[#DCE2DF]">
              {BUDGET_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 border-b border-[#DCE2DF] grid grid-cols-12 gap-4 items-center"
                >
                  <span className="col-span-6 sm:col-span-5 text-sm text-[#11222C]">
                    {item.label}
                  </span>
                  <div className="col-span-4 sm:col-span-5">
                    <div className="h-2 bg-[#EFF2F0] w-full overflow-hidden">
                      <div
                        className="h-full bg-[#165B43]"
                        style={{ width: `${Math.min(100, item.sharePercent * 3.2)}%` }}
                      />
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="col-span-2 text-left font-mono text-sm font-medium text-[#11222C] tabular-nums"
                  >
                    ${item.amount.toLocaleString('en-US')}
                  </span>
                </div>
              ))}
              <div className="py-4 flex items-center justify-between border-b border-[#11222C]">
                <span className="font-display font-bold text-base text-[#11222C]">
                  إجمالي التشغيل والتسويق
                </span>
                <span
                  dir="ltr"
                  className="font-mono font-bold text-lg text-[#165B43] tabular-nums"
                >
                  ${totalBudget.toLocaleString('en-US')}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCE2DF] p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                الهدف المالي للمرحلة التجريبية (3 أشهر)
              </p>
              <div className="flex items-baseline gap-3 pb-5 border-b border-[#EFF2F0]">
                <span
                  dir="ltr"
                  className="font-mono font-bold text-3xl sm:text-4xl text-[#11222C] tabular-nums"
                >
                  $33,800
                </span>
                <span className="text-xs text-[#61727D]">إجمالي الاحتياج التجريبي</span>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#3E505B]">50 كفالة علمية شهرياً</dt>
                  <dd dir="ltr" className="font-mono font-medium text-[#11222C] tabular-nums">
                    $10,000
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#3E505B]">الكفالات خلال 3 أشهر</dt>
                  <dd dir="ltr" className="font-mono font-medium text-[#11222C] tabular-nums">
                    $30,000
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#3E505B]">التشغيل والتسويق والفعاليات</dt>
                  <dd dir="ltr" className="font-mono font-medium text-[#11222C] tabular-nums">
                    $3,800
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-[#EFF2F0] border border-[#DCE2DF] p-6">
              <p className="text-xs font-semibold text-[#11222C] mb-2">
                المؤشر الأهم لقياس الاستدامة
              </p>
              <p className="text-sm leading-[1.8] text-[#3E505B]">
                نسبة استمرار الكفالات بعد الأشهر الثلاثة الأولى؛ لأن نجاح المشروع لا يُقاس بما جُمع يوم الإطلاق، بل بما نستطيع مواصلة تقديمه بانتظام مع إصدار تقرير أثر شهري.
              </p>
            </div>
          </div>
        </div>

        {/* 5-Item University Toolkit */}
        <div className="pt-16">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              09. مخرجات التنفيذ المباشر
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
              الحقيبة الجامعية لمشروع الحلم
            </h2>
            <p className="mt-2 text-sm text-[#3E505B]">
              حزمة مستقلة موجّهة لإدارات الجامعات وفرق السفراء لتسريع التأسيس والتوسع من إسطنبول إلى أنقرة وبورصة وقونية وغيرها.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {UNIVERSITY_TOOLKIT.map((tool) => (
              <div
                key={tool.number}
                className="bg-white border border-[#DCE2DF] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums">
                    {tool.number}
                  </span>
                  <h3 className="mt-3 font-display font-bold text-base text-[#11222C] leading-snug">
                    {tool.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-[1.8] text-[#61727D]">
                  {tool.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
