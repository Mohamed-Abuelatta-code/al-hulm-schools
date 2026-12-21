import { useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  OFFICIAL_ARABIC_SUMMARY,
  OFFICIAL_TURKISH_LETTER,
  OUTREACH_STEPS,
  UNIVERSITIES,
} from '../data/planData';

export function OutreachAndJoinSection() {
  const [letterLang, setLetterLang] = useState<'tr' | 'ar'>('tr');
  const [copied, setCopied] = useState(false);

  // Join / Partnership Form state
  const [role, setRole] = useState('ambassador');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState(UNIVERSITIES[0].nameAr);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyLetter = async () => {
    const textToCopy =
      letterLang === 'tr' ? OFFICIAL_TURKISH_LETTER : OFFICIAL_ARABIC_SUMMARY;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setError('يرجى إدخال الاسم الكامل (حرفان على الأقل).');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('يرجى إدخال بريد إلكتروني صحيح للتواصل.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setNotes('');
    setError(null);
  };

  return (
    <>
      {/* Outreach Sequence & Official Turkish Letter */}
      <section
        id="letter"
        className="bg-white border-b border-[#DCE2DF] py-20 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                10. خطة الوصول المؤسسي للجامعات
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C] leading-[1.3]">
                تسلسل التواصل الرسمي داخل كل جامعة
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[#3E505B]">
                نتعامل مع دخول الجامعات باعتباره بناء شراكات مؤسسية مستدامة، ويُطلب من الجامعة تحديد الإجراء الرسمي المناسب لاعتماد الفعالية أو النادي.
              </p>

              <ol className="mt-8 border-t border-[#DCE2DF]">
                {OUTREACH_STEPS.map((step) => (
                  <li
                    key={step.order}
                    className="py-4 border-b border-[#DCE2DF] flex items-baseline gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#165B43] tabular-nums">
                      {step.order}
                    </span>
                    <div>
                      <p className="font-display font-semibold text-sm text-[#11222C]">
                        {step.ar}
                      </p>
                      <p dir="ltr" className="text-xs font-mono text-[#61727D] text-right mt-0.5">
                        {step.tr}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#DCE2DF] bg-[#F8F9F7]">
                <div className="px-6 py-4 border-b border-[#DCE2DF] bg-white flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#11222C]">
                      الرسالة الرسمية المقترحة لمراسلة الجامعات
                    </h3>
                    <p className="text-xs text-[#61727D] mt-0.5">
                      جاهزة للنسخ والمراسلة مع عمادات شؤون الطلاب
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      role="tablist"
                      aria-label="لغة الرسالة الرسمية"
                      className="inline-flex items-center gap-1 p-1 bg-[#EFF2F0]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={letterLang === 'tr'}
                        onClick={() => setLetterLang('tr')}
                        className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          letterLang === 'tr'
                            ? 'bg-white text-[#11222C]'
                            : 'text-[#61727D] hover:text-[#11222C]'
                        }`}
                      >
                        Türkçe
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={letterLang === 'ar'}
                        onClick={() => setLetterLang('ar')}
                        className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          letterLang === 'ar'
                            ? 'bg-white text-[#11222C]'
                            : 'text-[#61727D] hover:text-[#11222C]'
                        }`}
                      >
                        ملخص عربي
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyLetter}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ النص</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-6 sm:p-8 max-h-[460px] overflow-y-auto">
                  {letterLang === 'tr' ? (
                    <pre
                      dir="ltr"
                      className="font-sans text-sm leading-[1.85] text-[#11222C] whitespace-pre-wrap text-left"
                    >
                      {OFFICIAL_TURKISH_LETTER}
                    </pre>
                  ) : (
                    <pre
                      dir="rtl"
                      className="font-sans text-sm leading-[1.95] text-[#11222C] whitespace-pre-wrap text-right"
                    >
                      {OFFICIAL_ARABIC_SUMMARY}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join & Partnership Form */}
      <section id="join" className="bg-[#F8F9F7] border-b border-[#DCE2DF] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                ابدأ الخطوة الأولى
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
                شارك في تأسيس مسار سفراء الحلم
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-[1.85] text-[#3E505B]">
                سواء كنت طالباً يرغب في تأسيس فريق في جامعته، أو ممثلاً لنادٍ طلابي، أو عضو هيئة تدريس يتطلع لرعاية المبادرة، يمكنك تسجيل بياناتك هنا لإعداد طلب التواصل الأولي.
              </p>

              <blockquote className="mt-10 pt-8 border-t border-[#DCE2DF]">
                <p className="font-display font-semibold text-xl sm:text-2xl text-[#11222C] leading-[1.5]">
                  «الحلم يبدأ بطالب... لكنه يمكن أن يصبح رسالة جيل كامل.»
                </p>
                <footer className="mt-3 text-xs text-[#61727D]">
                  رؤية مشروع الحُلْم للتوسع من إسطنبول إلى أنقرة وبورصة وقونية وخارج تركيا
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#DCE2DF] p-6 sm:p-10">
                {submitted ? (
                  <div className="py-6 text-right space-y-4">
                    <div className="w-11 h-11 bg-[#165B43]/10 text-[#165B43] flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#11222C]">
                      تم تسجيل اهتمامك محلياً بنجاح
                    </h3>
                    <p className="text-sm leading-[1.85] text-[#3E505B]">
                      شكراً لك يا <strong>{name}</strong>. تم تجهيز طلبك بصفتك{' '}
                      <strong>
                        {role === 'ambassador'
                          ? 'سفير حلم'
                          : role === 'club'
                          ? 'ممثل نادٍ طلابي'
                          : role === 'academic'
                          ? 'عضو هيئة تدريس'
                          : 'داعماً أو شريكاً'}
                      </strong>{' '}
                      في <strong>{university}</strong>. (ملاحظة: هذا النموذج تفاعلي للعرض ضمن صفحة الهبوط ولا يرسل البيانات إلى خادم خارجي).
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#11222C] border border-[#DCE2DF] hover:bg-[#EFF2F0] transition-colors"
                    >
                      تسجيل طلب آخر
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <span className="block text-xs font-semibold text-[#11222C] mb-2">
                        طبيعة المشاركة
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'ambassador', label: 'طالب / سفير' },
                          { id: 'club', label: 'نادٍ طلابي' },
                          { id: 'academic', label: 'أكاديمي' },
                          { id: 'partner', label: 'شريك / داعم' },
                        ].map((option) => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setRole(option.id)}
                            className={`py-2.5 px-3 text-xs font-semibold border transition-colors whitespace-nowrap ${
                              role === option.id
                                ? 'bg-[#165B43] text-white border-[#165B43]'
                                : 'bg-[#F8F9F7] text-[#3E505B] border-[#DCE2DF] hover:border-[#165B43]'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="join-name"
                          className="block text-xs font-semibold text-[#11222C] mb-1.5"
                        >
                          الاسم الكامل
                        </label>
                        <input
                          id="join-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثال: أحمد محمد"
                          className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43] transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="join-email"
                          className="block text-xs font-semibold text-[#11222C] mb-1.5"
                        >
                          البريد الإلكتروني الجامعي أو الشخصي
                        </label>
                        <input
                          id="join-email"
                          type="email"
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="student@university.edu.tr"
                          className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43] transition-colors text-left"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="join-university"
                        className="block text-xs font-semibold text-[#11222C] mb-1.5"
                      >
                        الجامعة
                      </label>
                      <select
                        id="join-university"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43] transition-colors"
                      >
                        {UNIVERSITIES.map((u) => (
                          <option key={u.id} value={u.nameAr}>
                            {u.nameAr} — {u.nameTr}
                          </option>
                        ))}
                        <option value="جامعة أخرى في تركيا">
                          جامعة أخرى في تركيا
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="join-notes"
                        className="block text-xs font-semibold text-[#11222C] mb-1.5"
                      >
                        رسالة أو مقترح مختصر (اختياري)
                      </label>
                      <textarea
                        id="join-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="أخبرنا عن تخصصك أو النادي الذي تنتمي إليه أو كيف تود المساهمة..."
                        className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43] transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#991B1B]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors"
                    >
                      إرسال طلب المشاركة
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-xl text-[#11222C]">الحُلْم</p>
            <p className="mt-1 text-xs text-[#61727D]">
              مسار سفراء الحلم — <span dir="ltr" className="font-mono">Hayal Elçileri</span> · الجامعات التركية
            </p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-wrap gap-6 text-xs font-medium text-[#3E505B]">
            <a href="#identity" className="hover:text-[#165B43] transition-colors">
              الرؤية
            </a>
            <a href="#universities" className="hover:text-[#165B43] transition-colors">
              الجامعات
            </a>
            <a href="#campaigns" className="hover:text-[#165B43] transition-colors">
              الحملات
            </a>
            <a href="#summit" className="hover:text-[#165B43] transition-colors">
              الملتقى
            </a>
            <a href="#roadmap" className="hover:text-[#165B43] transition-colors">
              الخطة التنفيذية
            </a>
            <a href="#letter" className="hover:text-[#165B43] transition-colors">
              الرسالة الرسمية
            </a>
          </nav>

          <p className="text-xs text-[#61727D]">
            جميع الأرقام والميزانيات الواردة تقديرات تخطيطية أولية.
          </p>
        </div>
      </footer>
    </>
  );
}
