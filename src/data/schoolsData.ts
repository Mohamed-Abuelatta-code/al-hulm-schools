export interface SchoolEventItem {
  id: string;
  number: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface CampaignStageItem {
  id: string;
  number: string;
  title: string;
  slogan: string;
  purpose: string;
  imageUrl: string;
}

export interface SchoolBudgetItem {
  id: string;
  label: string;
  amount: number;
  sharePercent: number;
}

export const SCHOOLS_HERO_IMAGE =
  'https://images.openai.com/static-rsc-4/BFRoSac3FvNF9HspTtelKKtB15UwoLuOtcE0W8K9NE3jY-7DWk7EuzdP3smOlLCfKALsuQMKDIZ0g_kucBdGtwuJaX2ROAW9cXZz7NZCNFPf2XdSkjaS2uzlmvlpXVOuQpMcbYQGzoourRKsW7KtxDHX3Li8GuvQayfibQYHOU_fbk8tX4S_zTL1EyPbMGZh?purpose=fullsize';

export const SCHOOLS_SPONSORSHIP_IMAGE =
  'https://images.openai.com/static-rsc-4/z_NFO9dYQjBbzs6RJLCuaiZ4vOkyoT2o6bmo3wpehasmDIAmz654vambuVu4WsaqkwTTgw480ps6hdA9TiSO0d41Yc2-nOgFy9it6zsRt9-2oFvU3zWlvGfJaEWoNYb75yOswsn5bDaslAKu1p-4Bc6VDVigZKlic-b188ufK58Q7VFR6NEP_PibgrWL18OI?purpose=fullsize';

export const SCHOOLS_LETTERS_IMAGE =
  'https://images.openai.com/static-rsc-4/QLn34WExOZ74hdVIxJ3Z05mxDFpw6iAFp6JNNrKr7i5VLSUdhHh3zIe7wwhAnV9AZJoEbxKftNHz4JceVKOE7qTjGzhMBjebIIeHbKPOW4G52F742yaTU48GlzQKewD272TxREMx11uMxyYQ5EVJhCDZSwWNBz36ARbOSbOVefNu5wLlgbV-NTPz0WAP-fPr?purpose=fullsize';

export const SCHOOLS_ARABIC_IMAGE =
  'https://images.openai.com/static-rsc-4/aJ2CQE_PvEYYGHjWq9VBphI8p-T3NoL4o4t4wmUkUU19UoEvmGrSLDE-4ORm3u-BHa8LrgZtp2gv3H5b8dULCkB9ML1Nyx0LgLHkQ2TphvnjTgIV-KDHhBO5S8eIjOe3GmX-5s0J2NI243Zxe0zoHPnO7Z3sQ_AvWTmm3apRP8giPooLoHwqof91Xhex9IrD?purpose=fullsize';

export const SCHOOLS_TURKISH_IMAGE =
  'https://images.openai.com/static-rsc-4/KDDLDnqlpjB-b7WeyiTx-KRDNG7FhYg02TIh_RIJpGez9SYRHR8SaCSmtI_JAW9soSc4R4Dp-4_TnwBEsQXd2ilfxdfDNoU084yU-EkgLImf_C7IGVNhWiHqTKpd00zKlgEWbLd3jMNI4jzWUS-qYgAe24gW52mSDonyK2sqiicm7rEoHRjSd-E7Ais-vmEu?purpose=fullsize';

export const SCHOOLS_CLOSING_IMAGE =
  'https://images.openai.com/static-rsc-4/Q5gbYA9ysLiAvmr_ETkPtA7QhyN2TEdVG5bPAZzwsw1lR1syZetlkvK7xH2HA4Sk-fsL0cZt_cHf86HWRntamM4y8m3z-ZcWkF3VEMt8jzrrmGbQKFCM0-tfBYGOvTSFEWJR6fIRMZBeTcQXQRfUJUYinaj0hvrboTHzBBb3b-k4V3sD7fqe6PfpBs9Wj0pS?purpose=fullsize';

export const SCHOOLS_PILOT_METRICS = [
  { value: '10', unit: 'مدارس', label: '5 مدارس عربية + 5 مدارس تركية' },
  { value: '500', unit: 'طالب', label: 'الطلاب المشاركون (8–12 سنة)' },
  { value: '400', unit: 'ولي أمر', label: 'الأسر التي تصلها رسالة المشروع' },
  { value: '30', unit: 'فريقاً', label: 'فرق رفاق الحلم المدرسية' },
  { value: '30', unit: 'كفالة', label: 'الكفالات العلمية المستهدفة' },
  { value: '$6,000', unit: 'شهرياً', label: 'قيمة الكفالات الشهرية (30 × $200)' },
];

export const SCHOOLS_OBJECTIVES = [
  'توفير كفالات علمية مستمرة لطلاب غزة.',
  'تنمية روح الأخوة والتكافل لدى أطفال تركيا.',
  'بناء جسور تواصل بين الطلاب العرب والأتراك وطلاب غزة.',
  'تعريف الأطفال بقيمة العلم ودوره في بناء المجتمعات.',
  'تحويل المدارس إلى بيئات حاضنة للمبادرات الإنسانية.',
  'إنشاء نموذج قابل للتوسع يشمل عشرات المدارس ثم مئاتها.',
];

export const SCHOOLS_VALUES = [
  { number: '01', name: 'العلم', description: 'التعليم حق وأمل ومستقبل.' },
  { number: '02', name: 'الأخوة', description: 'نتعرف ونتواصل ونتشارك.' },
  { number: '03', name: 'التكافل', description: 'نساعد بحسب استطاعتنا.' },
  { number: '04', name: 'الشراكة', description: 'نحقق الأحلام معاً.' },
  { number: '05', name: 'الأمل', description: 'نستثمر في الإنسان ومستقبله.' },
];

export const SCHOOLS_AUDIENCES = [
  { group: 'الطلاب 8–12 سنة', role: 'المشاركة والتواصل وتكوين فرق الحلم' },
  { group: 'أولياء الأمور', role: 'الموافقة والمساهمة المالية الاختيارية' },
  { group: 'إدارات المدارس', role: 'احتضان المبادرة وتنظيم أنشطتها' },
  { group: 'المعلمون والمرشدون', role: 'الإشراف التربوي على التواصل والفعاليات' },
  { group: 'المؤسسات والجمعيات', role: 'إدارة الكفالات والتحقق المالي والتعليمي' },
  { group: 'طلاب غزة', role: 'أصحاب الأحلام والمستفيدون من الكفالة' },
];

export const SCHOOLS_WORKFLOW_STEPS = [
  'استقبال المؤسسة لملفات الطلاب المرشحين للكفالة في غزة.',
  'التحقق من الاحتياج التعليمي والاجتماعي والوثائق المتاحة.',
  'إعداد ملف تعريفي آمن لكل طالب برمز تعريفي بدلاً من نشر بياناته الشخصية.',
  'عرض الملف على المدرسة أو فريق رفاق الحلم.',
  'اختيار أولياء الأمور المشاركة المالية بصورة اختيارية.',
  'جمع المساهمات وتحويلها عبر قنوات مالية نظامية وموثوقة.',
  'تقديم تقارير دورية لأولياء الأمور عن وصول الأموال واستخدامها.',
  'مشاركة الطلاب بتحديثات تربوية وإنسانية عن رحلة صاحب الحلم.',
];

export const RELATIONSHIP_MODEL = [
  { turkey: 'يعرف حلم صديقه', gaza: 'يشارك حلمه' },
  { turkey: 'يرسل رسالة تشجيع', gaza: 'يرسل رسالة شكر' },
  { turkey: 'يتعرف على اهتماماته', gaza: 'يتعرف على اهتماماته' },
  { turkey: 'يشاركه الأنشطة التعليمية', gaza: 'يشارك بما تسمح به ظروفه' },
  { turkey: 'يتابع رحلته الدراسية', gaza: 'يشارك إنجازاته' },
];

export const MONTHLY_CURRICULUM = [
  { month: 'الأول', number: '01', title: 'لنتعارف', activity: 'بطاقة التعارف والأحلام' },
  { month: 'الثاني', number: '02', title: 'أحب العلم', activity: 'تبادل رسالة عن المادة المفضلة' },
  { month: 'الثالث', number: '03', title: 'ماذا أريد أن أصبح؟', activity: 'رسومات ومشاريع مستقبلية' },
  { month: 'الرابع', number: '04', title: 'كتاب أحببته', activity: 'مشاركة ترشيحات الكتب' },
  { month: 'الخامس', number: '05', title: 'موهبتي', activity: 'عرض المواهب والهوايات' },
  { month: 'السادس', number: '06', title: 'أحلامنا تكبر', activity: 'تقرير مشترك عن الإنجازات' },
];

export const SAMPLE_FRIEND_LETTER_AR = `صديقي العزيز،

اسمي عمر، عمري عشر سنوات، أحب العلوم وأحلم أن أصبح طبيباً. عرفت أنك تحلم أيضاً أن تصبح طبيباً.

أتمنى لك النجاح، وأرجو أن نستمر معاً في طريق العلم.`;

export const SAMPLE_FRIEND_LETTER_TR = `Gazze'deki Sevgili Arkadaşım,

Benim adım Ömer. On yaşındayım. Fen bilimlerini seviyorum ve doktor olmak istiyorum. Senin de doktor olmayı hayal ettiğini öğrendim.

Sana başarılar diliyorum. Umarım eğitim yolculuğumuzda birbirimize destek oluruz.`;

export const STUDENT_JOURNEY_STEPS = [
  { step: '01', title: 'التعرف على الفكرة', detail: 'لقاء مدرسي مدته 15–20 دقيقة عن أحلام الأطفال والتعليم.' },
  { step: '02', title: 'اكتشاف الحلم المشترك', detail: 'نشاط يرسم فيه الطفل حلمه المهني، ويتعرف على أحلام أطفال غزة.' },
  { step: '03', title: 'التعارف', detail: 'تقديم نموذج آمن للتعرف على أحد الطلاب المشاركين في غزة.' },
  { step: '04', title: 'تكوين الفريق', detail: 'تكوين مجموعة من الأصدقاء تحت اسم رفاق الحلم.' },
  { step: '05', title: 'إشراك الأسرة', detail: 'إرسال رسالة تعريفية إلى ولي الأمر لشرح المشروع وإتاحة المشاركة الاختيارية.' },
  { step: '06', title: 'استمرار العلاقة', detail: 'المشاركة في الأنشطة والرسائل ومتابعة التقدم التعليمي.' },
];

export const SCHOOL_EVENTS: SchoolEventItem[] = [
  {
    id: 'dream-wall',
    number: '01',
    title: 'جدار الأحلام',
    description: 'لوحة كبيرة يكتب عليها الطلاب: ماذا أريد أن أصبح عندما أكبر؟',
    imageUrl:
      'https://images.openai.com/static-rsc-4/zaDRVEiLQYlZl_5BYiQIwjRn8bYA67uuKBNPcOAp9s6GX6GkBhjob-9StpJQU7lIr5rRPNoPqYA2yBrQoiJ1eyp-GaomNu2DN3gC8WZLqPN5lEfvNwJqFHx0O8-YPJLQixbaEyB84O_dF_186nB_Ui4Tbs-ebQcPy9fAhNfpKYWD-M6zhsNFZSWILPoGVB-i?purpose=fullsize',
  },
  {
    id: 'letter-friend',
    number: '02',
    title: 'رسالة لصديق',
    description: 'ركن مخصص لكتابة رسائل تشجيع وأخوة إلى طلاب غزة بإشراف المدرسة.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/833bXeKYdgT-qVqThJGhIhOsZi4hBwCCEtNcYmPZ_sqfdlNB9l-02xn-EOd7FG_BNc0LzwopKxXP6oGV4wI4kVpvNHY8kJ7flr_76jQNHLyvZ1IKwOWkHdNCEfjFjPzuWr2SEl56eoJtPS8mTYqoYJ8L04DC76m9cAPdM4yJT4rplXFxv8cW7PoVmI3nBcmI?purpose=fullsize',
  },
  {
    id: 'dreamers-gallery',
    number: '03',
    title: 'معرض أصحاب الأحلام',
    description: 'عرض أحلام الطلاب ومشاريعهم ورسوماتهم أمام مجتمع المدرسة.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/MLGyCNJOHeKOkNkmt0nkcJwlYaE6canpuklFJFhkbH1f7rPJbUn3PACAIjJ3ozh0bNU7vksepybeGMODxabmF2L20UWx0V1lque12zBFvpfF8bbW58eoa5RGvnJ5lgLfnecnNSNpH7KPojjWJTE2VDLIit_GpEKxMinwScc5Y38LbzIsN2lbgQJ0kwAGamCS?purpose=fullsize',
  },
  {
    id: 'dream-meeting',
    number: '04',
    title: 'لقاء الحلم',
    description: 'عرض قصير يعرّف الأطفال بتجربة وطموح طالب في غزة.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/rRimwpa52iKWP4uE9SElv-qBvAj2astsv-DCWuzzrjCDBAGJv1aDlGWLookZCDAp0wSr38tohW0WHBOXJ7N4x9ASCSNpu6rG7MOCGpok1_Ku17x4kWR3RqmJYz7M8zSQY2wi4PNCKcyKS5YkqPJHvT-omJdk8takessmUFlOLubYHTR7icbQE4cTgJuzL2Ik?purpose=fullsize',
  },
  {
    id: 'dream-day',
    number: '05',
    title: 'يوم الحلم',
    description: 'فعالية ختامية يحضرها الطلاب وأولياء الأمور وإدارة المدرسة.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/idaBFGqgARo4l4pBPo8ZOBbZW4x43dUhhymKRQ0_TPgjXWbDLrZjupmCF9q8-UIEBG6Yewaow5-BlZ0EJp9g2mQLttL1jpnRJRhlwR4Q9gcqogLGYm-TwfZfbUlJ3sd5lh6KbBp02mQB_5aNSTjfvFCc9C5Kk48YDCARR9mlCVPZLVKPg6n-mYHOWirFPe6n?purpose=fullsize',
  },
];

export const SCHOOL_BRIEF_CONTENTS = [
  'التعريف بمشروع الحلم',
  'الرؤية والرسالة',
  'الفوائد التربوية للطلاب',
  'طبيعة العلاقة مع طلاب غزة',
  'آلية المشاركة المالية الاختيارية',
  'ضوابط حماية الأطفال والخصوصية',
  'برنامج الأنشطة المقترح خلال العام الدراسي',
];

export const SCHOOL_CAMPAIGN_STAGES: CampaignStageItem[] = [
  {
    id: 'stage-1',
    number: '01',
    title: 'لكل طفل حلم',
    slogan: '«ماذا تريد أن تصبح عندما تكبر؟»',
    purpose: 'إثارة التفكير والتعارف مع فكرة المشروع، دون الحديث عن المبالغ المالية.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/Q4PYnGH_Jo6UL15U7WRKR_ahJYMnwppu8FHo6O8cuzm3qugySv4S4uokPuOUABoNT5LruhJ8dFQFjb1GgdHngyd00hDdSHWwTI9tvBKcWGiPc12kLUi8NwSzpmD983Dt1wmpJOBubuKHQJPq8MpLmGq13Rc2wkSAPQle6v1yvVkti6J6gAzMHh70wv69nLIm?purpose=fullsize',
  },
  {
    id: 'stage-2',
    number: '02',
    title: 'هناك من يحلم مثلك',
    slogan: '«في غزة طفل يحلم أن يصبح مثلك... كن رفيق حلمه»',
    purpose: 'الانتقال من التعريف العام إلى بناء العلاقة الإنسانية والأخوية.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/IigAICgQY-L1EnNM6bDgU2VyI95_jnI-xub4OSTBy-rFNvR-pEus1MzSQsl9dyD5YZWi9GpojnlqpoXOUar5jQ3TwMXvb_OjgOkupZO2tgPgE3RjeRJNi12e7RWC16cI5sfoZtPQ8wEiH5neac0_NukPyUPiOdJxAadjdFNCh2NZYQdVyymer4ZmJNq6Kqbx?purpose=fullsize',
  },
  {
    id: 'stage-3',
    number: '03',
    title: 'معاً نحقق الحلم',
    slogan: '«قد لا تستطيع تحقيق حلمه وحدك، لكنك تستطيع أن تشارك صديقاً أو اثنين»',
    purpose: 'شرح الكفالة العلمية للأسر وفتح باب المشاركة المالية الاختيارية.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/NJMs1JEZ9l_NrY6p79gZEoOrTjz0LT7MtMGv5fhkjARLIUXkfgsebj5qKUMDmjDeL_qcVbMS3ojEO9cU00TAX90Kmhr_HKsP-6R6mNOSJrW7aSbIMC4NToGmFo48tabznm1hDFJj75sMnFX-war4TwNcGLqAuScw1SiA9ifNYYY9L5TbRR-a7Y5FNf_-bPeh?purpose=fullsize',
  },
  {
    id: 'stage-4',
    number: '04',
    title: 'رحلة حلم مستمرة',
    slogan: '«اليوم نسانده في التعليم... وغداً نراه يحقق حلمه»',
    purpose: 'الحفاظ على استمرارية الكفالة وإظهار الأثر التربوي والإنساني الحقيقي.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/-B-2EdZY-bODVWmpEmxmaYgqbhEIs8tv4_jcTyYTGPvcVMFmomq_R-PYYcSHGjARFEVSteAnF-JgEw3x0HtTnQmWTOHzcdIlX_UYNC3rjkTlfHASTm0Lb-O-0KoK2UTj9Ps3PenZhSVDxu6vCK5aQrt41N3GyoWEAuba1N0OVgWfGNpUtj7HyeTwNwGqg3Y_?purpose=fullsize',
  },
];

export const VIDEO_SCENES = [
  {
    scene: 'المشهد الأول',
    visual: 'طفل في مدرسة بتركيا يكتب في دفتره: «ماذا أريد أن أصبح عندما أكبر؟» ثم يقول: «أحلم أن أصبح طبيباً».',
  },
  {
    scene: 'المشهد الثاني',
    visual: 'طفل آخر يكتب: «أحلم أن أصبح مهندساً».',
  },
  {
    scene: 'المشهد الثالث',
    visual: 'صورة رمزية لطالب من غزة يكتب حلمه: «أحلم أن أواصل تعليمي، وأن أصبح طبيباً أو مهندساً أو معلماً، وأن أكون نافعاً لأهلي وبلدي».',
    voiceover: 'في كل مكان من العالم، هناك طفل يحمل حلماً. لكن بعض الأطفال يحتاجون إلى من يساعدهم كي يستمروا في طريق العلم. في غزة، هناك أطفال يحبون الحياة والعلم، ويحلمون بمستقبل يستطيعون فيه خدمة مجتمعهم.',
  },
  {
    scene: 'المشهد الرابع',
    visual: 'طلاب في تركيا يكتبون رسائل، ويرسمون أحلامهم، ويشاركون في أنشطة مدرسية.',
    voiceover: 'من هنا جاءت فكرة مشروع الحلم. أن نكون أصدقاء، وأن نتشارك الأحلام، وأن نساعد بعضنا على مواصلة الطريق.',
  },
  {
    scene: 'المشهد الخامس والأخير',
    visual: 'تظهر عبارة: 200 دولار شهرياً = كفالة علمية لطالب واحد. ويمكن أن يتشارك طالبان أو ثلاثة أو أكثر في هذه الكفالة.',
    voiceover: 'مشروع الحلم — حلمك ليس وحدك... نحن معك. من طالب إلى طالب... نصنع المستقبل معاً.',
  },
];

export const SAFEGUARD_PILLARS = [
  {
    number: '01',
    title: 'حماية الطلاب',
    points: [
      'الحصول على موافقة أولياء الأمور والمدارس.',
      'عدم نشر الصور والأسماء والبيانات الشخصية دون موافقات صريحة.',
      'منع التواصل الشخصي غير المشرف بين الأطفال.',
      'عدم تصوير معاناة الطلاب في غزة بطريقة تمس كرامتهم.',
      'عدم استخدام الشعور بالذنب أو الضغط العاطفي لحث الأطفال.',
    ],
  },
  {
    number: '02',
    title: 'حماية المستفيدين',
    points: [
      'اختيار الطلاب بناءً على الاحتياج الفعلي.',
      'عدم اشتراط مشاركة الطالب في التصوير أو المقابلات للحصول على الكفالة.',
      'احترام رغبة الطالب وأسرته في التواصل أو عدمه.',
      'عدم تقديم وعود لا تستطيع المؤسسة ضمانها.',
    ],
  },
  {
    number: '03',
    title: 'الشفافية المالية',
    points: [
      'وجود حسابات وسجلات مالية منفصلة للمشروع.',
      'إصدار إيصالات رسمية للمساهمات.',
      'توثيق وصول الكفالات وصرفها.',
      'إجراء مراجعة مالية دورية.',
      'اعتماد سياسة واضحة للتعامل مع توقف التبرعات.',
    ],
  },
  {
    number: '04',
    title: 'الامتثال القانوني في تركيا (KVKK)',
    points: [
      'مراجعة الوضع القانوني للجهة المنظمة قبل بدء جمع المساهمات.',
      'الحصول على التصاريح اللازمة لجمع التبرعات والتحويلات.',
      'التحقق من متطلبات حماية بيانات الأطفال وفق قانون KVKK التركي.',
      'موافقة المدرسة التربوية لا تغني عن الاعتماد القانوني لجمع الأموال.',
    ],
  },
];

export const SCHOOLS_ROADMAP = [
  {
    id: 'w1-2',
    range: 'الأسبوع 1–2',
    title: 'التأسيس',
    tasks: [
      'تشكيل فريق المشروع.',
      'اعتماد الاسم والهوية البصرية.',
      'تحديد الطلاب المرشحين في غزة.',
      'إعداد الملفات التعريفية الآمنة.',
      'تجهيز العرض التقديمي والمطويات.',
      'وضع إجراءات الحماية والحوكمة.',
    ],
  },
  {
    id: 'w3-4',
    range: 'الأسبوع 3–4',
    title: 'بناء الشراكات',
    tasks: [
      'التواصل مع 15–20 مدرسة مرشحة.',
      'عقد لقاءات مع الإدارات المدرسية.',
      'اختيار 10 مدارس (5 عربية + 5 تركية).',
      'توقيع مذكرات التفاهم.',
      'تحديد منسق معتمد لكل مدرسة.',
    ],
  },
  {
    id: 'w5-6',
    range: 'الأسبوع 5–6',
    title: 'إطلاق الحملة',
    tasks: [
      'تنظيم لقاءات تعريفية للطلاب.',
      'إقامة فعالية جدار الأحلام.',
      'توزيع البطاقات التعريفية.',
      'إطلاق فيديو المشروع التعريفي.',
      'إرسال رسائل أولياء الأمور.',
    ],
  },
  {
    id: 'w7-8',
    range: 'الأسبوع 7–8',
    title: 'تشكيل فرق الحلم',
    tasks: [
      'تسجيل الفرق المدرسية (رفاق الحلم).',
      'استقبال موافقات الأسر.',
      'استكمال المساهمات الاختيارية.',
      'مطابقة الفرق مع ملفات الطلاب في غزة.',
      'بدء التواصل بإشراف المدرسة.',
    ],
  },
  {
    id: 'w9-10',
    range: 'الأسبوع 9–10',
    title: 'تفعيل العلاقة',
    tasks: [
      'إرسال أولى الرسائل الشهرية.',
      'تنفيذ أنشطة تعليمية مشتركة.',
      'متابعة التحويلات المالية النظامية.',
      'إعداد أول تقرير إنجاز وأثر.',
    ],
  },
  {
    id: 'w11-12',
    range: 'الأسبوع 11–12',
    title: 'التقييم والتوسع',
    tasks: [
      'قياس نتائج المدارس العشر.',
      'قياس عدد الكفالات المستمرة.',
      'استطلاع آراء الطلاب والأسر والإدارات.',
      'إعداد التقرير النهائي للمرحلة التجريبية.',
      'وضع خطة التوسع الجغرافي.',
    ],
  },
];

export const SCHOOLS_ORG_ROLES = [
  { role: 'مدير المشروع', department: 'الإدارة العامة', task: 'التخطيط والإشراف العام والاعتماد' },
  { role: 'مسؤول المدارس', department: 'إدارة الشراكات المدرسية', task: 'التواصل مع إدارات المدارس وتنسيق الاجتماعات' },
  { role: 'مسؤول التسويق', department: 'إدارة التسويق والإعلام', task: 'إدارة الهوية والفيديو والحملات والمواد الإعلامية' },
  { role: 'مسؤول الكفالات', department: 'إدارة الكفالات', task: 'متابعة ملفات الطلاب والتحويلات والتقارير المالية' },
  { role: 'مسؤول التواصل', department: 'إدارة التواصل التربوي', task: 'إدارة الرسائل والأنشطة المشتركة ورفاق الحلم' },
  { role: 'مسؤول المتابعة', department: 'إدارة المتابعة والتقييم', task: 'قياس النتائج والأثر وإعداد التقارير الدورية' },
  { role: 'مسؤول الحماية', department: 'إدارة الحماية والامتثال', task: 'الموافقات والخصوصية وسلامة الأطفال والامتثال' },
];

export const SCHOOLS_BUDGET_ITEMS: SchoolBudgetItem[] = [
  { id: 'events', label: 'فعاليات المدارس العشر', amount: 500, sharePercent: 20 },
  { id: 'identity', label: 'تصميم الهوية والمواد التسويقية', amount: 400, sharePercent: 16 },
  { id: 'comms', label: 'إدارة التواصل والمتابعة', amount: 400, sharePercent: 16 },
  { id: 'video', label: 'إنتاج الفيديو التعريفي', amount: 350, sharePercent: 14 },
  { id: 'print', label: 'طباعة الملصقات والبطاقات والمطويات', amount: 300, sharePercent: 12 },
  { id: 'reserve', label: 'احتياطي تشغيلي', amount: 300, sharePercent: 12 },
  { id: 'travel', label: 'تنقلات واجتماعات الفريق', amount: 250, sharePercent: 10 },
];

export const SPONSORSHIP_HORIZONS = [
  { period: 'شهر واحد', amount: '$6,000' },
  { period: '3 أشهر', amount: '$18,000' },
  { period: '6 أشهر', amount: '$36,000' },
  { period: '12 شهراً', amount: '$72,000' },
];

export const SCHOOLS_KPI_TARGETS = [
  { label: 'المدارس المشاركة', target: '10' },
  { label: 'الطلاب الذين تعرفوا على المبادرة', target: '500' },
  { label: 'أولياء الأمور الذين وصلتهم الرسالة', target: '400' },
  { label: 'فرق رفاق الحلم', target: '30' },
  { label: 'الكفالات المستهدفة', target: '30' },
  { label: 'الطلاب الذين بدأوا التواصل', target: '30' },
  { label: 'انتظام التقارير', target: 'تقرير شهري' },
  { label: 'المدارس الراغبة في الاستمرار', target: '8 على الأقل' },
];

export const EXPANSION_STAGES = [
  { stage: 'التجريبية', schools: 10, sponsorships: 30 },
  { stage: 'التوسع الأول', schools: 30, sponsorships: 100 },
  { stage: 'التوسع الثاني', schools: 60, sponsorships: 250 },
  { stage: 'التوسع الثالث', schools: 100, sponsorships: 500 },
];

export const EXPANSION_CITIES = [
  'إسطنبول',
  'بورصة',
  'أنقرة',
  'قونية',
  'سكاريا',
  'غازي عنتاب',
  'إزمير',
];

export const DELIVERABLE_FILES = [
  { number: '01', title: 'العرض التقديمي الرسمي', detail: 'PowerPoint عربي وتركي لإدارات المدارس والمؤسسات والشركاء.' },
  { number: '02', title: 'الدليل التنفيذي', detail: 'PDF يشرح آلية إدارة المشروع والأدوار والجداول الزمنية وإجراءات الكفالة.' },
  { number: '03', title: 'الحقيبة التسويقية', detail: 'ملصقات ومطويات وبطاقات تعريف ورسائل واتساب وتصاميم شبكات اجتماعية.' },
  { number: '04', title: 'دليل رفاق الحلم', detail: 'كتيب مبسط للأطفال من 8 إلى 12 سنة يشرح الأنشطة والرسائل والتواصل.' },
  { number: '05', title: 'نظام متابعة الكفالات', detail: 'سجل للطلاب والكفالات والمساهمات والتحويلات والتقارير الشهرية.' },
  { number: '06', title: 'دليل الحماية والحوكمة', detail: 'الموافقات وحماية الأطفال والخصوصية والشفافية المالية.' },
];

export const STRATEGIC_RECOMMENDATIONS = [
  {
    number: '01',
    title: 'لا تجعلوا المال هو نقطة البداية',
    detail: 'ابدؤوا بالحلم المشترك، والتعارف، والصداقة، ثم اشرحوا الكفالة للأسر.',
  },
  {
    number: '02',
    title: 'اجعلوا المشروع تربوياً داخل المدارس',
    detail: 'حتى الطفل الذي لا يستطيع المشاركة المالية يجب أن يشارك في الرسائل والأنشطة، ضماناً لعدم التمييز.',
  },
  {
    number: '03',
    title: 'لا تجعلوا الكفالة مرتبطة بحماس مؤقت',
    detail: 'التزامات مالية مستدامة وتغطية مؤسسية واضحة في حال تعذر استمرار بعض المساهمات.',
  },
  {
    number: '04',
    title: 'لا تجعلوا طلاب غزة مجرد صور في حملة إعلامية',
    detail: 'هم شركاء حقيقيون لهم شخصياتهم واهتماماتهم وأصواتهم وخصوصيتهم.',
  },
  {
    number: '05',
    title: 'اجعلوا الأثر قابلاً للرؤية والقياس',
    detail: 'ليشاهد ولي الأمر استمرار تعليم الطالب، والطفل نمو صداقته، والمدرسة الأثر التربوي الحقيقي.',
  },
];

export const FOUNDING_CHECKLIST_ITEMS = [
  'اعتماد الاسم والشعار الرسمي لمشروع الحلم.',
  'تشكيل فريق الإدارة والمسؤولين عن الأقسام الستة.',
  'تحديد 30 طالباً مرشحاً للكفالة في غزة والتحقق من احتياجاتهم.',
  'اختيار المدارس العربية والتركية العشر.',
  'اعتماد ميزانية التشغيل والتمويل المستقل لها.',
  'إعداد ملف الشراكة المدرسية بالعربية والتركية.',
  'إعداد الفيديو والهوية البصرية والمواد التسويقية.',
  'اعتماد سياسة حماية الأطفال والخصوصية والامتثال القانوني.',
  'تحديد آلية التحويلات والتقارير المالية.',
  'تحديد موعد الإطلاق التجريبي.',
];

export const PRINCIPAL_LETTER_TEXT = `السيد مدير المدرسة المحترم،

تحية طيبة وبعد،

يسرنا دعوتكم إلى المشاركة في مشروع «الحلم»، وهي مبادرة تربوية وإنسانية تهدف إلى ربط طلاب المدارس في تركيا، من الفئة العمرية 8–12 سنة، بأقرانهم من طلاب غزة، من خلال كفالة علمية وتواصل إنساني وتعليمي مستمر.

تقوم المبادرة على تعريف الطلاب بقيمة العلم والأخوة والتكافل، وإتاحة الفرصة لهم للمشاركة في مساندة طالب في غزة يسعى إلى مواصلة تعليمه وتحقيق طموحه.

ولا تقتصر المبادرة على الدعم المالي، بل تتضمن أنشطة تربوية، ورسائل متبادلة بإشراف المدرسة، وفعاليات تعليمية وثقافية مشتركة.

نطمح إلى اختيار مدرستكم ضمن المدارس العشر المشاركة في المرحلة التجريبية الأولى، ونأمل أن تكون هذه المبادرة فرصة لتعزيز المسؤولية الاجتماعية والقيم الإنسانية لدى أبنائنا.

يسعدنا ترتيب لقاء تعريفي مع إدارتكم لعرض المشروع وآلية تنفيذه.

مع خالص التقدير،
فريق مشروع الحلم`;

export const PARENTS_LETTER_TEXT = `مشروع الحُلْم – كن شريكاً في صناعة المستقبل

أولياء الأمور الكرام،

لكل طفل حلم يتمنى تحقيقه؛ فمنهم من يحلم أن يصبح طبيباً، ومنهم من يريد أن يكون مهندساً أو معلماً أو عالماً.

وفي غزة أطفال يحملون الأحلام نفسها، ويتطلعون إلى مواصلة تعليمهم رغم الظروف الصعبة.

من هنا جاءت فكرة مشروع «الحلم»، ليربط أبناءنا في المدارس العربية والتركية بأقرانهم في غزة، من خلال كفالة علمية وتواصل إنساني وتربوي مستمر.

قيمة الكفالة العلمية للطالب الواحد 200 دولار شهرياً، ويمكن للأسرة أو مجموعة من الأسر المشاركة في توفيرها بحسب الاستطاعة.

والأهم أن المشاركة ليست مالية فقط؛ فهناك رسائل وأنشطة تعليمية وتواصل إنساني، يتعلم من خلالها أطفالنا معنى الأخوة والتكافل.

نأمل أن نكون معاً شركاء في استمرار حلم طفل، وبناء جيل يؤمن بالعلم والإنسانية.

مشروع الحلم... حلمك ليس وحدك.`;
