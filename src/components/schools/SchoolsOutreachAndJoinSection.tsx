import { useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  PARENTS_LETTER_TEXT,
  PRINCIPAL_LETTER_TEXT,
  SCHOOLS_CLOSING_IMAGE,
} from '../../data/schoolsData';
import { ResilientImage } from '../ResilientImage';
import type { ProjectTrack } from '../Navbar';

interface SchoolsOutreachAndJoinSectionProps {
  onSwitchTrack: (track: ProjectTrack) => void;
}

export function SchoolsOutreachAndJoinSection({
  onSwitchTrack,
}: SchoolsOutreachAndJoinSectionProps) {
  const [letterTab, setLetterTab] = useState<'principal' | 'parents'>('principal');
  const [copied, setCopied] = useState(false);

  // Join Form State
  const [role, setRole] = useState('school');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [schoolType, setSchoolType] = useState('مدرسة عربية');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const activeText =
    letterTab === 'principal' ? PRINCIPAL_LETTER_TEXT : PARENTS_LETTER_TEXT;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = activeText;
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('يرجى إدخال الاسم الكامل (حرفان على الأقل).');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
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
    setSchoolName('');
    setNotes('');
    setError(null);
  };

  return (
    <>
      {/* Copyable Principal & Parents Outreach Letters */}
      <section
        id="schools-letter"
        className="bg-white border-b border-[#DCE2DF] py-20 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                11. رسائل التواصل المعتمدة
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C] leading-[1.3]">
                الرسالة الرسمية لمدير المدرسة ورسالة أولياء الأمور
              </h2>
              <p className="mt-4 text-sm leading-[1.85] text-[#3E505B]">
                أول خطوة عملية هي مخاطبة إدارات المدارس العشر بعرض واضح، يليها إشراك أولياء الأمور برسالة مستقلة تؤكد أن المبادرة برنامج كفالة علمية وتربوية مستمرة وليست حملة تبرعات عابرة.
              </p>

              <div className="mt-8 aspect-[16/10] overflow-hidden border border-[#DCE2DF] bg-[#0E1F2A]">
                <ResilientImage
                  src={SCHOOLS_CLOSING_IMAGE}
                  alt="لا نمنحهم المال فقط بل نساعدهم أن يروا المستقبل"
                  fallbackTitle="لا نمنحهم المال فقط... بل نساعدهم أن يروا المستقبل"
                  fallbackSubtitle="من هنا يبدأ الحلم... وبنا يستمر"
                  monogram="HAYAL"
                  tone="dark"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#DCE2DF] bg-[#F8F9F7]">
                <div className="px-6 py-4 border-b border-[#DCE2DF] bg-white flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="اختيار الرسالة"
                    className="inline-flex items-center gap-1 p-1 bg-[#EFF2F0]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={letterTab === 'principal'}
                      onClick={() => setLetterTab('principal')}
                      className={`px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        letterTab === 'principal'
                          ? 'bg-white text-[#11222C]'
                          : 'text-[#61727D] hover:text-[#11222C]'
                      }`}
                    >
                      رسالة مدير المدرسة
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={letterTab === 'parents'}
                      onClick={() => setLetterTab('parents')}
                      className={`px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        letterTab === 'parents'
                          ? 'bg-white text-[#11222C]'
                          : 'text-[#61727D] hover:text-[#11222C]'
                      }`}
                    >
                      رسالة أولياء الأمور
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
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
                        <span>نسخ الرسالة</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-6 sm:p-8 max-h-[460px] overflow-y-auto">
                  <pre className="font-sans text-sm leading-[1.95] text-[#11222C] whitespace-pre-wrap text-right">
                    {activeText}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join & School Partnership Form */}
      <section
        id="schools-join"
        className="bg-[#F8F9F7] border-b border-[#DCE2DF] py-20 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#165B43] mb-2">
                كن شريكاً في البداية
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
                أشرك مدرستك أو أسرتك في مشروع «الحُلْم»
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-[1.85] text-[#3E505B]">
                توصيتنا الأولى هي إنتاج العرض التقديمي الرسمي بالعربية والتركية للذهاب به إلى مديري المدارس العشر والحصول على الشراكات الأولية قبل إطلاق الحملة بين الطلاب.
              </p>

              <blockquote className="mt-10 pt-8 border-t border-[#DCE2DF]">
                <p className="font-display font-semibold text-xl sm:text-2xl text-[#11222C] leading-[1.5]">
                  «لا نمنحهم المال فقط... بل نساعدهم أن يروا المستقبل.»
                </p>
                <footer className="mt-3 text-xs text-[#61727D]">
                  من هنا يبدأ الحلم... وبنا يستمر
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
                        {role === 'school'
                          ? 'إدارة مدرسة'
                          : role === 'teacher'
                          ? 'معلماً أو مرشداً'
                          : role === 'parent'
                          ? 'ولي أمر'
                          : 'جهة شريكة أو متطوعاً'}
                      </strong>{' '}
                      ({schoolType}). ملاحظة: هذا النموذج تفاعلي للعرض داخل الصفحة ولا يرسل البيانات إلى خادم خارجي.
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
                          { id: 'school', label: 'إدارة مدرسة' },
                          { id: 'teacher', label: 'معلم / مرشد' },
                          { id: 'parent', label: 'ولي أمر' },
                          { id: 'partner', label: 'مؤسسة / شريك' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setRole(opt.id)}
                            className={`py-2.5 px-3 text-xs font-semibold border transition-colors whitespace-nowrap ${
                              role === opt.id
                                ? 'bg-[#165B43] text-white border-[#165B43]'
                                : 'bg-[#F8F9F7] text-[#3E505B] border-[#DCE2DF] hover:border-[#165B43]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="schools-name"
                          className="block text-xs font-semibold text-[#11222C] mb-1.5"
                        >
                          الاسم الكامل
                        </label>
                        <input
                          id="schools-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثال: سارة عبد الله"
                          className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43]"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="schools-email"
                          className="block text-xs font-semibold text-[#11222C] mb-1.5"
                        >
                          البريد الإلكتروني
                        </label>
                        <input
                          id="schools-email"
                          type="email"
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="info@school.edu.tr"
                          className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43] text-left"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="schools-org"
                          className="block text-xs font-semibold text-[#11222C] mb-1.5"
                        >
                          اسم المدرسة أو المؤسسة (اختياري)
                        </label>
                        <input
                          id="schools-org"
                          type="text"
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          placeholder="أدخل اسم المدرسة"
                          className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="schools-type"
                          className="block text-xs font-semibold text-[#11222C] mb-1.5"
                        >
                          نوع المدرسة
                        </label>
                        <select
                          id="schools-type"
                          value={schoolType}
                          onChange={(e) => setSchoolType(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43]"
                        >
                          <option value="مدرسة عربية">مدرسة عربية</option>
                          <option value="مدرسة تركية">مدرسة تركية</option>
                          <option value="مدرسة دولية">مدرسة دولية</option>
                          <option value="مؤسسة تعليمية أو جمعية">مؤسسة تعليمية أو جمعية</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="schools-notes"
                        className="block text-xs font-semibold text-[#11222C] mb-1.5"
                      >
                        ملاحظات أو مقترح مختصر (اختياري)
                      </label>
                      <textarea
                        id="schools-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="شاركنا استفسارك حول استضافة لقاء تعريفي أو تكوين فريق رفاق الحلم..."
                        className="w-full px-3.5 py-2.5 text-sm text-[#11222C] bg-[#F8F9F7] border border-[#DCE2DF] focus:bg-white focus:border-[#165B43] resize-none"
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
              مبادرة المدارس (8–12 سنة) — <span dir="ltr" className="font-mono">Hayal Projesi</span>
            </p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-wrap gap-6 text-xs font-medium text-[#3E505B]">
            <a href="#schools-model" className="hover:text-[#165B43] transition-colors">
              النموذج
            </a>
            <a href="#schools-companions" className="hover:text-[#165B43] transition-colors">
              رفاق الحلم
            </a>
            <a href="#schools-media" className="hover:text-[#165B43] transition-colors">
              الحملة والفيديو
            </a>
            <a href="#schools-roadmap" className="hover:text-[#165B43] transition-colors">
              الخطة التنفيذية
            </a>
            <button
              type="button"
              onClick={() => {
                onSwitchTrack('universities');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#165B43] font-semibold hover:underline"
            >
              الانتقال إلى مسار الجامعات
            </button>
          </nav>

          <p className="text-xs text-[#61727D]">
            جميع الأرقام والميزانيات الواردة تقديرات تخطيطية أولية.
          </p>
        </div>
      </footer>
    </>
  );
}
