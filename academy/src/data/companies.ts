import type { Bi } from "./curriculum/types";

/**
 * بيانات شركات «توضيحية».
 * ⚠️ مهم: كل الشركات هنا خيالية بالكامل، والأرقام مُختلقة لأغراض تعليم الأدوات فقط.
 * استخدمنا أسماء وهمية عمداً حتى لا يظنّ أحد أنها بيانات حقيقية لشركات فعلية.
 * للبيانات الحقيقية: موقع «تداول» للسوق السعودي، وقاعدة EDGAR للسوق الأمريكي.
 */
export type YearFin = {
  year: number;
  revenue: number; // بالمليون
  netIncome: number; // بالمليون
  eps: number;
  operatingCashFlow: number; // بالمليون
  freeCashFlow: number; // بالمليون
  totalDebt: number; // بالمليون
  equity: number; // بالمليون
  dividendPerShare: number;
};

export type Company = {
  id: string;
  name: Bi;
  ticker: string;
  market: "saudi" | "us";
  sector: Bi;
  currency: "SAR" | "USD";
  price: number; // سعر توضيحي ثابت
  shares: number; // عدد الأسهم بالمليون
  overview: Bi;
  businessModel: Bi;
  competitors: string[];
  strengths: { ar: string[]; en: string[] };
  weaknesses: { ar: string[]; en: string[] };
  risks: { ar: string[]; en: string[] };
  fin: YearFin[]; // من الأقدم للأحدث
};

export const companies: Company[] = [
  {
    id: "waha-retail",
    name: { ar: "الواحة للتجزئة", en: "Waha Retail" },
    ticker: "WAHA",
    market: "saudi",
    sector: { ar: "التجزئة", en: "Retail" },
    currency: "SAR",
    price: 48.5,
    shares: 600,
    overview: {
      ar: "سلسلة متاجر تجزئة خيالية تبيع السلع الاستهلاكية عبر فروع ومتجر إلكتروني. تُستخدم هنا لتعليم قراءة بيانات شركة تجزئة مستقرّة.",
      en: "A fictional retail chain selling consumer goods via branches and an online store. Used here to teach reading a stable retailer's data.",
    },
    businessModel: {
      ar: "تشتري البضاعة بالجملة وتبيعها بالتجزئة بهامش ربح، مع دخل إضافي من خدمات التوصيل والعضويات.",
      en: "Buys goods wholesale and sells at retail for a margin, plus extra income from delivery and memberships.",
    },
    competitors: ["Souq Plus", "DailyMart", "Rukn Stores"],
    strengths: {
      ar: ["هوامش ربح مستقرّة", "تدفّق نقدي تشغيلي موجب", "توزيعات أرباح منتظمة"],
      en: ["Stable margins", "Positive operating cash flow", "Regular dividends"],
    },
    weaknesses: {
      ar: ["نمو بطيء نسبياً", "منافسة سعرية شديدة"],
      en: ["Relatively slow growth", "Intense price competition"],
    },
    risks: {
      ar: ["تراجع الإنفاق الاستهلاكي في الركود", "ارتفاع تكاليف الإيجار والشحن"],
      en: ["Weaker consumer spending in a recession", "Rising rent and shipping costs"],
    },
    fin: [
      { year: 2021, revenue: 8200, netIncome: 560, eps: 0.93, operatingCashFlow: 720, freeCashFlow: 480, totalDebt: 1800, equity: 3900, dividendPerShare: 0.5 },
      { year: 2022, revenue: 8900, netIncome: 640, eps: 1.07, operatingCashFlow: 810, freeCashFlow: 540, totalDebt: 1700, equity: 4200, dividendPerShare: 0.6 },
      { year: 2023, revenue: 9600, netIncome: 705, eps: 1.18, operatingCashFlow: 880, freeCashFlow: 600, totalDebt: 1650, equity: 4600, dividendPerShare: 0.65 },
      { year: 2024, revenue: 10300, netIncome: 790, eps: 1.32, operatingCashFlow: 960, freeCashFlow: 670, totalDebt: 1600, equity: 5050, dividendPerShare: 0.7 },
    ],
  },
  {
    id: "nakheel-tech",
    name: { ar: "نخيل تك", en: "Nakheel Tech" },
    ticker: "NKHL",
    market: "saudi",
    sector: { ar: "التقنية", en: "Technology" },
    currency: "SAR",
    price: 132,
    shares: 300,
    overview: {
      ar: "شركة برمجيات خيالية تقدّم أنظمة سحابية للشركات عبر اشتراكات شهرية. مثال لتعليم تحليل شركة نمو.",
      en: "A fictional software firm offering cloud systems to businesses via monthly subscriptions. An example to teach analyzing a growth company.",
    },
    businessModel: {
      ar: "دخل متكرّر من اشتراكات سحابية (SaaS)، يرتفع كلما زاد عدد العملاء واستخدامهم.",
      en: "Recurring income from cloud subscriptions (SaaS), rising as customers and usage grow.",
    },
    competitors: ["CloudNimbus", "DeemSoft", "Barq Systems"],
    strengths: {
      ar: ["نمو إيرادات مرتفع", "دخل متكرّر متوقّع", "ديون منخفضة جداً"],
      en: ["High revenue growth", "Predictable recurring income", "Very low debt"],
    },
    weaknesses: {
      ar: ["تقييم مرتفع (مكرّر عالٍ)", "لا توزّع أرباحاً بعد"],
      en: ["High valuation (lofty P/E)", "No dividends yet"],
    },
    risks: {
      ar: ["دخول منافس عملاق للسوق", "تباطؤ الاشتراكات لو ساء الاقتصاد"],
      en: ["A giant competitor entering the market", "Slower subscriptions if the economy weakens"],
    },
    fin: [
      { year: 2021, revenue: 900, netIncome: 95, eps: 0.32, operatingCashFlow: 150, freeCashFlow: 110, totalDebt: 120, equity: 820, dividendPerShare: 0 },
      { year: 2022, revenue: 1350, netIncome: 160, eps: 0.53, operatingCashFlow: 240, freeCashFlow: 180, totalDebt: 110, equity: 1050, dividendPerShare: 0 },
      { year: 2023, revenue: 1980, netIncome: 255, eps: 0.85, operatingCashFlow: 360, freeCashFlow: 280, totalDebt: 100, equity: 1420, dividendPerShare: 0 },
      { year: 2024, revenue: 2850, netIncome: 395, eps: 1.32, operatingCashFlow: 520, freeCashFlow: 410, totalDebt: 90, equity: 1950, dividendPerShare: 0 },
    ],
  },
  {
    id: "jazira-bank",
    name: { ar: "بنك الجزيرة الخيالي", en: "Jazira Mock Bank" },
    ticker: "JMB",
    market: "saudi",
    sector: { ar: "البنوك", en: "Banks" },
    currency: "SAR",
    price: 21.8,
    shares: 2000,
    overview: {
      ar: "بنك خيالي يقدّم خدمات التمويل والودائع. مثال لتعليم أن البنوك تعمل بطبيعتها بنسب دين عالية.",
      en: "A fictional bank offering financing and deposits. An example to show banks naturally run high debt ratios.",
    },
    businessModel: {
      ar: "يربح من الفرق بين فائدة الإقراض وتكلفة الودائع، ومن الرسوم والخدمات.",
      en: "Earns from the gap between lending rates and deposit costs, plus fees and services.",
    },
    competitors: ["Riyadh Mock Bank", "Gulf Demo Bank"],
    strengths: {
      ar: ["توزيعات أرباح جيدة", "قاعدة عملاء كبيرة", "عائد مستقرّ"],
      en: ["Solid dividends", "A large customer base", "Stable returns"],
    },
    weaknesses: {
      ar: ["نمو محدود", "حسّاس لتغيّر الفائدة"],
      en: ["Limited growth", "Sensitive to rate changes"],
    },
    risks: {
      ar: ["تعثّر القروض في الأزمات", "تغيّرات تنظيمية"],
      en: ["Loan defaults in crises", "Regulatory changes"],
    },
    fin: [
      { year: 2021, revenue: 6200, netIncome: 1900, eps: 0.95, operatingCashFlow: 2100, freeCashFlow: 1800, totalDebt: 48000, equity: 21000, dividendPerShare: 0.6 },
      { year: 2022, revenue: 6800, netIncome: 2150, eps: 1.08, operatingCashFlow: 2300, freeCashFlow: 2000, totalDebt: 50000, equity: 22500, dividendPerShare: 0.7 },
      { year: 2023, revenue: 7300, netIncome: 2320, eps: 1.16, operatingCashFlow: 2450, freeCashFlow: 2100, totalDebt: 52000, equity: 24000, dividendPerShare: 0.75 },
      { year: 2024, revenue: 7700, netIncome: 2480, eps: 1.24, operatingCashFlow: 2600, freeCashFlow: 2250, totalDebt: 53500, equity: 25600, dividendPerShare: 0.8 },
    ],
  },
  {
    id: "aurora-devices",
    name: { ar: "أورورا للأجهزة", en: "Aurora Devices" },
    ticker: "AURA",
    market: "us",
    sector: { ar: "التقنية", en: "Technology" },
    currency: "USD",
    price: 176,
    shares: 1500,
    overview: {
      ar: "شركة أجهزة إلكترونية خيالية تبيع منتجات استهلاكية وخدمات مرتبطة بها. مثال لشركة كبيرة ذات علامة قوية.",
      en: "A fictional electronics company selling consumer products and related services. An example of a large firm with a strong brand.",
    },
    businessModel: {
      ar: "تبيع الأجهزة بهامش جيد، ثم تبني دخلاً متكرّراً من الخدمات والاشتراكات حول منتجاتها.",
      en: "Sells devices at a good margin, then builds recurring income from services and subscriptions around its products.",
    },
    competitors: ["Lumina Corp", "Vertex Gadgets"],
    strengths: {
      ar: ["علامة تجارية قوية (خندق)", "تدفّق نقدي حر ضخم", "ولاء عملاء مرتفع"],
      en: ["A strong brand (a moat)", "Huge free cash flow", "High customer loyalty"],
    },
    weaknesses: {
      ar: ["اعتماد كبير على منتج واحد", "تقييم مرتفع"],
      en: ["Heavy reliance on one product", "High valuation"],
    },
    risks: {
      ar: ["تباطؤ ابتكار المنتجات", "اضطراب سلاسل الإمداد"],
      en: ["Slowing product innovation", "Supply-chain disruption"],
    },
    fin: [
      { year: 2021, revenue: 92000, netIncome: 21000, eps: 14.0, operatingCashFlow: 26000, freeCashFlow: 22000, totalDebt: 30000, equity: 58000, dividendPerShare: 3.2 },
      { year: 2022, revenue: 104000, netIncome: 24500, eps: 16.3, operatingCashFlow: 29000, freeCashFlow: 24500, totalDebt: 28000, equity: 62000, dividendPerShare: 3.6 },
      { year: 2023, revenue: 113000, netIncome: 27000, eps: 18.0, operatingCashFlow: 32000, freeCashFlow: 27000, totalDebt: 26000, equity: 67000, dividendPerShare: 4.0 },
      { year: 2024, revenue: 121000, netIncome: 29500, eps: 19.7, operatingCashFlow: 35000, freeCashFlow: 29800, totalDebt: 24000, equity: 72000, dividendPerShare: 4.4 },
    ],
  },
  {
    id: "meridian-health",
    name: { ar: "ميريديان للصحّة", en: "Meridian Health" },
    ticker: "MRDN",
    market: "us",
    sector: { ar: "الرعاية الصحّية", en: "Healthcare" },
    currency: "USD",
    price: 88,
    shares: 900,
    overview: {
      ar: "شركة رعاية صحّية خيالية تدير مستشفيات وخدمات طبية. مثال لقطاع دفاعي يصمد في الركود.",
      en: "A fictional healthcare company running hospitals and medical services. An example of a defensive sector that holds up in a recession.",
    },
    businessModel: {
      ar: "دخل من الخدمات الطبية والتأمين المرتبط بها؛ طلب ثابت لأن الصحّة ضرورة.",
      en: "Income from medical services and related insurance; steady demand because health is essential.",
    },
    competitors: ["CarePoint", "Vitalis Group"],
    strengths: {
      ar: ["طلب دفاعي ثابت", "تدفّقات نقدية مستقرّة"],
      en: ["Steady defensive demand", "Stable cash flows"],
    },
    weaknesses: {
      ar: ["تكاليف تشغيل مرتفعة", "نمو معتدل"],
      en: ["High operating costs", "Moderate growth"],
    },
    risks: {
      ar: ["تغيّرات تنظيمية في الصحّة", "نقص الكوادر الطبية"],
      en: ["Health regulatory changes", "Medical staffing shortages"],
    },
    fin: [
      { year: 2021, revenue: 24000, netIncome: 2100, eps: 2.33, operatingCashFlow: 3000, freeCashFlow: 2200, totalDebt: 9000, equity: 14000, dividendPerShare: 1.0 },
      { year: 2022, revenue: 25500, netIncome: 2300, eps: 2.56, operatingCashFlow: 3200, freeCashFlow: 2400, totalDebt: 8800, equity: 15000, dividendPerShare: 1.1 },
      { year: 2023, revenue: 27000, netIncome: 2480, eps: 2.76, operatingCashFlow: 3400, freeCashFlow: 2600, totalDebt: 8600, equity: 16000, dividendPerShare: 1.2 },
      { year: 2024, revenue: 28600, netIncome: 2650, eps: 2.94, operatingCashFlow: 3600, freeCashFlow: 2750, totalDebt: 8400, equity: 17000, dividendPerShare: 1.3 },
    ],
  },
  {
    id: "zenith-energy",
    name: { ar: "زينيث للطاقة", en: "Zenith Energy" },
    ticker: "ZNTH",
    market: "us",
    sector: { ar: "الطاقة", en: "Energy" },
    currency: "USD",
    price: 54,
    shares: 2500,
    overview: {
      ar: "شركة طاقة خيالية أرباحها دورية ترتبط بأسعار النفط. مثال لقطاع دوري متقلّب.",
      en: "A fictional energy company whose cyclical profits track oil prices. An example of a volatile, cyclical sector.",
    },
    businessModel: {
      ar: "تنتج وتبيع الطاقة؛ أرباحها ترتفع بقوّة حين تغلو الأسعار وتنخفض حين ترخص.",
      en: "Produces and sells energy; profits surge when prices are high and shrink when they fall.",
    },
    competitors: ["Helios Oil", "Terra Power"],
    strengths: {
      ar: ["تدفّق نقدي ضخم وقت ارتفاع الأسعار", "توزيعات سخية أحياناً"],
      en: ["Huge cash flow when prices rise", "Sometimes generous dividends"],
    },
    weaknesses: {
      ar: ["أرباح متقلّبة جداً", "تعتمد على عامل خارجي (سعر النفط)"],
      en: ["Very volatile profits", "Depends on an external factor (oil price)"],
    },
    risks: {
      ar: ["هبوط أسعار الطاقة", "التحوّل نحو الطاقة المتجدّدة"],
      en: ["Falling energy prices", "The shift to renewables"],
    },
    fin: [
      { year: 2021, revenue: 48000, netIncome: 3200, eps: 1.28, operatingCashFlow: 6000, freeCashFlow: 3500, totalDebt: 22000, equity: 30000, dividendPerShare: 1.5 },
      { year: 2022, revenue: 72000, netIncome: 9800, eps: 3.92, operatingCashFlow: 14000, freeCashFlow: 9000, totalDebt: 20000, equity: 34000, dividendPerShare: 3.0 },
      { year: 2023, revenue: 61000, netIncome: 6100, eps: 2.44, operatingCashFlow: 9500, freeCashFlow: 5500, totalDebt: 19000, equity: 36000, dividendPerShare: 2.2 },
      { year: 2024, revenue: 58000, netIncome: 5200, eps: 2.08, operatingCashFlow: 8800, freeCashFlow: 5000, totalDebt: 18500, equity: 37500, dividendPerShare: 2.0 },
    ],
  },
];

/** حسابات مشتقّة جاهزة للعرض. */
export function latest(c: Company): YearFin {
  return c.fin[c.fin.length - 1];
}
export function marketCap(c: Company): number {
  return c.price * c.shares; // بالمليون
}
export function peRatio(c: Company): number {
  return c.price / latest(c).eps;
}
export function dividendYield(c: Company): number {
  return (latest(c).dividendPerShare / c.price) * 100;
}
export function debtToEquity(c: Company): number {
  return latest(c).totalDebt / latest(c).equity;
}
export function netMargin(c: Company): number {
  const l = latest(c);
  return (l.netIncome / l.revenue) * 100;
}
export function roe(c: Company): number {
  const l = latest(c);
  return (l.netIncome / l.equity) * 100;
}
export function revenueGrowth(c: Company): number {
  const f = c.fin;
  return ((f[f.length - 1].revenue - f[f.length - 2].revenue) / f[f.length - 2].revenue) * 100;
}
export function earningsGrowth(c: Company): number {
  const f = c.fin;
  return ((f[f.length - 1].netIncome - f[f.length - 2].netIncome) / f[f.length - 2].netIncome) * 100;
}
export function getCompany(id: string) {
  return companies.find((c) => c.id === id);
}

/** تنسيق رقم كبير إلى صيغة مختصرة (مليون/مليار). */
export function fmtMoney(millions: number, lang: "ar" | "en"): string {
  if (millions >= 1000) {
    const b = millions / 1000;
    return `${b.toFixed(b >= 100 ? 0 : 1)}${lang === "ar" ? " مليار" : "B"}`;
  }
  return `${millions.toFixed(0)}${lang === "ar" ? " مليون" : "M"}`;
}
