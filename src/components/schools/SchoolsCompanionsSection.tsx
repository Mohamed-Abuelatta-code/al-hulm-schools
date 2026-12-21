import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  MONTHLY_CURRICULUM,
  RELATIONSHIP_MODEL,
  SAMPLE_FRIEND_LETTER_AR,
  SAMPLE_FRIEND_LETTER_TR,
  SCHOOLS_ARABIC_IMAGE,
  SCHOOLS_LETTERS_IMAGE,
  SCHOOLS_TURKISH_IMAGE,
  SCHOOL_BRIEF_CONTENTS,
  SCHOOL_EVENTS,
  STUDENT_JOURNEY_STEPS,
} from '../../data/schoolsData';
import { ResilientImage } from '../ResilientImage';

export function SchoolsCompanionsSection() {
  const [letterLang, setLetterLang] = useState<'ar' | 'tr'>('ar');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text =
      letterLang === 'ar' ? SAMPLE_FRIEND_LETTER_AR : SAMPLE_FRIEND_LETTER_TR;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="schools-companions"
      className="bg-[#F8F9F7] border-b border-[#DCE2DF] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Part A: Mutual Relationship Model */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-20 border-b border-[#DCE2DF]">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                03. الميزة التنافسية للمشروع
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
                تصميم العلاقة: رفاق الحُلْم
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-[1.85] text-[#3E505B]">
                علاقة إنسانية وتعليمية مستمرة وليست مالية فقط، تُدار عبر قنوات مدرسية معتمدة وتحت إشراف البالغين دون تبادل أي بيانات شخصية أو هواتف.
              </p>

              <table className="mt-8 w-full text-sm border-collapse bg-white border border-[#DCE2DF]">
                <thead>
                  <tr className="border-b border-[#DCE2DF] bg-[#EFF2F0] text-xs font-semibold text-[#11222C]">
                    <th className="py-3 px-4 text-right">طالب تركيا</th>
                    <th className="py-3 px-4 text-right border-r border-[#DCE2DF]">طالب غزة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF2F0]">
                  {RELATIONSHIP_MODEL.map((row) => (
                    <tr key={row.turkey}>
                      <td className="py-3 px-4 text-[#11222C]">{row.turkey}</td>
                      <td className="py-3 px-4 text-[#3E505B] border-r border-[#EFF2F0]">
                        {row.gaza}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="aspect-[16/9] overflow-hidden border border-[#DCE2DF] bg-[#EFF2F0]">
              <ResilientImage
                src={SCHOOLS_LETTERS_IMAGE}
                alt="أطفال يكتبون رسائل إلى أصدقائهم ضمن مبادرة رسالة إلى صديقي في غزة"
                fallbackTitle="مبادرة «رسالة إلى صديقي في غزة»"
                fallbackSubtitle="تواصل تربوي آمن بإشراف المدرسة"
                monogram="MSG"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bilingual Sample Letter */}
            <div className="bg-white border border-[#DCE2DF] p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFF2F0]">
                  <h3 className="font-display font-bold text-sm text-[#11222C]">
                    نموذج: رسالة إلى صديقي في غزة
                  </h3>
                  <div className="flex items-center gap-2">
                    <div
                      role="tablist"
                      aria-label="لغة نموذج الرسالة"
                      className="inline-flex items-center gap-1 p-1 bg-[#EFF2F0]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={letterLang === 'ar'}
                        onClick={() => setLetterLang('ar')}
                        className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                          letterLang === 'ar'
                            ? 'bg-white text-[#11222C]'
                            : 'text-[#61727D] hover:text-[#11222C]'
                        }`}
                      >
                        العربية
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={letterLang === 'tr'}
                        onClick={() => setLetterLang('tr')}
                        className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                          letterLang === 'tr'
                            ? 'bg-white text-[#11222C]'
                            : 'text-[#61727D] hover:text-[#11222C]'
                        }`}
                      >
                        Türkçe
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'تم' : 'نسخ'}</span>
                    </button>
                  </div>
                </div>

                {letterLang === 'ar' ? (
                  <pre className="mt-4 font-sans text-sm leading-[1.9] text-[#11222C] whitespace-pre-wrap text-right">
                    {SAMPLE_FRIEND_LETTER_AR}
                  </pre>
                ) : (
                  <pre
                    dir="ltr"
                    className="mt-4 font-sans text-sm leading-[1.85] text-[#11222C] whitespace-pre-wrap text-left"
                  >
                    {SAMPLE_FRIEND_LETTER_TR}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 6-Month Communication Program */}
        <div className="py-16 border-b border-[#DCE2DF]">
          <div className="max-w-2xl mb-10">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#11222C]">
              برنامج التواصل الشهري (6 موضوعات متدرجة)
            </h3>
            <p className="mt-2 text-sm text-[#3E505B]">
              لكل شهر موضوع تربوي مشترك يحوّل العلاقة من مجرد تعارف إلى صداقة مستمرة حول العلم والمستقبل.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MONTHLY_CURRICULUM.map((item) => (
              <div
                key={item.number}
                className="bg-white border border-[#DCE2DF] p-6"
              >
                <div className="flex items-baseline justify-between text-xs text-[#61727D] pb-3 border-b border-[#EFF2F0]">
                  <span className="font-semibold text-[#165B43]">الشهر {item.month}</span>
                  <span className="font-mono tabular-nums">{item.number}</span>
                </div>
                <h4 className="mt-4 font-display font-bold text-lg text-[#11222C]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-[#3E505B]">{item.activity}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pilot Schools Split: 5 Arabic + 5 Turkish */}
        <div className="py-16 border-b border-[#DCE2DF]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                04. الخطة التسويقية للمدارس العشر
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
                تقسيم المدارس لاختبار أسلوبين تسويقيين
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[#3E505B]">
                لا نبدأ بالطلاب مباشرة، بل نقنع إدارة المدرسة أولاً عبر ملف مختصر من 5–7 صفحات يوضح الرؤية والفوائد التربوية والضوابط.
              </p>

              <div className="mt-6 border border-[#DCE2DF] bg-white p-5">
                <h3 className="text-xs font-semibold text-[#11222C] mb-3">
                  محتويات ملف العرض لإدارة المدرسة (5–7 صفحات)
                </h3>
                <ul className="space-y-2 text-xs text-[#3E505B]">
                  {SCHOOL_BRIEF_CONTENTS.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="text-[#165B43]" aria-hidden="true">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <article className="bg-white border border-[#DCE2DF] flex flex-col">
                <div className="aspect-[16/10] border-b border-[#DCE2DF] overflow-hidden">
                  <ResilientImage
                    src={SCHOOLS_ARABIC_IMAGE}
                    alt="5 مدارس عربية في المرحلة التجريبية"
                    fallbackTitle="5 مدارس عربية"
                    fallbackSubtitle="لغة التواصل الرئيسية: العربية"
                    monogram="05 AR"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs font-semibold text-[#165B43]">المجموعة الأولى</p>
                  <h3 className="mt-2 font-display font-bold text-xl text-[#11222C]">
                    5 مدارس عربية
                  </h3>
                  <p className="mt-2 text-sm leading-[1.8] text-[#3E505B]">
                    اللغة العربية هي لغة التواصل الرئيسية، مع تعريف الطلاب بالهوية التركية للمبادرة وبناء جسور الأخوة.
                  </p>
                </div>
              </article>

              <article className="bg-white border border-[#DCE2DF] flex flex-col">
                <div className="aspect-[16/10] border-b border-[#DCE2DF] overflow-hidden">
                  <ResilientImage
                    src={SCHOOLS_TURKISH_IMAGE}
                    alt="5 مدارس تركية في المرحلة التجريبية"
                    fallbackTitle="5 مدارس تركية"
                    fallbackSubtitle="لغة التواصل الرئيسية: التركية"
                    monogram="05 TR"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs font-semibold text-[#165B43]">المجموعة الثانية</p>
                  <h3 className="mt-2 font-display font-bold text-xl text-[#11222C]">
                    5 مدارس تركية
                  </h3>
                  <p className="mt-2 text-sm leading-[1.8] text-[#3E505B]">
                    اللغة التركية هي لغة التواصل الرئيسية، مع مواد تعريفية مزدوجة بالعربية والتركية لإشراك الأسر والطلاب.
                  </p>
                </div>
              </article>
            </div>
          </div>

          {/* 6-Step Student Journey */}
          <div className="mt-14 pt-10 border-t border-[#DCE2DF]">
            <h3 className="font-display font-bold text-lg text-[#11222C] mb-6">
              رحلة الطالب المتدرجة داخل المدرسة (دون البدء بطلب المساهمة)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {STUDENT_JOURNEY_STEPS.map((st) => (
                <div key={st.step} className="bg-white border border-[#DCE2DF] p-5">
                  <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums">
                    {st.step}
                  </span>
                  <h4 className="mt-2 font-display font-bold text-sm text-[#11222C]">
                    {st.title}
                  </h4>
                  <p className="mt-2 text-xs leading-[1.75] text-[#61727D]">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5 Core School Events */}
        <div className="pt-16">
          <div className="max-w-2xl mb-10">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C]">
              الفعاليات التسويقية والتربوية الخمس داخل المدرسة
            </h3>
            <p className="mt-2 text-sm text-[#3E505B]">
              أنشطة مرنة يمكن توزيعها على مدار الفصل الدراسي، ولا يشترط إقامتها في يوم واحد.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOOL_EVENTS.map((ev) => (
              <article key={ev.id} className="bg-white border border-[#DCE2DF] flex flex-col">
                <div className="aspect-[16/10] border-b border-[#DCE2DF] overflow-hidden bg-[#EFF2F0]">
                  <ResilientImage
                    src={ev.imageUrl}
                    alt={ev.title}
                    fallbackTitle={ev.title}
                    fallbackSubtitle={`الفعالية ${ev.number}`}
                    monogram={ev.number}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums">
                    الفعالية {ev.number}
                  </span>
                  <h4 className="mt-2 font-display font-bold text-lg text-[#11222C]">
                    {ev.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E505B]">
                    {ev.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
