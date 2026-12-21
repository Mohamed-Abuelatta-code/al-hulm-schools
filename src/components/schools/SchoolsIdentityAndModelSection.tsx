import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  SCHOOLS_AUDIENCES,
  SCHOOLS_OBJECTIVES,
  SCHOOLS_SPONSORSHIP_IMAGE,
  SCHOOLS_VALUES,
  SCHOOLS_WORKFLOW_STEPS,
} from '../../data/schoolsData';
import { ResilientImage } from '../ResilientImage';

const SHARE_PRESETS = [1, 2, 3, 4, 5, 10];

export function SchoolsIdentityAndModelSection() {
  const [contributors, setContributors] = useState<number>(3);
  const [sponsoredStudents, setSponsoredStudents] = useState<number>(1);

  const totalMonthly = sponsoredStudents * 200;
  const sharePerContributor = totalMonthly / contributors;

  return (
    <section
      id="schools-model"
      className="bg-white border-b border-[#DCE2DF] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Executive Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#165B43] mb-3">
              01. الملخص التنفيذي والهوية
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#11222C] leading-[1.3]">
              أكثر من كفالة مالية: صداقة وشراكة في رحلة حلم
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-[1.85] text-[#3E505B]">
            <p>
              يربط مشروع «الحُلْم» طلاب المدارس العربية والتركية في تركيا (8–12 سنة) بأقرانهم من طلاب غزة عبر كفالة علمية مستمرة بقيمة <strong className="font-mono text-[#11222C]">$200</strong> شهرياً، وعلاقة إنسانية وتربوية منظمة يتشارك فيها الطلاب الرسائل والأنشطة التعليمية.
            </p>
            <p className="text-sm border border-[#DCE2DF] bg-[#F8F9F7] p-4 leading-relaxed">
              <strong className="text-[#11222C]">مبدأ تربوي أساسي:</strong> لا نحوّل الأطفال إلى مسؤولين عن جمع الأموال، ولا نجعل المساهمة المالية معياراً لتقديرهم أو تميزهم. المشاركة المعنوية والتعليمية مفتوحة لجميع الأطفال، أما المساهمة المالية فاختيارية وبمشاركة أولياء الأمور.
            </p>
            <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#3E505B]">
              {SCHOOLS_OBJECTIVES.map((obj) => (
                <li key={obj} className="flex items-baseline gap-2.5">
                  <span className="text-[#165B43] font-semibold" aria-hidden="true">–</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5 Core Values */}
        <div className="mt-16 pt-12 border-t border-[#DCE2DF]">
          <h3 className="font-display font-semibold text-lg text-[#11222C] mb-8">
            القيم الخمس للمشروع
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {SCHOOLS_VALUES.map((val) => (
              <div
                key={val.number}
                className="border border-[#DCE2DF] bg-[#F8F9F7] p-6 flex flex-col justify-between"
              >
                <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums">
                  {val.number}
                </span>
                <div className="mt-6">
                  <h4 className="font-display font-bold text-lg text-[#11222C]">
                    {val.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#61727D]">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Audiences Table */}
        <div className="mt-16 pt-12 border-t border-[#DCE2DF]">
          <h3 className="font-display font-bold text-xl text-[#11222C] mb-6">
            الفئات المستهدفة وأدوارها
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 border-t border-[#DCE2DF] pt-6">
            {SCHOOLS_AUDIENCES.map((aud) => (
              <div key={aud.group} className="pb-4 border-b border-[#EFF2F0]">
                <p className="font-display font-bold text-base text-[#11222C]">
                  {aud.group}
                </p>
                <p className="mt-1.5 text-sm text-[#3E505B] leading-relaxed">
                  {aud.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Model & Interactive Sponsorship Calculator */}
        <div className="mt-20 pt-14 border-t border-[#DCE2DF]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              02. النموذج التشغيلي للكفالة العلمية
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
              كفالة حلم واحد: واضحة وبسيطة للطفل وولي الأمر
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 border border-[#DCE2DF] bg-[#F8F9F7] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden border border-[#DCE2DF] bg-[#EFF2F0] mb-6">
                  <ResilientImage
                    src={SCHOOLS_SPONSORSHIP_IMAGE}
                    alt="نموذج الكفالة العلمية لطلاب المدارس"
                    fallbackTitle="كفالة علمية شهرية: $200"
                    fallbackSubtitle="التزام مؤسسي مجمّع لضمان استمرار التعليم"
                    monogram="$200"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Contributor Preset Switcher */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#11222C] mb-2.5">
                    <label htmlFor="schools-contrib-slider">عدد الأسر / المساهمين في الكفالة</label>
                    <span className="font-mono text-sm text-[#165B43] tabular-nums">
                      {contributors}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {SHARE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setContributors(preset)}
                        className={`px-3 py-1.5 text-xs font-semibold border transition-colors tabular-nums ${
                          contributors === preset
                            ? 'bg-[#165B43] text-white border-[#165B43]'
                            : 'bg-white text-[#11222C] border-[#DCE2DF] hover:border-[#165B43]'
                        }`}
                      >
                        {preset === 1
                          ? 'مساهم واحد'
                          : preset === 2
                          ? 'مساهمان'
                          : `${preset} مساهمين`}
                      </button>
                    ))}
                  </div>
                  <input
                    id="schools-contrib-slider"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={contributors}
                    onChange={(e) => setContributors(Number(e.target.value))}
                    className="w-full accent-[#165B43] cursor-pointer"
                  />
                </div>

                <div className="mt-5">
                  <span className="block text-xs font-semibold text-[#11222C] mb-2">
                    عدد الطلاب المكفولين
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[1, 3, 5, 10, 30].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSponsoredStudents(num)}
                        className={`px-3 py-1.5 text-xs font-semibold border transition-colors tabular-nums ${
                          sponsoredStudents === num
                            ? 'bg-[#11222C] text-white border-[#11222C]'
                            : 'bg-white text-[#11222C] border-[#DCE2DF] hover:border-[#11222C]'
                        }`}
                      >
                        {num === 1 ? 'طالب' : `${num} طلاب`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCE2DF] grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#61727D]">المساهمة الشهرية لكل مشارك</p>
                  <p
                    dir="ltr"
                    className="mt-1 font-mono font-bold text-2xl sm:text-3xl text-[#165B43] tabular-nums text-right"
                  >
                    ${sharePerContributor.toFixed(sharePerContributor % 1 === 0 ? 0 : 2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#61727D]">الإجمالي الشهري للكفالات</p>
                  <p
                    dir="ltr"
                    className="mt-1 font-mono font-bold text-2xl sm:text-3xl text-[#11222C] tabular-nums text-right"
                  >
                    ${totalMonthly.toLocaleString('en-US')}
                  </p>
                </div>
              </div>
            </div>

            {/* 8-Step Safe Operating Workflow */}
            <div className="lg:col-span-6 border border-[#DCE2DF] bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-[#11222C] mb-5">
                  آلية العمل والتحقق (8 خطوات)
                </h3>
                <ol className="divide-y divide-[#EFF2F0] border-t border-b border-[#EFF2F0]">
                  {SCHOOLS_WORKFLOW_STEPS.map((step, idx) => (
                    <li key={step} className="py-3.5 flex items-baseline gap-3 text-sm text-[#3E505B]">
                      <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 flex items-start gap-2.5 bg-[#F8F9F7] border border-[#DCE2DF] p-4 text-xs leading-relaxed text-[#3E505B]">
                <ShieldCheck className="w-4 h-4 text-[#165B43] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#11222C]">ملاحظة إدارية مهمة:</strong> الأفضل أن تكون الكفالة التزاماً مؤسسياً مجمعاً بدلاً من ربط طالب في غزة بمساهمة طفل بعينه، لضمان عدم توقف دراسة الطالب إذا تعذر على أحد المشاركين الاستمرار.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
