import type { SceneId } from './frames';

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface FilmBeat {
  readonly id: string;
  readonly sceneId: SceneId;
  readonly title: string;
  readonly subtitle: string;
  readonly latinTag: string;
  /** Scroll progress [0..1] where this beat enters and exits */
  readonly enterAt: number;
  readonly peakStart: number;
  readonly peakEnd: number;
  readonly exitAt: number;
  readonly alignment: 'center' | 'start';
}

export interface ChapterMeta {
  readonly id: SceneId;
  readonly number: '01' | '02' | '03';
  readonly label: string;
  readonly scrollProgressTarget: number;
  readonly startProgress: number;
  readonly endProgress: number;
}

export interface WorkProject {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly discipline: string;
  readonly scope: string;
  readonly summary: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
}

export interface ContactChannel {
  readonly id: 'telegram' | 'instagram' | 'email';
  readonly label: string;
  readonly handle: string;
  readonly href: string;
}

export const BRAND_INFO = {
  persianName: 'جادوگر وب',
  latinName: 'JADOOGAR WEB',
  domain: 'jadoogarweb',
  email: 'hello@jadoogarweb.com',
  studioLine: 'استودیوی برندینگ، طراحی وب و مارکتینگ',
} as const;

export const PRELOADER_CONTENT = {
  wordmark: 'JADOOGAR WEB',
  persianSub: 'جادوگر وب',
  loadingLabel: 'آماده‌سازی صحنه نخست',
} as const;

export const HEADER_CONTENT = {
  wordmark: 'جادوگر وب',
  latinMark: 'JADOOGAR WEB',
  menuOpenLabel: 'فهرست',
  menuCloseLabel: 'بستن',
  primaryCta: 'شروع گفتگو',
  navItems: [
    { id: 'film', label: 'روایت استودیو', href: '#film' },
    { id: 'work', label: 'آثار منتخب', href: '#work' },
    { id: 'invitation', label: 'دعوت به همکاری', href: '#invitation' },
  ] as ReadonlyArray<NavItem>,
  drawerNote: 'خلق هویت، معماری تجربه وب و رشد هدفمند برای برندهای متمایز.',
} as const;

export const FILM_CHAPTERS: ReadonlyArray<ChapterMeta> = [
  {
    id: 'scene1',
    number: '01',
    label: 'برندینگ',
    scrollProgressTarget: 0.27,
    startProgress: 0,
    endProgress: 0.3333,
  },
  {
    id: 'scene2',
    number: '02',
    label: 'طراحی سایت',
    scrollProgressTarget: 0.6,
    startProgress: 0.3333,
    endProgress: 0.6666,
  },
  {
    id: 'scene3',
    number: '03',
    label: 'مارکتینگ',
    scrollProgressTarget: 0.91,
    startProgress: 0.6666,
    endProgress: 1,
  },
];

export const FILM_BEATS: ReadonlyArray<FilmBeat> = [
  {
    id: 'intro',
    sceneId: 'scene1',
    title: 'جادوگر وب',
    subtitle: 'ما از هیچ، برند می‌سازیم',
    latinTag: 'BRAND ARCHITECTURE · DIGITAL ATELIER',
    enterAt: 0,
    peakStart: 0,
    peakEnd: 0.11,
    exitAt: 0.17,
    alignment: 'center',
  },
  {
    id: 'branding',
    sceneId: 'scene1',
    title: 'برندینگ',
    subtitle: 'هویتی که دیده می‌شود و به خاطر می‌ماند',
    latinTag: '01 · IDENTITY & POSITIONING',
    enterAt: 0.2,
    peakStart: 0.24,
    peakEnd: 0.31,
    exitAt: 0.35,
    alignment: 'start',
  },
  {
    id: 'web-design',
    sceneId: 'scene2',
    title: 'طراحی سایت',
    subtitle: 'تجربه‌ای که مشتری را نگه می‌دارد',
    latinTag: '02 · DIGITAL EXPERIENCE',
    enterAt: 0.52,
    peakStart: 0.56,
    peakEnd: 0.64,
    exitAt: 0.68,
    alignment: 'start',
  },
  {
    id: 'marketing',
    sceneId: 'scene3',
    title: 'مارکتینگ',
    subtitle: 'رشدی که قابل اندازه‌گیری است',
    latinTag: '03 · MEASURABLE GROWTH',
    enterAt: 0.83,
    peakStart: 0.87,
    peakEnd: 0.96,
    exitAt: 1.0,
    alignment: 'start',
  },
];

export const FILM_UI_LABELS = {
  scrollPrompt: 'برای تماشا اسکرول کنید',
  reducedMotionIntroLabel: 'معرفی استودیو',
} as const;

export const WORK_SECTION_CONTENT = {
  kicker: 'منتخب پروژه‌ها',
  heading: 'آثار منتخب',
  subheading: 'گزیده‌ای از پروژه‌های هویت بصری، طراحی تجربه وب و کارگردانی دیجیتال.',
  closeModalLabel: 'بستن نمای پروژه',
  viewDetailHint: 'مشاهده جزئیات',
  projects: [
    {
      id: 'project-01',
      index: '01',
      title: 'معماری هویت بصری و بسته‌بندی',
      discipline: 'برندینگ · هویت بصری',
      scope: 'استراتژی نام‌گذاری، نشان‌واره، سیستم تایپوگرافی و بسته‌بندی لوکس',
      summary:
        'طراحی نظام بصری مینیمال با تکیه بر بافت کاغذ پنبه‌ای، مهر زرکوب شامپاینی و زبان تایپوگرافی ماندگار برای حضوری مقتدر.',
      imageUrl: '/src/assets/images/work_monolith_branding_1797503524067.jpg',
      imageAlt: 'نمونه هویت بصری و بسته‌بندی مشکی مات با جزئیات طلایی شامپاینی روی سنگ تیره',
    },
    {
      id: 'project-02',
      index: '02',
      title: 'پاویون دیجیتال و وب‌سایت تعاملی',
      discipline: 'طراحی سایت · کارگردانی هنری',
      scope: 'معماری اطلاعات، طراحی رابط کاربری و تجربه اسکرول سینمایی',
      summary:
        'خلق فضای وب الهام‌گرفته از معماری سنگ تراورتن و نورپردازی خطی؛ طراحی‌شده برای آرامش بصری و درگیرسازی عمیق مخاطب.',
      imageUrl: '/src/assets/images/work_architectural_web_1797503526000.jpg',
      imageAlt: 'فضای معماری مدرن و تاریک با نورپردازی خطی برنزی روی دیوارهای تراورتن',
    },
    {
      id: 'project-03',
      index: '03',
      title: 'آتلیه عطر و اشیای کلکسیونی',
      discipline: 'برندینگ · استراتژی لانچ',
      scope: 'هویت حسی، کارگردانی عکاسی و کمپین معرفی محصول',
      summary:
        'ترکیب شیشه دودی، سنگ اسلیت و نورپردازی کلاروسکورو برای روایت داستانی آرام و ملموس در نقطه تماس نخست با مشتری.',
      imageUrl: '/src/assets/images/work_botanical_atelier_1797503524404.jpg',
      imageAlt: 'شیشه عطر تیره و ظرف سرامیکی مات روی سنگ اسلیت با نورپردازی سینمایی',
    },
    {
      id: 'project-04',
      index: '04',
      title: 'دقت مهندسی و نمایشگاه محصول',
      discipline: 'طراحی سایت · مارکتینگ',
      scope: 'لندینگ‌پیج تعاملی، روایت فنی و قیف جذب سرنخ',
      summary:
        'نمایش جزئیات فلز برس‌خورده و جیر تیره در قالب تجربه‌ای سریع و دقیق که ارزش محصول را بی‌واسطه منتقل می‌کند.',
      imageUrl: '/src/assets/images/work_horology_editorial_1797503524784.jpg',
      imageAlt: 'اجزای دقیق تیتانیوم و طلای شامپاینی روی جیر تیره و سنگ تراورتن',
    },
    {
      id: 'project-05',
      index: '05',
      title: 'مونوگراف گالری و آرشیو دیجیتال',
      discipline: 'برندینگ · طراحی نشر دیجیتال',
      scope: 'سیستم شبکه‌بندی سرمقاله‌ای، آرشیو آثار و تجربه مطالعه',
      summary:
        'انتقال وقار یک کتاب کلکسیونی به بستر وب؛ با ریتم فضای خالی سخاوتمندانه، خطوط نازک طلایی و سلسله‌مراتب خوانا.',
      imageUrl: '/src/assets/images/work_gallery_monograph_1797503524993.jpg',
      imageAlt: 'کتاب مونوگراف گالری هنری با جلد کتان مشکی زیر نور موضعی در فضای تاریک',
    },
    {
      id: 'project-06',
      index: '06',
      title: 'چیدمان فضایی و کمپین رشد',
      discipline: 'مارکتینگ · کارگردانی دیجیتال',
      scope: 'طراحی کمپین عملکردی، روایت بصری و بهینه‌سازی نرخ تبدیل',
      summary:
        'پیوند زیبایی‌شناسی مجسمه‌سازی با استراتژی داده‌محور برای ساخت جریان پایدار توجه، اعتماد و فروش.',
      imageUrl: '/src/assets/images/work_kinetic_sculpture_1797503526448.jpg',
      imageAlt: 'چیدمان هندسی برنز برس‌خورده و شیشه دودی با نور لبه شامپاینی در فضای تاریک',
    },
  ] as ReadonlyArray<WorkProject>,
} as const;

export const INVITATION_CONTENT = {
  kicker: 'آغاز همکاری',
  heading: 'بیایید برند شما را بسازیم',
  description:
    'اگر در حال بنیان‌گذاری برندی متمایز هستید یا زمان بازآفرینی حضور دیجیتال خود فرا رسیده است، گفت‌وگو را آغاز کنید.',
  channelsLabel: 'راه‌های ارتباط مستقیم',
  channels: [
    {
      id: 'telegram',
      label: 'تلگرام',
      handle: '@jadoogarweb',
      href: 'https://t.me/jadoogarweb',
    },
    {
      id: 'instagram',
      label: 'اینستاگرام',
      handle: '@jadoogarweb',
      href: 'https://instagram.com/jadoogarweb',
    },
    {
      id: 'email',
      label: 'ایمیل',
      handle: 'hello@jadoogarweb.com',
      href: 'mailto:hello@jadoogarweb.com',
    },
  ] as ReadonlyArray<ContactChannel>,
  form: {
    title: 'ثبت درخواست مشاوره',
    nameLabel: 'نام و نام خانوادگی',
    namePlaceholder: 'نام شما',
    businessLabel: 'نام برند یا کسب‌وکار',
    businessPlaceholder: 'نام مجموعه یا زمینه فعالیت',
    budgetLabel: 'بازه سرمایه‌گذاری مورد نظر',
    budgetOptions: [
      'تا ۲۰۰ میلیون تومان',
      '۲۰۰ تا ۵۰۰ میلیون تومان',
      '۵۰۰ میلیون تا ۱ میلیارد تومان',
      'بالای ۱ میلیارد تومان',
    ] as ReadonlyArray<string>,
    messageLabel: 'شرح کوتاه پروژه',
    messagePlaceholder: 'از اهداف، زمان‌بندی یا چالش برندتان بنویسید...',
    submitLabel: 'ارسال درخواست',
    validationError: 'لطفاً نام، نام کسب‌وکار و شرح کوتاهی از پروژه را وارد کنید.',
    successTitle: 'درخواست شما دریافت شد',
    successMessage:
      'پیام شما ثبت گردید. همچنین می‌توانید از طریق تلگرام یا ایمیل مستقیم با استودیو در ارتباط باشید.',
    resetLabel: 'ارسال پیام جدید',
  },
} as const;

export const FOOTER_CONTENT = {
  persianBrand: 'جادوگر وب',
  latinBrand: 'JADOOGAR WEB',
  domain: 'jadoogarweb',
  tagline: 'برندینگ · طراحی سایت · مارکتینگ',
  copyright: 'تمامی حقوق برای استودیوی جادوگر وب محفوظ است.',
} as const;
