import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  DELIVERABLE_FILES,
  EXPANSION_CITIES,
  EXPANSION_STAGES,
  FOUNDING_CHECKLIST_ITEMS,
  SCHOOLS_BUDGET_ITEMS,
  SCHOOLS_KPI_TARGETS,
  SCHOOLS_ORG_ROLES,
  SCHOOLS_ROADMAP,
  SPONSORSHIP_HORIZONS,
  STRATEGIC_RECOMMENDATIONS,
} from '../../data/schoolsData';

const CHECKLIST_STORAGE_KEY = 'hayal_schools_founding_checklist_v1';

export function SchoolsRoadmapAndBudgetSection() {
  const [activePhaseId, setActivePhaseId] = useState<string>(SCHOOLS_ROADMAP[0].id);
  const [checkedIndices, setCheckedIndices] = useState<number[]>(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CHECKLIST_STORAGE_KEY,
        JSON.stringify(checkedIndices)
      );
    } catch {
      // ignore storage errors
    }
  }, [checkedIndices]);

  const activePhase =
    SCHOOLS_ROADMAP.find((p) => p.id === activePhaseId) ?? SCHOOLS_ROADMAP[0];
  const totalBudget = SCHOOLS_BUDGET_ITEMS.reduce((sum, item) => sum + item.amount, 0);

  const toggleCheck = (index: number) => {
    setCheckedIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section
      id="schools-roadmap"
      className="bg-[#F8F9F7] border-b border-[#DCE2DF] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* 90-Day 6-Phase Roadmap */}
        <div className="pb-20 border-b border-[#DCE2DF]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              07. الخطة الزمنية للتنفيذ – 90 يوماً
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
              الجدول التنفيذي للمرحلة التجريبية (12 أسبوعاً)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3E505B]">
              ثلاثة أشهر تبدأ بالتأسيس والشراكات وتنتهي بتفعيل العلاقة والتقييم الشامل قبل التوسع.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="مراحل الـ 90 يوماً"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6"
          >
            {SCHOOLS_ROADMAP.map((phase) => {
              const isActive = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`text-right p-4 border transition-colors ${
                    isActive
                      ? 'bg-[#11222C] text-white border-[#11222C]'
                      : 'bg-white text-[#11222C] border-[#DCE2DF] hover:border-[#165B43]'
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] ${
                      isActive ? 'text-[#D4B875]' : 'text-[#165B43]'
                    }`}
                  >
                    {phase.range}
                  </p>
                  <p className="mt-1.5 font-display font-bold text-sm">
                    {phase.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#DCE2DF] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EFF2F0]">
              <h3 className="font-display font-bold text-lg text-[#11222C]">
                {activePhase.range} — {activePhase.title}
              </h3>
              <span className="text-xs text-[#61727D]">
                {activePhase.tasks.length} مهام رئيسية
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

        {/* Org Structure & 7 Roles */}
        <div className="py-20 border-b border-[#DCE2DF]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              08. الهيكل الإداري لفريق المشروع
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
              توزيع المسؤوليات لضمان الاستمرارية والحوكمة
            </h2>
            <p className="mt-2 text-sm text-[#3E505B]">
              مع منسق معتمد من الإدارة ومعلم مشرف على الأنشطة داخل كل مدرسة من المدارس العشر.
            </p>
          </div>
          <div className="bg-white border border-[#DCE2DF] overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[#DCE2DF] bg-[#EFF2F0] text-xs font-semibold text-[#11222C]">
                  <th className="py-3.5 px-5 text-right">المسؤول</th>
                  <th className="py-3.5 px-5 text-right">الإدارة</th>
                  <th className="py-3.5 px-5 text-right">المهام التفصيلية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF2F0]">
                {SCHOOLS_ORG_ROLES.map((row) => (
                  <tr key={row.role}>
                    <td className="py-3.5 px-5 font-display font-semibold text-[#11222C]">
                      {row.role}
                    </td>
                    <td className="py-3.5 px-5 text-[#165B43] text-xs font-medium">
                      {row.department}
                    </td>
                    <td className="py-3.5 px-5 text-[#3E505B]">{row.task}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Budget Breakdown & Financial Horizons */}
        <div className="py-20 border-b border-[#DCE2DF] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              09. الميزانية المالية المقترحة (فصل الكفالات عن التشغيل)
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
              ميزانية التشغيل والتسويق الأولية
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3E505B]">
              تقديرات تخطيطية أولية تُموَّل بصورة مستقلة أو يُفصح عنها بوضوح دون اقتطاع أي نسبة من مبالغ الكفالات دون موافقة وإعلان مسبق.
            </p>

            <div className="mt-8 border-t border-[#DCE2DF]">
              {SCHOOLS_BUDGET_ITEMS.map((item) => (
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
                        style={{ width: `${Math.min(100, item.sharePercent * 4.5)}%` }}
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
                الاحتياج المبدئي لثلاثة أشهر (30 كفالة)
              </p>
              <div className="flex items-baseline gap-3 pb-5 border-b border-[#EFF2F0]">
                <span
                  dir="ltr"
                  className="font-mono font-bold text-3xl sm:text-4xl text-[#11222C] tabular-nums"
                >
                  $20,500
                </span>
                <span className="text-xs text-[#61727D]">$18,000 كفالات + $2,500 تشغيل</span>
              </div>

              <table className="mt-5 w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#DCE2DF] text-xs text-[#61727D]">
                    <th className="py-2 text-right font-medium">الفترة</th>
                    <th className="py-2 text-left font-medium">قيمة الكفالات (30 طالباً)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF2F0] tabular-nums">
                  {SPONSORSHIP_HORIZONS.map((h) => (
                    <tr key={h.period}>
                      <td className="py-2.5 text-[#11222C]">{h.period}</td>
                      <td dir="ltr" className="py-2.5 text-left font-mono font-medium text-[#165B43]">
                        {h.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#EFF2F0] border border-[#DCE2DF] p-6">
              <h3 className="font-display font-semibold text-sm text-[#11222C] mb-3">
                مؤشرات قياس النجاح الثمانية
              </h3>
              <dl className="space-y-2 text-xs">
                {SCHOOLS_KPI_TARGETS.map((kpi) => (
                  <div key={kpi.label} className="flex items-center justify-between gap-2">
                    <dt className="text-[#3E505B]">{kpi.label}</dt>
                    <dd className="font-mono font-semibold text-[#11222C] tabular-nums whitespace-nowrap">
                      {kpi.target}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Expansion Strategy & 6 Deliverable Files */}
        <div className="py-20 border-b border-[#DCE2DF] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              10. استراتيجية التوسع المستقبلي
            </p>
            <h2 className="font-display font-bold text-2xl text-[#11222C]">
              من 10 مدارس إلى 100 مدرسة عبر المدن التركية
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#61727D]">
              أهداف مستقبلية طموحة تشترط وجود منسقين موثوقين ونظام متابعة وقدرة فعلية على الوفاء بالكفالات قبل التوسع الجغرافي.
            </p>

            <table className="mt-6 w-full text-sm border-collapse bg-white border border-[#DCE2DF]">
              <thead>
                <tr className="border-b border-[#DCE2DF] bg-[#EFF2F0] text-xs font-semibold text-[#11222C]">
                  <th className="py-2.5 px-4 text-right">المرحلة</th>
                  <th className="py-2.5 px-4 text-center">المدارس</th>
                  <th className="py-2.5 px-4 text-left">الكفالات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF2F0] tabular-nums">
                {EXPANSION_STAGES.map((st) => (
                  <tr key={st.stage}>
                    <td className="py-2.5 px-4 text-[#11222C] font-medium">{st.stage}</td>
                    <td className="py-2.5 px-4 text-center font-mono text-[#3E505B]">
                      {st.schools}
                    </td>
                    <td className="py-2.5 px-4 text-left font-mono font-semibold text-[#165B43]">
                      {st.sponsorships}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-5 text-xs text-[#61727D] leading-relaxed">
              <strong className="text-[#11222C]">المدن المستهدفة تدريجياً:</strong>{' '}
              {EXPANSION_CITIES.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              حزمة المواد الست المطلوبة للإطلاق
            </p>
            <h2 className="font-display font-bold text-2xl text-[#11222C] mb-6">
              ملفات منظومة العمل الاحترافية
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DELIVERABLE_FILES.map((file) => (
                <div
                  key={file.number}
                  className="bg-white border border-[#DCE2DF] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums">
                    {file.number}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-base text-[#11222C]">
                    {file.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-[1.75] text-[#61727D]">
                    {file.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5 Strategic Recommendations + Interactive Founding Decisions Checklist */}
        <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              توصيات استراتيجية قبل الانطلاق
            </p>
            <h2 className="font-display font-bold text-2xl text-[#11222C] mb-6">
              خمس قواعد تصنع الفارق في مشروع «الحُلْم»
            </h2>
            <div className="border-t border-[#DCE2DF]">
              {STRATEGIC_RECOMMENDATIONS.map((rec) => (
                <div
                  key={rec.number}
                  className="py-4 border-b border-[#DCE2DF] flex items-baseline gap-3.5"
                >
                  <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums shrink-0">
                    {rec.number}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#11222C]">
                      {rec.title}
                    </h3>
                    <p className="mt-1 text-xs leading-[1.75] text-[#61727D]">
                      {rec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE2DF] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#EFF2F0]">
              <div>
                <h2 className="font-display font-bold text-xl text-[#11222C]">
                  قائمة متابعة القرارات التنفيذية للتأسيس
                </h2>
                <p className="text-xs text-[#61727D] mt-1">
                  انقر لتحديد القرارات المنجزة في اجتماع الفريق الأول (تُحفظ محلياً في متصفحك).
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#165B43] tabular-nums">
                {checkedIndices.length} / {FOUNDING_CHECKLIST_ITEMS.length} منجز
              </span>
            </div>

            <ul className="mt-4 divide-y divide-[#EFF2F0]">
              {FOUNDING_CHECKLIST_ITEMS.map((item, idx) => {
                const isChecked = checkedIndices.includes(idx);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className="w-full py-3.5 flex items-center gap-3.5 text-right hover:bg-[#F8F9F7] px-2 transition-colors"
                    >
                      <span
                        className={`w-5 h-5 shrink-0 flex items-center justify-center border transition-colors ${
                          isChecked
                            ? 'bg-[#165B43] border-[#165B43] text-white'
                            : 'bg-white border-[#DCE2DF]'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                      <span
                        className={`text-sm leading-relaxed ${
                          isChecked ? 'line-through text-[#61727D]' : 'text-[#11222C]'
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
