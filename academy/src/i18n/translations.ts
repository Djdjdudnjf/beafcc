/**
 * قاموس ترجمة واجهة الموقع (الأزرار، القوائم، العناوين العامة).
 * المحتوى التعليمي الطويل (الدروس، القاموس) يحمل حقوله {ar, en} بنفسه في ملفات data،
 * لأنه أوضح من حشر آلاف الفقرات هنا.
 *
 * كل مفتاح يحمل النصّين: العربي والإنجليزي.
 */
export type Lang = "ar" | "en";

export const translations = {
  "brand.name": { ar: "أكاديمية الاستثمار", en: "Investing Academy" },
  "brand.tagline": {
    ar: "من الصفر إلى فهم الأسواق",
    en: "From zero to understanding markets",
  },

  // التنقّل
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.academy": { ar: "الأكاديمية", en: "Academy" },
  "nav.saudi": { ar: "السوق السعودي", en: "Saudi Market" },
  "nav.us": { ar: "السوق الأمريكي", en: "US Market" },
  "nav.research": { ar: "تحليل الشركات", en: "Company Analysis" },
  "nav.simulator": { ar: "المحاكي", en: "Simulator" },
  "nav.dashboard": { ar: "لوحة السوق", en: "Market Dashboard" },
  "nav.lab": { ar: "مختبر البحث", en: "Research Lab" },
  "nav.dictionary": { ar: "القاموس المالي", en: "Dictionary" },
  "nav.progress": { ar: "تقدّمي", en: "My Progress" },
  "nav.quizzes": { ar: "الاختبارات", en: "Quizzes" },
  "nav.more": { ar: "المزيد", en: "More" },
  "nav.menu": { ar: "القائمة", en: "Menu" },

  // عام
  "common.start": { ar: "ابدأ التعلّم", en: "Start learning" },
  "common.continue": { ar: "تابع", en: "Continue" },
  "common.explore": { ar: "استكشف", en: "Explore" },
  "common.next": { ar: "التالي", en: "Next" },
  "common.prev": { ar: "السابق", en: "Previous" },
  "common.backHome": { ar: "العودة للرئيسية", en: "Back home" },
  "common.minutes": { ar: "دقيقة", en: "min" },
  "common.lessons": { ar: "درس", en: "lessons" },
  "common.lesson": { ar: "الدرس", en: "Lesson" },
  "common.level": { ar: "المستوى", en: "Level" },
  "common.beginner": { ar: "مبتدئ", en: "Beginner" },
  "common.intermediate": { ar: "متوسط", en: "Intermediate" },
  "common.advanced": { ar: "متقدّم", en: "Advanced" },
  "common.search": { ar: "ابحث…", en: "Search…" },
  "common.noResults": { ar: "لا توجد نتائج", en: "No results" },
  "common.readMore": { ar: "اقرأ المزيد", en: "Read more" },
  "common.demoData": { ar: "بيانات توضيحية للتعليم", en: "Illustrative demo data" },
  "common.completed": { ar: "مكتمل", en: "Completed" },
  "common.markDone": { ar: "أنهيت الدرس", en: "Mark as done" },
  "common.save": { ar: "حفظ", en: "Save" },
  "common.saved": { ar: "محفوظ", en: "Saved" },
  "common.cancel": { ar: "إلغاء", en: "Cancel" },
  "common.reset": { ar: "إعادة ضبط", en: "Reset" },
  "common.notFound": { ar: "الصفحة غير موجودة", en: "Page not found" },

  // الشريط التحذيري التعليمي
  "disclaimer.short": {
    ar: "منصة تعليمية فقط — ليست توصية استثمار ولا تداولاً بأموال حقيقية.",
    en: "Educational only — not investment advice, no real-money trading.",
  },

  // الرئيسية
  "home.hero.badge": { ar: "تعليم استثماري من الصفر", en: "Investing education from zero" },
  "home.hero.title1": { ar: "افهم سوق الأسهم", en: "Understand the stock market" },
  "home.hero.title2": { ar: "خطوة بخطوة", en: "step by step" },
  "home.hero.subtitle": {
    ar: "منهج متدرّج للسوقين السعودي والأمريكي، بأدوات تفاعلية ومحاكي تداول افتراضي — صُمّم لمبتدئ عمره ١٥ سنة.",
    en: "A progressive curriculum for the Saudi and US markets, with interactive tools and a paper-trading simulator — built for a 15-year-old beginner.",
  },
  "home.hero.cta": { ar: "ابدأ من المستوى الأول", en: "Start at level one" },
  "home.hero.secondary": { ar: "جولة في المنصة", en: "Tour the platform" },
  "home.stats.lessons": { ar: "درساً تفاعلياً", en: "interactive lessons" },
  "home.stats.levels": { ar: "مستويات متدرّجة", en: "progressive levels" },
  "home.stats.terms": { ar: "مصطلحاً في القاموس", en: "dictionary terms" },
  "home.stats.markets": { ar: "سوقان رئيسيان", en: "major markets" },
  "home.sections.title": { ar: "كل ما تحتاجه في مكان واحد", en: "Everything in one place" },
  "home.sections.subtitle": {
    ar: "أقسام مترابطة تأخذك من أول مصطلح حتى تحليل شركة كاملة.",
    en: "Connected sections that take you from your first term to analyzing a whole company.",
  },
  "home.path.title": { ar: "مسار التعلّم", en: "Your learning path" },

  // تذييل
  "footer.about": { ar: "عن المنصة", en: "About" },
  "footer.aboutText": {
    ar: "مشروع تعليمي يشرح الأسواق المالية بلغة بسيطة. لا نقدّم توصيات ولا ننفّذ صفقات حقيقية.",
    en: "An educational project explaining financial markets in plain language. No advice, no real trades.",
  },
  "footer.rights": { ar: "لأغراض التعلّم فقط.", en: "For learning purposes only." },
  "footer.safety": { ar: "سلامة التعلّم", en: "Learning safety" },
} as const;

export type TranslationKey = keyof typeof translations;
