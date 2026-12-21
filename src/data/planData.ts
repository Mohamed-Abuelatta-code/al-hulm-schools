export interface UniversityItem {
  id: number;
  nameAr: string;
  nameTr: string;
  monogram: string;
  district: string;
  side: 'european' | 'asian' | 'both';
  phase: 1 | 2 | 3;
  priorityNote?: string;
  clubsCount?: string;
  description: string;
  entryPoints: string[];
  imageUrl: string;
  hasPublishedClubData: boolean;
}

export interface BudgetItem {
  id: string;
  label: string;
  amount: number;
  sharePercent: number;
}

export interface AgendaItem {
  activity: string;
  duration: string;
  minutes: number;
}

export interface CampaignItem {
  id: string;
  number: string;
  titleAr: string;
  titleTr: string;
  taglineAr: string;
  taglineTr: string;
  description: string;
  imageUrl: string;
  points: string[];
}

export interface SpecialtyTrack {
  id: string;
  nameAr: string;
  nameTr: string;
  goal: string;
  imageUrl: string;
  accentLabel: string;
}

export const HERO_IMAGE_URL =
  'https://images.openai.com/static-rsc-4/wBTSQNPQuusttJuj0lOieo8LleSvBJ0NroAvzH-EdiE9ynkRII6ST8G6O1Y5mXmdiRkM6cq3cO65JZY51jlZJtHXatnxPHFKz_nDdFr03azG4N_qvcxFk1P-rLyMusjpHNYXFU0Pc68aB5OUUxRWpfpXS0tCPPsU3mFnc-zV1dsUWC6X1Nq362mHtv1-sf9L?purpose=fullsize';

export const SUMMIT_IMAGE_URL =
  'https://images.openai.com/static-rsc-4/DVx0_lJ4X-BdJrIb7jsVPhUTnQviKx_14eZse7g5shUwCDatnndpcwdwvwIQsu_kWm1oQVYKPArfX1H6pFmR3gk0QtQFAyJLkqc5ErZVXGqwXF5aWbHUMHZhsFPH3qydVu-kqUk868-DyGPCFGvwFYBk6z7B5Qs2H8pdQBV1laXwmO6Fa8AxXRZsSzx42Egm?purpose=fullsize';

export const EXHIBITION_IMAGE_URL =
  'https://images.openai.com/static-rsc-4/N-36zfHYKLyMk1Pbuw65t8cGubalO-Fwc4osJIhluXCBgcKeerhZkhy9HMLQ_oweehPGQMaY4ygEYzxKpkE2nF5kYTGk3CJ4LkVHmn5RLblh_tsU2F7npbQzibrFko1h5gur7BBpVAGgBFRMIo_fYc5c4mzoHomZzhDQL52KILQRiFjl3nab6A25GSDk4vnZ?purpose=fullsize';

export const PILOT_METRICS = [
  { value: '10', unit: 'جامعات', label: 'الجامعات المشاركة في المرحلة الأولى' },
  { value: '50', unit: 'سفيراً', label: 'سفراء الحلم (5 على الأقل لكل جامعة)' },
  { value: '5,000', unit: 'طالب', label: 'الطلاب الذين يتعرفون على المشروع' },
  { value: '30', unit: 'فريقاً', label: 'الفرق الجامعية والمجموعات التطوعية' },
  { value: '50', unit: 'كفالة', label: 'الكفالات العلمية المستهدفة' },
  { value: '$10,000', unit: 'شهرياً', label: 'قيمة الكفالات الشهرية المستهدفة' },
];

export const PROJECT_TIERS = [
  {
    number: '01',
    titleAr: 'مشروع الحلم',
    titleTr: 'Hayal Projesi',
    role: 'المظلة العامة',
    description:
      'الإطار المؤسسي الجامع لكفالة طلاب غزة وضمان استمرار رحلتهم التعليمية عبر آليات مالية وإشرافية معتمدة.',
  },
  {
    number: '02',
    titleAr: 'رفاق الحلم',
    titleTr: 'Hayal Arkadaşları',
    role: 'الجسر الإنساني',
    description:
      'العلاقة الإنسانية والتعليمية المنظمة بين الطلاب داخل الجامعات التركية وأقرانهم في غزة، بروح التضامن والأمل.',
  },
  {
    number: '03',
    titleAr: 'سفراء الحلم',
    titleTr: 'Hayal Elçileri',
    role: 'القيادة الطلابية',
    description:
      'الفرق الجامعية التطوعية التي تقود المبادرة داخل الحرم، وتنظم الفعاليات والحملات الإعلامية وتبني الشراكات المستدامة.',
  },
];

export const UNIVERSITIES: UniversityItem[] = [
  {
    id: 1,
    nameAr: 'جامعة بهتشه شهير',
    nameTr: 'Bahçeşehir Üniversitesi',
    monogram: 'BAU',
    district: 'بشكتاش',
    side: 'european',
    phase: 1,
    priorityNote: 'مجموعة الانطلاق الأولى · أولوية تواصل أولى',
    clubsCount: 'أكثر من 90 نادياً طلابياً',
    description:
      'مناسبة للتواصل مع أندية حقوق الإنسان والمسؤولية الاجتماعية والطلاب الدوليين، بما يوفر نقطة دخول واضحة للحملة.',
    entryPoints: [
      'أندية حقوق الإنسان',
      'أندية المسؤولية الاجتماعية',
      'أندية الطلاب الدوليين',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/8vzya_zGZiXxOXI4IPP67BdX5AyxgsJgX04JtXXmw_kQQoQGnJCwOHU5PGzDqMifl33l6QOVkWI50GdLlAKrm55BLSnUrqm6JmGq1x462iqTJOPJ2lh7sRRAS0OzgDZJKqSzg9JZ-fkz9yT6hamPWhxAZMa94M-n_3_8cGSksM7oOaCDnIx52Lka0IaI72Hf?purpose=fullsize',
    hasPublishedClubData: true,
  },
  {
    id: 2,
    nameAr: 'جامعة أوزيغين',
    nameTr: 'Özyeğin Üniversitesi',
    monogram: 'ÖZU',
    district: 'تشكمه كوي',
    side: 'asian',
    phase: 1,
    priorityNote: 'مجموعة الانطلاق الأولى',
    clubsCount: 'أندية مسؤولية اجتماعية ومشاريع مفتوحة',
    description:
      'مناسبة لتأسيس فريق طلابي منظم؛ إذ تنظم أنديتها مشاريع المسؤولية الاجتماعية والندوات والأنشطة الثقافية بمشاركة مفتوحة للطلاب.',
    entryPoints: [
      'أندية المسؤولية المجتمعية',
      'الأندية الدولية والاجتماعية',
      'الندوات والأنشطة الثقافية',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/XXO4QNarm8kdwcRvzIxgRrc5XBXgM8qLuJP0ag0d7CLYzU6I2dMD2OjV8AU-soNSxcNoP9NpZlJM-27UAviLq0QFzlRQKQyDetDc7OpENtQmV6fn4UIb7UxjJn5_QxHq1wY7iQQe2E2qObfqOnbFYl243nBLsgQevasPjoBetObC8xSuw3qXx_kIeXDSRap?purpose=fullsize',
    hasPublishedClubData: true,
  },
  {
    id: 3,
    nameAr: 'جامعة إسطنبول التجارية',
    nameTr: 'İstanbul Ticaret Üniversitesi',
    monogram: 'İTİCÜ',
    district: 'حرمها الجامعي بحسب الكلية',
    side: 'both',
    phase: 1,
    priorityNote: 'مجموعة الانطلاق الأولى',
    clubsCount: '67 نادياً طلابياً',
    description:
      'مناسبة لاستقطاب الطلاب المهتمين بالتطوع والتضامن الاجتماعي، وتضم نادي المتطوعين الشباب ونادي التضامن الاجتماعي.',
    entryPoints: [
      'نادي المتطوعين الشباب',
      'نادي التضامن الاجتماعي',
      'إدارة الأنشطة والأندية',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/PdIZQRfRtSHdVHsWQcUV01Zdvii8Pqeu_t3fBmCCGRC79JhQwbJBsqUPuif2BkxcCpmr62QAxUHIw3xeIh-jt-dlEDK9_4S3gtnMxoaDujzm6-tzKF8c9_Sd5PDNhUbuMMQUsBIa63-oz-0b-AZsuSpfFPqM46AedD5xOkHwBdb2xjGtxRHVacG0EX99JcRb?purpose=fullsize',
    hasPublishedClubData: true,
  },
  {
    id: 4,
    nameAr: 'جامعة سابانجي',
    nameTr: 'Sabancı Üniversitesi',
    monogram: 'SU',
    district: 'توزلا',
    side: 'asian',
    phase: 2,
    clubsCount: 'نادٍ نشط للطلاب الدوليين',
    description:
      'تتيح للطلاب الدوليين المشاركة الواسعة في الأندية، وتعد بيئة مناسبة لفرق التبادل الثقافي والمبادرات الطلابية الدولية.',
    entryPoints: [
      'نادي الطلاب الدوليين',
      'فرق التبادل الثقافي',
      'مكتب العلاقات الدولية',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/GtwCdDGgIt6tgAYrzekY5vguG2Wq2MROniRN73L74JMaXFZJjX8KeiNEgBqE1KeXxljzsMb6FAdMAHIRtXjabvLxuTSPc_oZsXLl-SgSleA2M9cfRkfR-YtB-9s4R4VNGQ1I65q3Sk_A7kBQ45pcvzlu5B_HrKbjDmTKJeatTDlxDcHpXjgYzWKqwZVH6Oh-k?purpose=fullsize',
    hasPublishedClubData: true,
  },
  {
    id: 5,
    nameAr: 'جامعة يدي تبه',
    nameTr: 'Yeditepe Üniversitesi',
    monogram: 'YU',
    district: 'مالتبه',
    side: 'asian',
    phase: 2,
    clubsCount: '49 نادياً طلابياً',
    description:
      'مناسبة لأندية الدعم الاجتماعي والطلاب الدوليين والأنشطة الطلابية المتنوعة في الجانب الآسيوي من إسطنبول.',
    entryPoints: [
      'أندية الدعم الاجتماعي',
      'أندية الطلاب الدوليين',
      'الأنشطة الطلابية والثقافية',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/ke68bn-pkQwsVeq0_JOcrx3er151llIaEKgF_O0H66WYHIWZbtj71DFKUrbVh8U1IPUaiWbHx4Xz5kccBM0LJMzo3QVEHcpH57blJ8Wxe2pCerwMm1OitLeCKuRceV8obINjUezrCOnjLsJkYYEo9h-zA98FooDFnevYgTijplLalKEYDdwnesh0z15-Lw6w?purpose=fullsize',
    hasPublishedClubData: true,
  },
  {
    id: 6,
    nameAr: 'جامعة بيكوز',
    nameTr: 'Beykoz Üniversitesi',
    monogram: 'BKZ',
    district: 'بيكوز وكافاجيك',
    side: 'asian',
    phase: 2,
    clubsCount: 'أندية خدمات اجتماعية وتطوع',
    description:
      'بيئة ملائمة للتعاون المباشر مع أندية الخدمات الاجتماعية والتطوع وتأسيس فرق سفراء فاعلة.',
    entryPoints: [
      'أندية الخدمات الاجتماعية',
      'فرق العمل التطوعي',
      'مكتب الطلاب الدوليين',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/8yIaarS2tjqysifos2eIZUe167l4gleIIKs24_Gse9PQPciLaBE0hckSuznsVJG4gBGNLUn82yZ7xuYz3I0GNDxl07PltD_FcfWfLEcZQVOOYLZXALKTIvh1p_AKQJhzBb-bunpkzPGkFeg-n0ndToZmlhpkxF1TtD8nC32bB3sNC8jqpjyf5ZRqM98kaz7Z?purpose=fullsize',
    hasPublishedClubData: true,
  },
  {
    id: 7,
    nameAr: 'جامعة إسطنبول',
    nameTr: 'İstanbul Üniversitesi',
    monogram: 'İÜ',
    district: 'بيازيد – الفاتح',
    side: 'european',
    phase: 3,
    description:
      'فرصة استراتيجية للتواصل مع اتحادات الطلاب والأندية والفرق التطوعية في قلب إسطنبول التاريخي.',
    entryPoints: [
      'اتحادات الطلاب',
      'الأندية والفرق التطوعية',
      'التواصل الاستكشافي مع العمادة',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/ywBmawSRL16R7kovYYOSw4oyEZDQUmGji25bTfAcVcGTvKETgV1PJyo5hi3j-_--FPFKAR7B_FSHa9aP3v4a0T8tCZZGQXddphSF4Q6jHnm3UHarwcfwanWsKuVszqbHdS6nSUuv_neO_VKuDy1hoNGmvQziGbD6su0-NdCcmrT9vvwUzQFwzCwQs_i6gjdt?purpose=fullsize',
    hasPublishedClubData: false,
  },
  {
    id: 8,
    nameAr: 'جامعة مرمرة',
    nameTr: 'Marmara Üniversitesi',
    monogram: 'MÜ',
    district: 'غوزتبه – الجانب الآسيوي',
    side: 'asian',
    phase: 3,
    description:
      'مناسبة لبناء فريق طلابي متعدد التخصصات يجمع بين الطلاب الأتراك والدوليين في الأنشطة الإنسانية.',
    entryPoints: [
      'فرق متعددة التخصصات',
      'الطلاب الأتراك والدوليون',
      'التواصل الاستكشافي مع العمادة',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/4mELEObX39gXO_oUEPyGmOok0x6cmIdUm25MkKTulvxub8vlsuAiQPpLyQwTaWjkjrDeMoY-IdaGZ4voHazuoLUE3zqKpMmnDe6WRL6maqb7MJB5LsmYsGHSRRibhj8W3AOKemRIWSoDm_6YIOgfWEQGGNOA1RRmS4LWTaIOPKfq90WaTrH17dC9x8zi-MiL?purpose=fullsize',
    hasPublishedClubData: false,
  },
  {
    id: 9,
    nameAr: 'جامعة يلدز التقنية',
    nameTr: 'Yıldız Teknik Üniversitesi',
    monogram: 'YTÜ',
    district: 'يلدز ودافوت باشا',
    side: 'european',
    phase: 3,
    description:
      'مناسبة لتفعيل تخصصات الهندسة والتكنولوجيا في أنشطة دعم التعليم وإطلاق مبادرة «تخصصي من أجل حلمه».',
    entryPoints: [
      'كليات الهندسة والتكنولوجيا',
      'الأندية العلمية والطلابية',
      'التواصل الاستكشافي مع العمادة',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/gU1H5uQKTRETy5cor_KR-ucCyDvONT8mSEuIz1OOb68-8Gs3RxKQmXI0zG0ntYwr0STYlNsHsM3ZVXi_N1lw96CIKp-xriEQmQY1OKEEGfMKwfAs_ktFOfZ1hG5fBtt-H8NsZbf61BBbGYpcG8KGEOe9aiivxRR607yodVHEsSohHGmyJvcw0krzV8DxwDM4?purpose=fullsize',
    hasPublishedClubData: false,
  },
  {
    id: 10,
    nameAr: 'جامعة إسطنبول ميديبول',
    nameTr: 'İstanbul Medipol Üniversitesi',
    monogram: 'İMU',
    district: 'كافاجيك',
    side: 'asian',
    phase: 3,
    description:
      'مناسبة لاستقطاب طلاب التخصصات الصحية والطبية للمشاركة في الأنشطة التعليمية والتطوعية.',
    entryPoints: [
      'طلاب الطب والتخصصات الصحية',
      'الأندية الطلابية والتطوعية',
      'التواصل الاستكشافي مع العمادة',
    ],
    imageUrl:
      'https://images.openai.com/static-rsc-4/njd9_ybAhplTiHCv56tK1NZI8_3-q_reDJ-ZV2GcJQWgQUKA4b22mg1SV1d2CJc5Yq18VcVhpECbjAPjED1gG_Aqm8RLNDFyPS-wozUUz2d-XCa9kto8Us72qorDLjAxcn1YgzmVkbJ-YTA6oihLDFTYIDK4lyPTm1L5SJn4AueF9fczFPivPLZL8dMNhFrt?purpose=fullsize',
    hasPublishedClubData: false,
  },
];

export const TARGET_AUDIENCES = [
  {
    number: '01',
    title: 'الطلاب العرب',
    summary:
      'مدخل أساسي للتعريف بالمشروع؛ نظراً لقدرتهم على التواصل باللغة العربية، والتعريف بطلاب غزة، والمشاركة في تنظيم الأنشطة.',
    targets: [
      'اتحادات الطلاب العرب',
      'الأندية الطلابية العربية',
      'الجمعيات الثقافية والطلابية',
      'الطلاب المهتمون بالتطوع والعمل الإنساني',
    ],
  },
  {
    number: '02',
    title: 'الطلاب الأتراك',
    summary:
      'محور رئيسي لبناء جسر إنساني حقيقي بين المجتمع التركي والطلاب الفلسطينيين وترسيخ استدامة المبادرة.',
    targets: [
      'أندية المسؤولية الاجتماعية',
      'أندية التطوع وحقوق الإنسان',
      'أندية الثقافة والتبادل الدولي',
      'طلاب التخصصات التربوية والاجتماعية',
    ],
  },
  {
    number: '03',
    title: 'الطلاب الدوليون',
    summary:
      'قوة إضافية متعددة الجنسيات والثقافات تنقل المشروع من مبادرة عربية إلى حركة جامعية دولية: Students for Students – Öğrenciden Öğrenciye.',
    targets: [
      'أندية الطلاب الدوليين',
      'برامج التبادل الطلابي',
      'المجموعات الثقافية متعددة الجنسيات',
    ],
  },
  {
    number: '04',
    title: 'الأكاديميون وأعضاء هيئة التدريس',
    summary:
      'ركيزة لإضفاء الطابع المؤسسي والرعاية الأكاديمية والإشراف التربوي على الفرق الطلابية.',
    targets: [
      'رعاية المبادرة والمشاركة في الندوات',
      'محاضرات حول حق التعليم والمسؤولية الاجتماعية',
      'التوجيه والإشراف وبناء شراكات مؤسسية',
    ],
  },
];

export const CLUB_ROLES = [
  {
    role: 'رئيس الفريق',
    titleTr: 'Ekip Başkanı',
    duty: 'القيادة العامة والتنسيق الرسمي مع إدارة الجامعة والعمادة.',
  },
  {
    role: 'مسؤول العلاقات',
    titleTr: 'İlişkiler Sorumlusu',
    duty: 'التواصل المستمر مع الأندية الطلابية الأخرى والطلاب الجدد.',
  },
  {
    role: 'مسؤول الإعلام',
    titleTr: 'Medya ve İletişim',
    duty: 'إدارة المحتوى والتصميم والتغطية الإعلامية للحملات والفعاليات.',
  },
  {
    role: 'مسؤول الفعاليات',
    titleTr: 'Etkinlik Sorumlusu',
    duty: 'تنظيم الندوات والمعارض واللقاءات التعريفية داخل الحرم.',
  },
  {
    role: 'مسؤول الكفالات والمتابعة',
    titleTr: 'Burs ve Takip',
    duty: 'التنسيق مع المؤسسة المنظمة، دون جمع الأموال أو الاحتفاظ بها خارج الآلية المالية المعتمدة.',
  },
];

export const AMBASSADOR_CRITERIA = [
  'أن يكون الطالب منتسباً إلى الجامعة.',
  'أن يكون لديه استعداد للعمل التطوعي.',
  'أن يلتزم بأخلاقيات العمل الإنساني.',
  'أن يستطيع العمل بروح الفريق.',
  'أن يلتزم بالشفافية وحماية الخصوصية.',
  'أن يخصص وقتاً شهرياً منتظماً للمشروع.',
];

export const PARTICIPATION_MODES = [
  {
    title: 'رفيق الحلم',
    titleTr: 'Hayal Arkadaşı',
    description:
      'المشاركة في الكفالة والتواصل المعنوي مع طالب غزة عبر البرنامج المؤسسي المنظم.',
  },
  {
    title: 'سفير الحلم',
    titleTr: 'Hayal Elçisi',
    description:
      'نشر الفكرة وتنظيم الفعاليات والتعريف بالمشروع وبناء الفرق داخل الجامعة.',
  },
  {
    title: 'موجّه الحلم',
    titleTr: 'Hayal Rehberi',
    description:
      'المساهمة في أنشطة تعليمية أو مهنية جماعية مناسبة، وفق تخصص الطالب وقدرته.',
  },
];

export const CAMPAIGNS: CampaignItem[] = [
  {
    id: 'if-your-dream',
    number: '01',
    titleAr: 'لو كان حلمك في غزة؟',
    titleTr: "Hayalin Gazze'de Olsaydı?",
    taglineAr: '«لو كان حلمك في غزة، من يساعدك على تحقيقه؟»',
    taglineTr: "«Hayalin Gazze'de Olsaydı, Kim Sana Destek Olurdu?»",
    description:
      'عرض أحلام طلاب غزة وتخصصاتهم المستقبلية، وربطها بتخصصات الطلاب الجامعيين في تركيا لخلق علاقة فكرية وإنسانية بعيداً عن الضغط العاطفي.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/jDsdnPrL7U7Gwy3YLEJyd7It67fy4pe63ymEvkmxJspemIbgRJecm24E7uFVk0KeXjQSGxUaR2hkMLW7fGAweodIo16Q9t08-vdKxBH8OPzXkNMQUXyMws_BQHbP5P3xlS3W7OViH9Lc3ut2QGsiHMqA9bP-toTLXKBOdrfXQOm39onboeM-B8ni_qo13VER?purpose=fullsize',
    points: [
      'طالب الطب يتعرف على طالب غزة الذي يحلم بدراسة الطب.',
      'طالب الهندسة يتعرف على طالب يحلم بأن يصبح مهندساً.',
      'طالب التربية يتعرف على طالب يريد أن يصبح معلماً.',
      'طالب الشريعة والدراسات الإسلامية يتعرف على طالب يحلم بخدمة مجتمعه بالعلم.',
    ],
  },
  {
    id: 'adopt-a-dream',
    number: '02',
    titleAr: 'تبنَّ حلماً',
    titleTr: 'Bir Hayale Ortak Ol',
    taglineAr: '«تبنَّ حلماً... وكن شريكاً في مستقبله»',
    taglineTr: '«Bir Hayale Ortak Ol, Bir Geleceğe Destek Ver»',
    description:
      'تقديم قيمة الكفالة العلمية البالغة 200 دولار شهرياً عبر نماذج مشاركة جماعية مرنة تتيح لمجموعات الطلاب التعاون وفق قدراتهم.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/26Nqpi8RebuhO2yleIa3Yt1zcwgX7U3QSsuE2w7gfZEvQk1Uz2UWufLY6ZckrHaoic075HcU5fp2G9Z8slLZW_zZ58GEIw812PsH8a5cj6t2noAr7rHoOTXlPe3lP4Rxml7SLZZ2kfbi80BHHcPMOniNzSMkOBwrg7IVK0O1SrvRUOSc5duHamFUJklxpgFB?purpose=fullsize',
    points: [
      '4 طلاب × 50 دولاراً شهرياً = كفالة واحدة.',
      '5 طلاب × 40 دولاراً شهرياً = كفالة واحدة.',
      '10 طلاب × 20 دولاراً شهرياً = كفالة واحدة.',
      '20 طالباً × 10 دولارات شهرياً = كفالة واحدة.',
    ],
  },
  {
    id: 'university-adopts',
    number: '04',
    titleAr: 'جامعة تتبنى أحلاماً',
    titleTr: 'Üniversite Hayalleri Sahipleniyor',
    taglineAr: '«طلاب جامعة كاملة يتبنون أحلام مجموعة من طلاب غزة»',
    taglineTr: 'Bir üniversitenin tüm bileşenleriyle sürdürülebilir eğitim dayanışması',
    description:
      'الهدف الختامي للمرحلة الأولى: أن تتبنى الجامعة عبر نادي أو فريق طلابي عدداً من الكفالات بمشاركة الطلاب والأندية وأعضاء هيئة التدريس والأسر والخريجين.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/a-r8ZIyjA-4h6UZLIzlsvT9KnWarZJTyIm4soSWBKy5fGjdfEmR9vhWyV3muvYY81UCDhLh1ijukMWX7cyilK3bVlIkbC1GXQtuAy6k3psmY2Cy40QcOnsd6wA3lnavgxV4slZ8YIiA-WcmLcKFLTmQoh8dUhb0pSaNcYiVbF6mzpU6ea1b4QTqQRBrPKlW4?purpose=fullsize',
    points: [
      'نموذج أولي: جامعة تتبنى 3 طلاب.',
      'نموذج متوسط: جامعة تتبنى 5 طلاب.',
      'نموذج موسع: جامعة تتبنى 10 طلاب.',
      'وفق موافقات الجامعة والجهة المنظمة المعتمدة.',
    ],
  },
];

export const SPECIALTY_TRACKS: SpecialtyTrack[] = [
  {
    id: 'medicine',
    nameAr: 'طلاب الطب',
    nameTr: 'Tıp Fakültesi',
    accentLabel: 'العلوم الطبية والصحية',
    goal: 'دعم أحلام الطلاب الذين يريدون أن يصبحوا أطباء ويخدموا مجتمعهم صحياً وإنسانياً.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/DAbJfcPkog-DGhKWm9jjluxfOP4CwSWC2e7A02Tyxj59Gd7pMZOpODeWVLKsmqHLdWeSImSAjvQYeThRn_DH8uqPK37R2IiV72sLEKJe9jEw0wsQR4k6ghhIHTtyxbwwdkxudubeUq11-bZ5fw7e5g1bD8Lo2l0mZvIHRSrWa9vvf6tTZJ97qQ4o-pAGlKco?purpose=fullsize',
  },
  {
    id: 'engineering',
    nameAr: 'طلاب الهندسة',
    nameTr: 'Mühendislik',
    accentLabel: 'الإعمار والتصميم',
    goal: 'دعم أحلام المهندسين الذين يطمحون إلى المشاركة في إعادة إعمار مجتمعهم وتطويره.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/49wBG2mwtPJe34tjIeS7K_SZGjRk8Nu2jfJNvMjTd6Z0E32ICtrTTUWz0LycBSFs7aFChLgqduByU5q1kbusIQ_u74OMTzlPNPdUSQJ2kdNdTqlDr4B6CFqgD3wCMZzUh04xbfHxr6hxHD9rfRpfkg2T8Lcov1wH_dnswyyMD5I4l5gZifvYfVUePtCcEOUe?purpose=fullsize',
  },
  {
    id: 'education',
    nameAr: 'طلاب التربية',
    nameTr: 'Eğitim Fakültesi',
    accentLabel: 'التعليم والمستقبل',
    goal: 'دعم أحلام المعلمين والمربين الذين يحملون رسالة بناء الأجيال القادمة.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/5MBptOOCNv2jA-wFBkEQDsod8z6LC2rDiA_hv1zwMix5K0VIL6dDoJ4spCha_ecRMXXo54zv5dHq9iRtt5lO6PNbmzIvVluw1P5HVAJJSK4ZB4k5C3g6v6Ue4B_ey-eyplZWVppEl4wfGehEZPGktb40EoJ1W8dZdsovrpNz_2-OmL2azp-T2r6ibtXvujqt?purpose=fullsize',
  },
  {
    id: 'tech',
    nameAr: 'طلاب التكنولوجيا',
    nameTr: 'Bilgisayar ve Teknoloji',
    accentLabel: 'البرمجة والعلوم',
    goal: 'دعم أحلام المبرمجين والعلماء في استكمال دراستهم ومواكبة علوم العصر.',
    imageUrl:
      'https://images.openai.com/static-rsc-4/pI4Tlor2ZadpYiM-iKLtcM0qI25akyTwliMGpjYPdAmxekusvb5MunGIlNLBxaAvyBHeIaxUTLV0hS9Sp-Ek5NTUL1UYPsIT_T-3C44GHPFnDHESwORZBBFoJ_25WF9u45xZDZ59LxgZsp3ynYULxwTvpStvDJws9Wk2LmP_zXcRZ9rtMGSvb7t-E6Xq8s_n?purpose=fullsize',
  },
];

export const SUMMIT_AGENDA: AgendaItem[] = [
  { activity: 'الافتتاح والتعريف', duration: '15 دقيقة', minutes: 15 },
  { activity: 'كلمة أكاديمية عن التعليم', duration: '15 دقيقة', minutes: 15 },
  { activity: 'عرض فيلم الحلم', duration: '5 دقائق', minutes: 5 },
  { activity: 'عرض تجربة طلابية', duration: '15 دقيقة', minutes: 15 },
  { activity: 'عرض نموذج الكفالة', duration: '15 دقيقة', minutes: 15 },
  { activity: 'حوار طلابي مشترك', duration: '30 دقيقة', minutes: 30 },
  { activity: 'الإعلان عن سفراء الحلم', duration: '15 دقيقة', minutes: 15 },
  { activity: 'اختتام وتواصل', duration: '15 دقيقة', minutes: 15 },
];

export const CONFERENCE_AGENDA: AgendaItem[] = [
  { activity: 'الافتتاح والتعريف بالمشروع', duration: '10 دقائق', minutes: 10 },
  { activity: 'عرض واقع التعليم والاحتياج التعليمي', duration: '15 دقيقة', minutes: 15 },
  { activity: 'عرض قصة طالب من غزة', duration: '10 دقائق', minutes: 10 },
  { activity: 'دور الجامعات والطلاب', duration: '20 دقيقة', minutes: 20 },
  { activity: 'شرح الكفالة وآليات الشراكة', duration: '15 دقيقة', minutes: 15 },
  { activity: 'فتح باب التطوع والأسئلة', duration: '20 دقيقة', minutes: 20 },
];

export const UNIVERSITY_CHALLENGE_CRITERIA = [
  'عدد الأنشطة التعليمية',
  'عدد المتطوعين الفاعلين',
  'جودة المبادرات الطلابية',
  'استمرارية الفرق عبر الفصول',
  'عدد الشراكات التعليمية',
  'الالتزام بالتقارير والشفافية',
];

export const ROADMAP_PHASES = [
  {
    id: 'phase-1',
    range: 'الأيام 1–30',
    title: 'تأسيس العلاقات',
    summary: 'بناء قاعدة التواصل المؤسسي واختيار الجامعات العشر الموافقة على الشراكة.',
    tasks: [
      'تجهيز ملف الجامعات التعريفي.',
      'إعداد العرض التقديمي العربي والتركي.',
      'تحديد مسؤول التواصل الجامعي.',
      'مراسلة 20 جامعة في إسطنبول.',
      'ترتيب 10 اجتماعات تعريفية مستهدفة.',
      'اختيار الجامعات العشر الموافقة على المشاركة.',
    ],
  },
  {
    id: 'phase-2',
    range: 'الأيام 31–60',
    title: 'بناء الفرق',
    summary: 'تشكيل فرق سفراء الحلم وإطلاق الفعاليات التعريفية والحملات داخل الحرم الجامعي.',
    tasks: [
      'اختيار خمسة سفراء على الأقل في كل جامعة.',
      'الحصول على الموافقات الرسمية لدخول الحرم.',
      'تنظيم لقاءات تعريفية للطلاب والأندية.',
      'إقامة معارض الحلم داخل الجامعات.',
      'إطلاق الحملة الرقمية الموازية.',
      'تسجيل الراغبين في الكفالة والتطوع.',
    ],
  },
  {
    id: 'phase-3',
    range: 'الأيام 61–90',
    title: 'إطلاق الكفالات',
    summary: 'تفعيل برنامج رفاق الحلم وعقد الملتقى المركزي وإصدار تقرير الأثر الأول.',
    tasks: [
      'استكمال الكفالات المالية عبر الآلية المعتمدة.',
      'بدء برنامج رفاق الحلم والتواصل المنظم.',
      'تنظيم مؤتمر/ملتقى جامعي مشترك.',
      'إصدار تقرير الإنجاز والأثر الأول.',
      'تقييم أداء الجامعات العشر المشاركة.',
      'اعتماد خطة التوسع إلى مدن أخرى.',
    ],
  },
];

export const BUDGET_ITEMS: BudgetItem[] = [
  { id: 'events', label: 'تنظيم 10 فعاليات جامعية', amount: 1000, sharePercent: 26.3 },
  { id: 'video', label: 'إنتاج فيديو الحملة', amount: 500, sharePercent: 13.2 },
  { id: 'summit', label: 'المؤتمر الجامعي المركزي', amount: 500, sharePercent: 13.2 },
  { id: 'identity', label: 'الهوية والمواد الجامعية', amount: 400, sharePercent: 10.5 },
  { id: 'print', label: 'مطبوعات وستاندات', amount: 400, sharePercent: 10.5 },
  { id: 'reports', label: 'إدارة المتابعة والتقارير', amount: 400, sharePercent: 10.5 },
  { id: 'travel', label: 'التنقلات والاتصالات', amount: 300, sharePercent: 7.9 },
  { id: 'reserve', label: 'احتياطي تشغيلي', amount: 300, sharePercent: 7.9 },
];

export const OUTREACH_STEPS = [
  { order: '01', ar: 'عمادة شؤون الطلاب', tr: 'Öğrenci Dekanlığı' },
  { order: '02', ar: 'إدارة الأنشطة والأندية', tr: 'Öğrenci Kulüpleri' },
  { order: '03', ar: 'مكتب العلاقات الدولية', tr: 'Uluslararası İlişkiler Ofisi' },
  { order: '04', ar: 'مركز المسؤولية الاجتماعية أو التطوع إن وجد', tr: 'Sosyal Sorumluluk Merkezi' },
  { order: '05', ar: 'الأندية الطلابية ذات الصلة', tr: 'İlgili Öğrenci Kulüpleri' },
  { order: '06', ar: 'أعضاء هيئة التدريس الراغبون في رعاية المبادرة', tr: 'Akademik Danışmanlar' },
];

export const OFFICIAL_TURKISH_LETTER = `Sayın Yetkili,

Hayal Projesi olarak, Türkiye'deki üniversite öğrencileri ile Gazze'de eğitim hayatını sürdürmeye çalışan öğrenciler arasında eğitim, dayanışma ve insani iletişim köprüsü kurmayı amaçlayan bir sosyal sorumluluk girişimi yürütüyoruz.

Projemizin temel amacı, Gazze'deki öğrencilerin eğitimlerine devam edebilmeleri için bilimsel ve eğitsel burs desteği sağlamak; aynı zamanda Türkiye'deki üniversite öğrencilerinin gönüllülük, sosyal sorumluluk ve uluslararası dayanışma faaliyetlerine katılımını teşvik etmektir.

Bu kapsamda üniversitenizde:

- Hayal Elçileri adlı gönüllü bir öğrenci ekibi oluşturmak,
- Gazze'deki öğrencilerin eğitim hayallerini tanıtan bir etkinlik düzenlemek,
- Öğrenci kulüpleriyle ortak sosyal sorumluluk faaliyetleri gerçekleştirmek,
- Öğrenciler arasında eğitim ve kültür temelli iletişim faaliyetleri geliştirmek,
- Gönüllü katılıma dayalı eğitim bursu destek programı yürütmek

konularında iş birliği yapmak istiyoruz.

Üniversitenizin uygun göreceği usul ve izinler çerçevesinde, projemizi tanıtmak ve olası iş birliği imkanlarını değerlendirmek üzere bir toplantı gerçekleştirmekten memnuniyet duyarız.

İlginiz ve değerlendirmeniz için teşekkür ederiz.

Saygılarımızla,

Hayal Projesi Ekibi`;

export const OFFICIAL_ARABIC_SUMMARY = `السيد/ة المسؤول المحترم،

بصفتنا «مشروع الحلم»، ندير مبادرة مسؤولية اجتماعية تهدف إلى بناء جسر تعليمي وتضامني وإنساني بين طلاب الجامعات في تركيا والطلاب الذين يسعون لمواصلة مسيرتهم التعليمية في غزة.

يتمثل الهدف الأساسي لمشروعنا في تقديم دعم ومنح علمية وتعليمية لتمكين طلاب غزة من مواصلة دراستهم، بالتوازي مع تشجيع طلاب الجامعات في تركيا على المشاركة في العمل التطوعي والمسؤولية الاجتماعية والتضامن الدولي.

وفي هذا الإطار نتطلع إلى التعاون مع جامعتكم لتأسيس فريق «سفراء الحلم»، وتنظيم فعاليات تعريفية، وتنفيذ أنشطة مسؤولية اجتماعية مشتركة مع الأندية الطلابية، وتطوير تواصل تعليمي وثقافي بين الطلاب، ضمن الأطر واللوائح والإجراءات الرسمية التي تراها جامعتكم مناسبة.

مع خالص التقدير والاحترام،
فريق مشروع الحلم`;

export const UNIVERSITY_TOOLKIT = [
  {
    number: '01',
    title: 'العرض التقديمي للجامعات',
    detail: 'عرض عربي وتركي من 12–15 شريحة موجّه إلى رؤساء الجامعات وعمادات شؤون الطلاب.',
  },
  {
    number: '02',
    title: 'دليل سفراء الحلم',
    detail: 'دليل عملي لتأسيس وإدارة الفريق الجامعي وتوزيع المهام الخمس وضوابط الشفافية.',
  },
  {
    number: '03',
    title: 'الحملة الإعلامية',
    detail: 'ملصقات وتصاميم ومواد مرئية ثنائية اللغة بالعربية والتركية جاهزة للنشر الجامعي.',
  },
  {
    number: '04',
    title: 'ملف ملتقى الحلم الجامعي',
    detail: 'البرنامج التنفيذي للملتقى المركزي، والدعوات الرسمية، وخطة التغطية الإعلامية.',
  },
  {
    number: '05',
    title: 'نظام متابعة الجامعات',
    detail: 'سجل متكامل للجامعات والفرق والسفراء والكفالات ومؤشرات الإنجاز والاستمرارية.',
  },
];
