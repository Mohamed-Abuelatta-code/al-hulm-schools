import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  AMBASSADOR_CRITERIA,
  CAMPAIGNS,
  CLUB_ROLES,
  PARTICIPATION_MODES,
  SPECIALTY_TRACKS,
} from '../data/planData';
import { ResilientImage } from './ResilientImage';

const GROUP_PRESETS = [4, 5, 10, 20];

export function ClubAndCampaignsSection() {
  const [groupSize, setGroupSize] = useState<number>(10);
  const [sponsoredCount, setSponsoredCount] = useState<number>(1);
  const [activeSpecialtyId, setActiveSpecialtyId] = useState<string>(
    SPECIALTY_TRACKS[0].id
  );

  const monthlyTotal = sponsoredCount * 200;
  const sharePerStudent = monthlyTotal / groupSize;
  const activeSpecialty =
    SPECIALTY_TRACKS.find((s) => s.id === activeSpecialtyId) ?? SPECIALTY_TRACKS[0];

  return (
    <section id="campaigns" className="bg-white border-b border-[#DCE2DF] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Part A: Hayal Elçileri Club Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-20 border-b border-[#DCE2DF]">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              04. الهيكل التنظيمي داخل الجامعة
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11222C] leading-[1.3]">
              نادي سفراء الحلم
            </h2>
            <p dir="ltr" className="mt-1 text-sm font-mono text-[#61727D] text-right">
              Hayal Elçileri Kulübü
            </p>
            <p className="mt-4 text-sm sm:text-base leading-[1.85] text-[#3E505B]">
              الهدف ليس مجرد فعالية عابرة، بل فريق منظم من خمسة طلاب على الأقل في كل جامعة، يمتلك مهام واضحة واستمرارية تمكّنه من قيادة المبادرة وتوسيع أثرها للوصول إلى 50 سفيراً في الجامعات العشر.
            </p>

            {/* Ambassador Criteria */}
            <div className="mt-8 border border-[#DCE2DF] bg-[#F8F9F7] p-6">
              <h3 className="font-display font-semibold text-sm text-[#11222C] mb-4">
                شروط اختيار سفراء الحلم
              </h3>
              <ul className="space-y-2.5 text-sm text-[#3E505B]">
                {AMBASSADOR_CRITERIA.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-[#165B43] font-semibold" aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[#DCE2DF]">
              {CLUB_ROLES.map((item, idx) => (
                <div
                  key={item.role}
                  className="py-5 border-b border-[#DCE2DF] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#165B43] tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base text-[#11222C]">
                        {item.role}
                      </h3>
                      <p dir="ltr" className="text-xs font-mono text-[#61727D] text-right">
                        {item.titleTr}
                      </p>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-relaxed text-[#3E505B]">
                    {item.duty}
                  </p>
                </div>
              ))}
            </div>

            {/* 3 Modes of Participation */}
            <div className="mt-10">
              <h3 className="font-display font-semibold text-base text-[#11222C] mb-5">
                برنامج «طالب جامعي يرعى حلماً»: ثلاث طرق للمشاركة
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {PARTICIPATION_MODES.map((mode) => (
                  <div
                    key={mode.title}
                    className="border border-[#DCE2DF] bg-[#F8F9F7] p-5"
                  >
                    <h4 className="font-display font-bold text-base text-[#11222C]">
                      {mode.title}
                    </h4>
                    <p dir="ltr" className="text-xs font-mono text-[#61727D] text-right mt-0.5">
                      {mode.titleTr}
                    </p>
                    <p className="mt-3 text-xs leading-[1.8] text-[#3E505B]">
                      {mode.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#61727D]">
                <ShieldCheck className="w-4 h-4 text-[#165B43] shrink-0 mt-0.5" />
                <span>
                  ضابط مؤسسي: تبقى أي علاقة إرشاد أو تواصل فردي مع القاصرين ضمن ترتيبات مؤسسية معتمدة، وإشراف بالغين، وموافقة أولياء الأمور.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Part B: Marketing Campaigns */}
        <div className="pt-20">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-[#165B43] mb-2">
              05. التسويق داخل الحرم الجامعي
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#11222C] leading-[1.25]">
              أربع حملات تجمع بين البعد الإنساني والأكاديمي والقيادي
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3E505B]">
              تخاطب الحملات وعي الطالب الجامعي باعتباره شريكاً في التعليم وقيادة المبادرات، لا عبر الضغط العاطفي.
            </p>
          </div>

          {/* Campaigns 01, 02, 04 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {CAMPAIGNS.map((campaign) => (
              <article
                key={campaign.id}
                className="flex flex-col border border-[#DCE2DF] bg-[#F8F9F7]"
              >
                <div className="aspect-[16/10] border-b border-[#DCE2DF] overflow-hidden bg-[#EFF2F0]">
                  <ResilientImage
                    src={campaign.imageUrl}
                    alt={campaign.titleAr}
                    fallbackTitle={campaign.titleAr}
                    fallbackSubtitle={campaign.titleTr}
                    monogram={campaign.number}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[#61727D]">
                    <span className="font-mono font-semibold text-[#165B43] tabular-nums">
                      الحملة {campaign.number}
                    </span>
                    <span dir="ltr" className="font-mono truncate">
                      {campaign.titleTr}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display font-bold text-xl text-[#11222C]">
                    {campaign.titleAr}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#165B43] leading-relaxed">
                    {campaign.taglineAr}
                  </p>
                  <p className="mt-3 text-sm leading-[1.8] text-[#3E505B]">
                    {campaign.description}
                  </p>
                  <ul className="mt-5 pt-4 border-t border-[#DCE2DF] space-y-2 text-xs text-[#3E505B]">
                    {campaign.points.map((pt) => (
                      <li key={pt} className="flex items-baseline gap-2">
                        <span className="text-[#165B43]" aria-hidden="true">–</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Campaign 03: Interactive Specialty Showcase */}
          <div className="mt-14 border border-[#DCE2DF] bg-white p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EFF2F0]">
              <div>
                <p className="text-xs font-semibold text-[#165B43] mb-1">
                  الحملة 03 · مبادرة «تخصصي من أجل حلمه»
                </p>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#11222C]">
                  تخصصك يصنع أثراً
                </h3>
              </div>
              <p dir="ltr" className="text-xs font-mono text-[#61727D]">
                Bölümüm Bir Hayal İçin
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div className="flex flex-col divide-y divide-[#EFF2F0] border-t border-b border-[#EFF2F0]">
                  {SPECIALTY_TRACKS.map((track) => {
                    const isActive = track.id === activeSpecialtyId;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setActiveSpecialtyId(track.id)}
                        className={`text-right py-4 px-4 transition-colors flex items-center justify-between gap-4 ${
                          isActive
                            ? 'bg-[#EFF2F0] text-[#11222C]'
                            : 'bg-white text-[#3E505B] hover:bg-[#F8F9F7]'
                        }`}
                      >
                        <div>
                          <p className="font-display font-bold text-base">
                            {track.nameAr}
                          </p>
                          <p dir="ltr" className="text-xs font-mono text-[#61727D] text-right mt-0.5">
                            {track.nameTr}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-semibold whitespace-nowrap ${
                            isActive ? 'text-[#165B43]' : 'text-[#61727D]'
                          }`}
                        >
                          {track.accentLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-5 text-sm leading-[1.8] text-[#3E505B]">
                  {activeSpecialty.goal}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[260px] overflow-hidden border border-[#DCE2DF] bg-[#EFF2F0]">
                  <ResilientImage
                    key={activeSpecialty.id}
                    src={activeSpecialty.imageUrl}
                    alt={`${activeSpecialty.nameAr} — ${activeSpecialty.nameTr}`}
                    fallbackTitle={activeSpecialty.nameAr}
                    fallbackSubtitle={activeSpecialty.nameTr}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Shared Sponsorship Calculator */}
          <div className="mt-14 border border-[#DCE2DF] bg-[#F8F9F7] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-[#165B43] mb-2">
                  حاسبة المشاركة الجماعية التوضيحية
                </p>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#11222C]">
                  وزّع قيمة الكفالة العلمية على مجموعة من الطلاب
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3E505B]">
                  قيمة الكفالة العلمية الكاملة للطالب الواحد هي <strong className="font-mono text-[#11222C]">$200</strong> شهرياً. جرّب تغيير عدد المشاركين أو عدد الكفالات لمعاينة المساهمة التقديرية لكل طالب.
                </p>

                {/* Group Size Selector */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#11222C] mb-2.5">
                    <label htmlFor="group-size-slider">عدد الطلاب المشاركين في المجموعة</label>
                    <span className="font-mono text-sm text-[#165B43] tabular-nums">
                      {groupSize} {groupSize === 1 ? 'طالب' : groupSize === 2 ? 'طالبين' : 'طلاب'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {GROUP_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setGroupSize(preset)}
                        className={`px-3.5 py-2 text-xs font-semibold border transition-colors tabular-nums ${
                          groupSize === preset
                            ? 'bg-[#165B43] text-white border-[#165B43]'
                            : 'bg-white text-[#11222C] border-[#DCE2DF] hover:border-[#165B43]'
                        }`}
                      >
                        {preset} طلاب
                      </button>
                    ))}
                  </div>
                  <input
                    id="group-size-slider"
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={groupSize}
                    onChange={(e) => setGroupSize(Number(e.target.value))}
                    className="w-full accent-[#165B43] cursor-pointer"
                  />
                </div>

                {/* Sponsored Students Count */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#11222C] mb-2">
                    <label htmlFor="sponsored-count">عدد الكفالات العلمية (طلاب غزة)</label>
                    <span className="font-mono text-sm text-[#165B43] tabular-nums">
                      {sponsoredCount}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[1, 3, 5, 10].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSponsoredCount(num)}
                        className={`px-3.5 py-2 text-xs font-semibold border transition-colors tabular-nums ${
                          sponsoredCount === num
                            ? 'bg-[#11222C] text-white border-[#11222C]'
                            : 'bg-white text-[#11222C] border-[#DCE2DF] hover:border-[#11222C]'
                        }`}
                      >
                        {num === 1 ? 'طالب واحد' : `${num} طلاب`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#DCE2DF] p-6 sm:p-8">
                <div className="grid grid-cols-2 gap-6 pb-6 border-b border-[#EFF2F0]">
                  <div>
                    <p className="text-xs text-[#61727D]">المساهمة التقديرية لكل مشارك</p>
                    <p
                      dir="ltr"
                      className="mt-2 font-mono font-semibold text-3xl sm:text-4xl text-[#165B43] tabular-nums text-right"
                    >
                      ${sharePerStudent.toFixed(sharePerStudent % 1 === 0 ? 0 : 2)}
                    </p>
                    <p className="text-xs text-[#61727D] mt-1">شهرياً</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#61727D]">إجمالي الكفالات المحددة</p>
                    <p
                      dir="ltr"
                      className="mt-2 font-mono font-semibold text-3xl sm:text-4xl text-[#11222C] tabular-nums text-right"
                    >
                      ${monthlyTotal.toLocaleString('en-US')}
                    </p>
                    <p className="text-xs text-[#61727D] mt-1">شهرياً</p>
                  </div>
                </div>

                {/* Exact Reference Table from Document */}
                <div className="mt-6">
                  <p className="text-xs font-semibold text-[#11222C] mb-3">
                    أمثلة توزيع كفالة علمية واحدة ($200 شهرياً)
                  </p>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#DCE2DF] text-xs text-[#61727D]">
                        <th className="py-2 text-right font-medium">عدد المشاركين</th>
                        <th className="py-2 text-left font-medium">مساهمة كل مشارك</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFF2F0] tabular-nums">
                      {[
                        { count: '4 طلاب', share: '$50' },
                        { count: '5 طلاب', share: '$40' },
                        { count: '10 طلاب', share: '$20' },
                        { count: '20 طالباً', share: '$10' },
                      ].map((row) => (
                        <tr key={row.count}>
                          <td className="py-2.5 text-[#11222C]">{row.count}</td>
                          <td dir="ltr" className="py-2.5 text-left font-mono font-medium text-[#165B43]">
                            {row.share}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#61727D]">
                  هذه المبالغ أمثلة حسابية لتوزيع الكفالة وليست اشتراكات إلزامية. تتم جميع المساهمات حصراً من خلال الجهة المؤسسية المخولة باستقبالها.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
