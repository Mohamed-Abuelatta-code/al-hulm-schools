import { ArrowDown } from 'lucide-react';
import { PROJECT_TIERS, TARGET_AUDIENCES } from '../data/planData';

export function IdentitySection() {
  return (
    <section id="identity" className="bg-white border-b border-[#DCE2DF] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Strategic Shift Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#165B43] mb-3">
              01. تطوير الهوية والرؤية الاستراتيجية
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#11222C] leading-[1.3]">
              نقلة من مبادرة فردية إلى حركة طلابية جامعية متكاملة
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-[1.85] text-[#3E505B]">
            <p>
              تمتلك الجامعات التركية قوة إضافية لا تتوافر بالدرجة نفسها في المدارس: طلاباً قادرين على قيادة المبادرات، وتشكيل الفرق التطوعية، وإدارة الحملات الإعلامية، وتنظيم الفعاليات، وبناء الشراكات المؤسسية.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-[#EFF2F0]">
              <div>
                <p className="text-xs font-semibold text-[#61727D] mb-1.5">
                  النموذج السابق في المدارس
                </p>
                <p className="font-display font-semibold text-lg text-[#3E505B]">
                  «طالب يكفل طالباً»
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#165B43] mb-1.5">
                  النموذج المستهدف في الجامعات
                </p>
                <p className="font-display font-semibold text-lg text-[#11222C]">
                  «طلاب جامعة كاملة يتبنون أحلام مجموعة من طلاب غزة»
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Structural Tiers */}
        <div className="mt-16 pt-12 border-t border-[#DCE2DF]">
          <h3 className="font-display font-semibold text-lg text-[#11222C] mb-8">
            المستويات الثلاثة لهوية المشروع
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECT_TIERS.map((tier) => (
              <article
                key={tier.number}
                className="flex flex-col justify-between border border-[#DCE2DF] bg-[#F8F9F7] p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#DCE2DF]">
                    <span className="font-mono text-sm font-semibold text-[#165B43] tabular-nums">
                      {tier.number}
                    </span>
                    <span className="text-xs text-[#61727D]">{tier.role}</span>
                  </div>
                  <h4 className="mt-5 font-display font-bold text-xl text-[#11222C]">
                    {tier.titleAr}
                  </h4>
                  <p dir="ltr" className="mt-1 text-xs font-mono text-[#61727D] text-right">
                    {tier.titleTr}
                  </p>
                  <p className="mt-4 text-sm leading-[1.8] text-[#3E505B]">
                    {tier.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 4 Target Audiences */}
        <div className="mt-20 pt-14 border-t border-[#DCE2DF]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                02. الفئات المستهدفة داخل الجامعات
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
                أربع مجموعات تكمل بعضها في الحرم الجامعي
              </h3>
            </div>
            <p className="text-xs text-[#61727D]" dir="ltr">
              Students for Students — Öğrenciden Öğrenciye
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {TARGET_AUDIENCES.map((audience) => (
              <div
                key={audience.number}
                className="border-t border-[#DCE2DF] pt-6 flex flex-col"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold text-[#165B43] tabular-nums">
                    {audience.number}.
                  </span>
                  <h4 className="font-display font-bold text-lg text-[#11222C]">
                    {audience.title}
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-[1.8] text-[#3E505B]">
                  {audience.summary}
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#61727D]">
                  {audience.targets.map((target) => (
                    <li key={target} className="flex items-baseline gap-2">
                      <span className="text-[#165B43]" aria-hidden="true">–</span>
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Schools & Universities Unified Ecosystem Diagram */}
        <div className="mt-20 border border-[#DCE2DF] bg-[#F8F9F7] p-8 lg:p-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              منظومة واحدة متكاملة
            </p>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#11222C]">
              الربط التربوي والقيادي بين مسار الجامعات ومسار المدارس
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3E505B]">
              الجامعات تمثل المظلة القيادية والتطوعية، بينما تشكل المدارس البيئة التربوية التي تنمي ثقافة التكافل منذ الصغر — سلسلة تربوية متواصلة بإشراف وموافقات مناسبة.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-full max-w-md border border-[#11222C] bg-[#0E1F2A] text-white px-6 py-4 text-center">
              <p className="font-display font-bold text-lg">مشروع الحُلْم</p>
              <p className="text-xs text-white/75 mt-1">المظلة العامة للمبادرة</p>
            </div>

            <div className="py-3 text-[#61727D]" aria-hidden="true">
              <ArrowDown className="w-5 h-5" />
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-[#165B43]/35 bg-white p-6 text-center">
                <p className="font-display font-bold text-base text-[#165B43]">
                  مسار الجامعات
                </p>
                <p className="text-sm text-[#3E505B] mt-1.5">
                  القيادة والتطوع والتوجيه الأكاديمي والشراكات المؤسسية
                </p>
              </div>
              <div className="border border-[#DCE2DF] bg-white p-6 text-center">
                <p className="font-display font-bold text-base text-[#11222C]">
                  مسار المدارس
                </p>
                <p className="text-sm text-[#3E505B] mt-1.5">
                  التربية والتعارف وتنمية ثقافة التكافل منذ الصغر
                </p>
              </div>
            </div>

            <div className="py-3 text-[#61727D]" aria-hidden="true">
              <ArrowDown className="w-5 h-5" />
            </div>

            <div className="w-full max-w-xl border border-[#DCE2DF] bg-white px-6 py-5 text-center">
              <p className="font-display font-bold text-lg text-[#11222C]">
                رفاق الحلم في غزة
              </p>
              <p className="text-sm text-[#3E505B] mt-1.5">
                طلاب يحصلون على فرص تعليمية ودعم إنساني مستمر — طفل يتعرف على حلم طفل آخر، وطالب جامعي يساعده في استمرار الطريق.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
