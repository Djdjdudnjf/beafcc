import type { IconName } from "@/components/ui/Icons";
import type { TranslationKey } from "@/i18n/translations";

/**
 * تعريف أقسام الموقع في مكان واحد.
 * يستعمله شريط التنقّل والرئيسية معاً حتى لا نكرّر القائمة.
 */
export type Section = {
  path: string;
  labelKey: TranslationKey;
  icon: IconName;
  descAr: string;
  descEn: string;
  /** يظهر في الشريط العلوي الرئيسي؟ */
  primary?: boolean;
};

export const sections: Section[] = [
  {
    path: "/academy",
    labelKey: "nav.academy",
    icon: "Book",
    descAr: "منهج من ٥ مستويات يأخذك من أول مصطلح حتى التحليل المتقدّم.",
    descEn: "A 5-level curriculum from your first term to advanced analysis.",
    primary: true,
  },
  {
    path: "/saudi",
    labelKey: "nav.saudi",
    icon: "Flag",
    descAr: "تداول، تاسي، نمو، القطاعات، والإفصاحات — كيف يعمل سوقنا.",
    descEn: "Tadawul, TASI, Nomu, sectors and disclosures — how our market works.",
    primary: true,
  },
  {
    path: "/us",
    labelKey: "nav.us",
    icon: "Globe",
    descAr: "نازداك، نيويورك، S&P 500، وداو جونز، والفيدرالي.",
    descEn: "NASDAQ, NYSE, S&P 500, Dow Jones and the Fed.",
    primary: true,
  },
  {
    path: "/research",
    labelKey: "nav.research",
    icon: "Chart",
    descAr: "لوحة تحليل أساسي، عارض قوائم مالية، وأداة مقارنة شركات.",
    descEn: "Fundamental dashboard, financial-statement viewer and comparison tool.",
    primary: true,
  },
  {
    path: "/simulator",
    labelKey: "nav.simulator",
    icon: "Wallet",
    descAr: "محفظة افتراضية: اشترِ وبِع بلا مخاطرة وتابع أداءك.",
    descEn: "A virtual portfolio: buy and sell risk-free and track performance.",
    primary: true,
  },
  {
    path: "/dashboard",
    labelKey: "nav.dashboard",
    icon: "Candles",
    descAr: "لوحة سوق برسوم شموع احترافية وبيانات موسومة بوضوح.",
    descEn: "A market dashboard with pro candlestick charts and clearly-labeled data.",
  },
  {
    path: "/lab",
    labelKey: "nav.lab",
    icon: "Flask",
    descAr: "تعلّم كيف تبحث عن شركة وتقرأ تقاريرها وتميّز الحقائق.",
    descEn: "Learn to research a company, read its reports and tell fact from spin.",
  },
  {
    path: "/dictionary",
    labelKey: "nav.dictionary",
    icon: "Dict",
    descAr: "مصطلحات مالية بالعربي والإنجليزي مع أمثلة عملية.",
    descEn: "Financial terms in Arabic and English with practical examples.",
  },
  {
    path: "/quizzes",
    labelKey: "nav.quizzes",
    icon: "Quiz",
    descAr: "اختبارات تقيس الفهم لا الحفظ، مع شرح كل إجابة.",
    descEn: "Quizzes that test understanding, not memorization, with explanations.",
  },
  {
    path: "/progress",
    labelKey: "nav.progress",
    icon: "Trophy",
    descAr: "تقدّمك، إنجازاتك، سلسلتك، وملاحظاتك محفوظة على جهازك.",
    descEn: "Your progress, achievements, streak and notes saved on your device.",
  },
];

export const primarySections = sections.filter((s) => s.primary);
