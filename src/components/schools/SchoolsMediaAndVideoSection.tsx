import { useState } from 'react';
import {
  SAFEGUARD_PILLARS,
  SCHOOL_CAMPAIGN_STAGES,
  VIDEO_SCENES,
} from '../../data/schoolsData';
import { ResilientImage } from '../ResilientImage';

export function SchoolsMediaAndVideoSection() {
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const currentScene = VIDEO_SCENES[activeSceneIndex];

  return (
    <section id="schools-media" className="bg-[#0E1F2A] text-[#F1F5F4] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* 4 Phased Media Campaigns */}
        <div className="pb-16 border-b border-white/15">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#D4B875] mb-3">
              05. الحملة الإعلامية المتدرجة
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.25]">
              أربع مراحل إعلامية تنمو مع وعي الطفل والأسرة
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.85] text-white/75">
              لا نعتمد إعلاناً واحداً طوال المشروع، بل رسالة تتدرج من الحلم المشترك والتعارف إلى المشاركة الاختيارية واستدامة الأثر.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SCHOOL_CAMPAIGN_STAGES.map((stage) => (
              <article
                key={stage.id}
                className="border border-white/15 bg-[#152B39] flex flex-col"
              >
                <div className="aspect-[16/10] border-b border-white/15 overflow-hidden">
                  <ResilientImage
                    src={stage.imageUrl}
                    alt={stage.title}
                    fallbackTitle={stage.title}
                    fallbackSubtitle={`المرحلة ${stage.number}`}
                    monogram={stage.number}
                    tone="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#D4B875]">
                      الحملة {stage.number}
                    </p>
                    <h3 className="mt-2 font-display font-bold text-lg text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#D4B875]/95 leading-relaxed">
                      {stage.slogan}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 text-xs leading-[1.75] text-white/70">
                    {stage.purpose}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Official Video Script Viewer */}
        <div className="py-16 border-b border-white/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#D4B875] mb-2">
                نص الفيديو الرسمي للحملة (60–90 ثانية)
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                استعرض مشاهد الفيديو التعريفي بالعربية والتركية
              </h3>
            </div>
            <p className="text-xs text-white/65">
              نسختان مقترحتان: نسخة عربية ونسخة تركية للمدارس والأسر
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 flex flex-col divide-y divide-white/10 border border-white/15 bg-[#152B39]">
              {VIDEO_SCENES.map((item, idx) => {
                const isActive = idx === activeSceneIndex;
                return (
                  <button
                    key={item.scene}
                    type="button"
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`text-right px-5 py-4 transition-colors flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-white text-[#0E1F2A]'
                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="font-display font-semibold text-sm">
                      {item.scene}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#165B43]' : 'text-[#D4B875]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 border border-white/15 bg-[#152B39] p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <p className="text-xs font-mono text-[#D4B875]">
                  {currentScene.scene} · 0{activeSceneIndex + 1} / 0{VIDEO_SCENES.length}
                </p>
                <div>
                  <h4 className="text-xs font-semibold text-white/60 mb-2">
                    الوصف البصري
                  </h4>
                  <p className="text-base sm:text-lg leading-[1.85] text-white">
                    {currentScene.visual}
                  </p>
                </div>
                {currentScene.voiceover && (
                  <div className="pt-5 border-t border-white/10">
                    <h4 className="text-xs font-semibold text-[#D4B875] mb-2">
                      التعليق الصوتي
                    </h4>
                    <p className="text-sm sm:text-base leading-[1.9] text-white/85">
                      «{currentScene.voiceover}»
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeSceneIndex === 0}
                  onClick={() => setActiveSceneIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 text-xs font-semibold border border-white/20 text-white hover:bg-white/10 disabled:opacity-35 transition-colors"
                >
                  المشهد السابق
                </button>
                <button
                  type="button"
                  disabled={activeSceneIndex === VIDEO_SCENES.length - 1}
                  onClick={() =>
                    setActiveSceneIndex((i) => Math.min(VIDEO_SCENES.length - 1, i + 1))
                  }
                  className="px-4 py-2 text-xs font-semibold bg-white text-[#0E1F2A] hover:bg-white/90 disabled:opacity-35 transition-colors"
                >
                  المشهد التالي
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Child Protection, Transparency & Legal Compliance */}
        <div className="pt-16">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#D4B875] mb-2">
              06. الحوكمة وحماية الأطفال والامتثال القانوني
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              أربعة أعمدة لضمان كرامة الأطفال والشفافية الكاملة
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              سياسة مكتوبة وملزمة قبل إطلاق أي نشاط أو استقبال مساهمات، تشمل الالتزام بالقانون التركي لحماية البيانات الشخصية KVKK.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAFEGUARD_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border border-white/15 bg-[#152B39] p-6 sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/10">
                  <h4 className="font-display font-bold text-lg text-white">
                    {pillar.title}
                  </h4>
                  <span className="font-mono text-xs text-[#D4B875] tabular-nums">
                    {pillar.number}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/80">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-baseline gap-2.5">
                      <span className="text-[#D4B875]" aria-hidden="true">–</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
