import { useMemo, useState } from 'react';
import { ArrowUpLeft, MapPin, X } from 'lucide-react';
import { UNIVERSITIES, type UniversityItem } from '../data/planData';
import { ResilientImage } from './ResilientImage';

type PhaseFilter = 'all' | 1 | 2 | 3;
type SideFilter = 'all' | 'european' | 'asian';

const PHASE_LABELS: Record<PhaseFilter, string> = {
  all: 'الكل (10)',
  1: 'الانطلاق الأول (3)',
  2: 'المرحلة الثانية (3)',
  3: 'المرحلة الثالثة (4)',
};

const SIDE_LABELS: Record<SideFilter, string> = {
  all: 'كل المناطق',
  european: 'الجانب الأوروبي',
  asian: 'الجانب الآسيوي',
};

const PHASE_TEXT: Record<1 | 2 | 3, string> = {
  1: 'مجموعة الانطلاق الأولى',
  2: 'المرحلة الثانية',
  3: 'المرحلة الثالثة',
};

export function UniversitiesSection() {
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('all');
  const [sideFilter, setSideFilter] = useState<SideFilter>('all');
  const [selectedUniversity, setSelectedUniversity] = useState<UniversityItem | null>(
    null
  );

  const filtered = useMemo(() => {
    return UNIVERSITIES.filter((u) => {
      const matchPhase = phaseFilter === 'all' || u.phase === phaseFilter;
      const matchSide =
        sideFilter === 'all' || u.side === sideFilter || u.side === 'both';
      return matchPhase && matchSide;
    });
  }, [phaseFilter, sideFilter]);

  return (
    <section
      id="universities"
      className="bg-[#F8F9F7] border-b border-[#DCE2DF] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE2DF]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              03. خريطة الانطلاق في إسطنبول
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
              الجامعات العشر المقترحة للشراكة
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3E505B]">
              نبدأ بنموذج تأسيسي من ثلاث جامعات ذات بيئة نشطة للأندية الطلابية والمسؤولية الاجتماعية، ثم نتوسع على مرحلتين لتشمل عشر جامعات في إسطنبول.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-[#61727D] max-w-xs border border-[#DCE2DF] bg-white p-4">
            تنويه: هذه قائمة استهداف أولية وليست شراكات مؤكدة. يتطلب دخول الحرم تواصلاً رسمياً مع إدارات الجامعات واعتماد الإجراءات المطلوبة.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="تصفية حسب مرحلة الانطلاق"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFF2F0] w-fit"
          >
            {([
              'all',
              1,
              2,
              3,
            ] as PhaseFilter[]).map((phase) => (
              <button
                key={String(phase)}
                type="button"
                role="tab"
                aria-selected={phaseFilter === phase}
                onClick={() => setPhaseFilter(phase)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  phaseFilter === phase
                    ? 'bg-white text-[#11222C]'
                    : 'text-[#61727D] hover:text-[#11222C]'
                }`}
              >
                {PHASE_LABELS[phase]}
              </button>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="تصفية حسب الموقع الجغرافي"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFF2F0] w-fit"
          >
            {(['all', 'european', 'asian'] as SideFilter[]).map((side) => (
              <button
                key={side}
                type="button"
                role="tab"
                aria-selected={sideFilter === side}
                onClick={() => setSideFilter(side)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  sideFilter === side
                    ? 'bg-white text-[#11222C]'
                    : 'text-[#61727D] hover:text-[#11222C]'
                }`}
              >
                {SIDE_LABELS[side]}
              </button>
            ))}
          </div>
        </div>

        {/* Universities Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 border border-[#DCE2DF] bg-white p-10 text-center text-sm text-[#61727D]">
            لا توجد جامعات مطابقة للخيارات المحددة. اختر «الكل» لإظهار القائمة كاملة.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((uni) => (
              <article
                key={uni.id}
                className="group flex flex-col bg-white border border-[#DCE2DF] hover:border-[#165B43]/50 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[#DCE2DF] bg-[#EFF2F0]">
                  <ResilientImage
                    src={uni.imageUrl}
                    alt={`${uni.nameAr} — ${uni.nameTr}`}
                    fallbackTitle={uni.nameAr}
                    fallbackSubtitle={uni.nameTr}
                    monogram={uni.monogram}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#61727D]">
                      <span className={uni.phase === 1 ? 'text-[#165B43] font-semibold' : ''}>
                        {String(uni.id).padStart(2, '0')} · {PHASE_TEXT[uni.phase]}
                      </span>
                      <span className="truncate">{uni.district}</span>
                    </div>

                    <h3 className="mt-3 font-display font-bold text-lg text-[#11222C]">
                      {uni.nameAr}
                    </h3>
                    <p dir="ltr" className="text-xs font-mono text-[#61727D] text-right mt-0.5">
                      {uni.nameTr}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#3E505B]">
                      {uni.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EFF2F0] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#61727D] truncate">
                      {uni.clubsCount ?? 'تواصل استكشافي'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedUniversity(uni)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#165B43] hover:text-[#104633] whitespace-nowrap shrink-0 py-1"
                    >
                      <span>التفاصيل</span>
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 text-xs text-[#61727D] leading-relaxed max-w-4xl">
          ملاحظة منهجية: الجامعات الأربع التي لم تظهر لها في المصادر المفتوحة تفاصيل عدد الأندية هنا (إسطنبول، مرمرة، يلدز التقنية، إسطنبول ميديبول) تظل مرشحة للتواصل الاستكشافي ضمن المرحلة الثالثة، ولا يعني الترتيب تفضيلاً أكاديمياً أو موافقة مسبقة.
        </p>
      </div>

      {/* Accessible University Detail Modal */}
      {selectedUniversity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="uni-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1F2A]/60 backdrop-blur-[2px]"
          onClick={() => setSelectedUniversity(null)}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#DCE2DF] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] relative border-b border-[#DCE2DF] bg-[#EFF2F0]">
              <ResilientImage
                key={selectedUniversity.id}
                src={selectedUniversity.imageUrl}
                alt={selectedUniversity.nameAr}
                fallbackTitle={selectedUniversity.nameAr}
                fallbackSubtitle={selectedUniversity.nameTr}
                monogram={selectedUniversity.monogram}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedUniversity(null)}
                aria-label="إغلاق نافذة التفاصيل"
                className="absolute top-3 left-3 w-10 h-10 bg-white/95 border border-[#DCE2DF] flex items-center justify-center text-[#11222C] hover:bg-[#EFF2F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#61727D]">
                <span className="font-semibold text-[#165B43]">
                  {PHASE_TEXT[selectedUniversity.phase]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedUniversity.district}
                </span>
              </div>

              <h3
                id="uni-dialog-title"
                className="mt-2 font-display font-bold text-2xl text-[#11222C]"
              >
                {selectedUniversity.nameAr}
              </h3>
              <p dir="ltr" className="text-sm font-mono text-[#61727D] text-right mt-0.5">
                {selectedUniversity.nameTr}
              </p>

              <p className="mt-5 text-sm sm:text-base leading-[1.85] text-[#3E505B]">
                {selectedUniversity.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#EFF2F0]">
                <h4 className="text-xs font-semibold text-[#11222C] mb-3">
                  نقاط الدخول المقترحة للتواصل
                </h4>
                <ul className="space-y-2 text-sm text-[#3E505B]">
                  {selectedUniversity.entryPoints.map((point) => (
                    <li key={point} className="flex items-baseline gap-2.5">
                      <span className="text-[#165B43] font-semibold" aria-hidden="true">
                        –
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {!selectedUniversity.hasPublishedClubData && (
                <p className="mt-5 text-xs text-[#61727D] bg-[#F8F9F7] border border-[#DCE2DF] p-3.5 leading-relaxed">
                  هذه الجامعة ضمن مسار التواصل الاستكشافي لتحديد الأندية الطلابية الأنسب والإجراءات الرسمية المطلوبة مع العمادة.
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#EFF2F0]">
                <a
                  href="#join"
                  onClick={() => setSelectedUniversity(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors"
                >
                  سجّل اهتمامك بهذه الجامعة
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedUniversity(null)}
                  className="text-sm font-medium text-[#61727D] hover:text-[#11222C] py-2"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
