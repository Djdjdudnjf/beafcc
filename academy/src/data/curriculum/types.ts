/**
 * نموذج بيانات المنهج.
 * كل نصّ ثنائي اللغة عبارة عن كائن { ar, en } حتى نترجم بالتبديل فقط.
 */
export type Bi = { ar: string; en: string };
export type BiList = { ar: string[]; en: string[] };

/** أنواع الكتل التي يتكوّن منها الدرس. يرسمها مكوّن LessonBody. */
export type Block =
  | { type: "p"; text: Bi } // فقرة شرح
  | { type: "h"; text: Bi } // عنوان فرعي
  | { type: "list"; items: BiList; ordered?: boolean } // قائمة
  | { type: "callout"; tone: "info" | "warn" | "tip"; title?: Bi; text: Bi }
  | { type: "example"; title?: Bi; text: Bi } // مثال من الواقع
  | { type: "stat"; label: Bi; value: string; note?: Bi } // رقم بارز
  | { type: "compare"; title?: Bi; a: Bi; b: Bi; rows: { label: Bi; a: Bi; b: Bi }[] } // جدول مقارنة بعمودين
  | { type: "formula"; name: Bi; formula: string; explain: Bi } // معادلة مالية
  | { type: "figure"; kind: FigureKind; caption?: Bi } // رسم توضيحي مدمج
  | { type: "exercise"; prompt: Bi; hint?: Bi; answer: Bi } // تمرين عملي قابل للكشف
  | { type: "quiz"; question: Bi; options: BiList; correct: number; explain: Bi }; // سؤال سريع داخل الدرس

/** الرسومات التوضيحية الجاهزة (SVG مرسوم في المكوّن). */
export type FigureKind =
  | "ipo-flow" // كيف تتحوّل شركة لمدرجة
  | "supply-demand" // العرض والطلب يحرّكان السعر
  | "market-cap" // رسم القيمة السوقية = سعر × أسهم
  | "candle-anatomy" // تشريح الشمعة
  | "income-statement" // شلال قائمة الدخل
  | "balance-sheet" // ميزان الأصول والخصوم
  | "diversification" // توزيع المخاطر
  | "compounding"; // الفائدة المركبة

export type Lesson = {
  id: string; // معرّف فريد يُستخدم في الرابط
  level: 1 | 2 | 3 | 4 | 5;
  title: Bi;
  summary: Bi; // سطر أو سطران يظهران في القائمة
  minutes: number;
  blocks: Block[];
  takeaways: BiList; // خلاصات مفتاحية
};

export type Level = {
  id: 1 | 2 | 3 | 4 | 5;
  title: Bi;
  subtitle: Bi;
  lessons: Lesson[];
};
