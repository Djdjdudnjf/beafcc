import type { Bi, BiList } from "./curriculum/types";

/**
 * بنك الاختبارات.
 * أسئلة تقيس الفهم والتطبيق، لا الحفظ: فيها حسابات وحالات وقراءة أرقام.
 */
export type QuizMeta = {
  id: string;
  title: Bi;
  level: "beginner" | "intermediate" | "advanced";
  desc: Bi;
  questions: QuizItem[];
};

export type QuizItem = {
  q: Bi;
  options: BiList;
  correct: number;
  explain: Bi;
};

export const quizzes: QuizMeta[] = [
  {
    id: "basics",
    level: "beginner",
    title: { ar: "أساسيات السوق", en: "Market basics" },
    desc: { ar: "الأسهم، البورصة، الاكتتاب، والأسعار.", en: "Shares, exchanges, IPOs and prices." },
    questions: [
      {
        q: { ar: "تملك ٥٠ سهماً في شركة لديها ٥٠٠٠ سهم. كم تملك من الشركة؟", en: "You own 50 shares of a company with 5,000 shares. What % do you own?" },
        options: { ar: ["١٠٪", "١٪", "٥٠٪"], en: ["10%", "1%", "50%"] },
        correct: 1,
        explain: { ar: "٥٠ ÷ ٥٠٠٠ = ١٪. الملكية نسبة أسهمك إلى الإجمالي.", en: "50 ÷ 5,000 = 1%. Ownership is your shares over the total." },
      },
      {
        q: { ar: "في لحظة الاكتتاب، من يستلم أموال المشترين؟", en: "At the IPO, who receives buyers' money?" },
        options: { ar: ["المستثمر السابق", "الشركة نفسها", "البورصة"], en: ["A previous investor", "The company itself", "The exchange"] },
        correct: 1,
        explain: { ar: "الاكتتاب سوق أولي: المال يذهب للشركة لتنمو.", en: "The IPO is the primary market: money goes to the company." },
      },
      {
        q: { ar: "سهم (أ) سعره ٥٠٠ و(ب) سعره ٢٠. أيّهما شركته أكبر؟", en: "Share A costs 500, share B costs 20. Which company is bigger?" },
        options: {
          ar: ["(أ) حتماً", "لا نعرف بدون عدد الأسهم", "(ب) حتماً"],
          en: ["A, definitely", "We can't tell without share counts", "B, definitely"],
        },
        correct: 1,
        explain: { ar: "الحجم = السعر × عدد الأسهم. السعر وحده لا يكفي.", en: "Size = price × share count. Price alone isn't enough." },
      },
      {
        q: { ar: "ارتفع سهم ٦٪ في يوم بلا أخبار. السبب الأرجح؟", en: "A stock rose 6% in a day with no news. Likeliest cause?" },
        options: {
          ar: ["تغيّر عدد مصانعها", "العرض والطلب والمشاعر", "قرار من البورصة"],
          en: ["Its factory count changed", "Supply, demand and sentiment", "An exchange decision"],
        },
        correct: 1,
        explain: { ar: "المدى القصير تحرّكه قوى العرض/الطلب ومشاعر المتداولين.", en: "Short-term moves come from supply/demand and sentiment." },
      },
      {
        q: { ar: "شخص يشتري ويبيع خلال ساعات بحثاً عن قفزات. هو…", en: "Someone buying and selling within hours chasing jumps is a…" },
        options: { ar: ["مستثمر", "مضارب", "موزّع أرباح"], en: ["Investor", "Speculator", "Dividend payer"] },
        correct: 1,
        explain: { ar: "التركيز على حركة السعر القصيرة سلوك مضاربة.", en: "Focusing on short price moves is speculation." },
      },
    ],
  },
  {
    id: "company-reading",
    level: "intermediate",
    title: { ar: "قراءة الشركات", en: "Reading companies" },
    desc: { ar: "الإيراد، الربح، النقد، والديون.", en: "Revenue, profit, cash and debt." },
    questions: [
      {
        q: { ar: "شركة إيرادها ١٠٠٠ ومصروفاتها ١٠٥٠. هي…", en: "Revenue 1,000, expenses 1,050. The company is…" },
        options: { ar: ["رابحة", "خاسرة ٥٠", "متعادلة"], en: ["Profitable", "Losing 50", "Breaking even"] },
        correct: 1,
        explain: { ar: "صافي الربح = ١٠٠٠ ناقص ١٠٥٠ = -٥٠.", en: "Net profit = 1,000 − 1,050 = −50." },
      },
      {
        q: { ar: "لماذا قد تتعثّر شركة «رابحة» على الورق؟", en: "Why can a 'paper-profitable' company stumble?" },
        options: {
          ar: ["الربح ممنوع", "قد لا تملك نقداً سائلاً وقت الحاجة", "المؤشر نزل"],
          en: ["Profit is forbidden", "It may lack liquid cash when needed", "The index fell"],
        },
        correct: 1,
        explain: { ar: "الربح المحاسبي لا يعني نقداً في الحساب الآن.", en: "Accounting profit isn't cash in the account now." },
      },
      {
        q: { ar: "«أثر الشبكة» يعني أن المنتج…", en: "A 'network effect' means the product…" },
        options: {
          ar: ["يرخص كلما كبر", "يصير أنفع كلما زاد مستخدموه", "يحتاج شبكة إنترنت"],
          en: ["Gets cheaper as it grows", "Gets more useful as more people use it", "Needs internet"],
        },
        correct: 1,
        explain: { ar: "كثرة المستخدمين ترفع قيمة المنتج للجميع — خندق قوي.", en: "More users raise the product's value for all — a strong moat." },
      },
      {
        q: { ar: "نسبة دين إلى حقوق ملكية = ٠.٤ تعني غالباً…", en: "A debt-to-equity of 0.4 usually means…" },
        options: {
          ar: ["ديون أكبر من حقوق الملكية", "حقوق الملكية أكبر من الديون", "لا حقوق ملكية"],
          en: ["Debt exceeds equity", "Equity exceeds debt", "No equity"],
        },
        correct: 1,
        explain: { ar: "أقلّ من ١ يعني حقوق الملكية أكبر — اعتماد أقلّ على الدين.", en: "Below 1 means equity is larger — less reliance on debt." },
      },
    ],
  },
  {
    id: "ratios",
    level: "advanced",
    title: { ar: "النِّسب والتقييم", en: "Ratios and valuation" },
    desc: { ar: "EPS, P/E, ROE, FCF والقيمة مقابل السعر.", en: "EPS, P/E, ROE, FCF and value vs. price." },
    questions: [
      {
        q: { ar: "صافي ربح ٨٠ مليوناً و٤٠ مليون سهم. EPS =", en: "Net profit 80M, 40M shares. EPS =" },
        options: { ar: ["٢", "٠.٥", "٣٢٠٠"], en: ["2", "0.5", "3200"] },
        correct: 0,
        explain: { ar: "EPS = ٨٠ ÷ ٤٠ = ٢ لكل سهم.", en: "EPS = 80 ÷ 40 = 2 per share." },
      },
      {
        q: { ar: "سهم سعره ٤٥ وربحية سهمه ٣. مكرّر الربحية =", en: "Price 45, EPS 3. P/E =" },
        options: { ar: ["١٥", "١٣٥", "٠.٠٦"], en: ["15", "135", "0.06"] },
        correct: 0,
        explain: { ar: "P/E = ٤٥ ÷ ٣ = ١٥.", en: "P/E = 45 ÷ 3 = 15." },
      },
      {
        q: { ar: "نقد تشغيلي ٦٠٠ وإنفاق رأسمالي ٢٥٠. التدفّق الحر =", en: "Operating cash 600, capex 250. FCF =" },
        options: { ar: ["٨٥٠", "٣٥٠", "٢٥٠"], en: ["850", "350", "250"] },
        correct: 1,
        explain: { ar: "FCF = ٦٠٠ ناقص ٢٥٠ = ٣٥٠.", en: "FCF = 600 − 250 = 350." },
      },
      {
        q: { ar: "شركتان متطابقتان، مكرّر الأولى ١٠ والثانية ٢٥ بنفس النمو. الأفضل شراءً؟", en: "Identical firms, P/E 10 vs 25, same growth. Better buy?" },
        options: {
          ar: ["الثانية (٢٥)", "الأولى (١٠)", "متساويتان"],
          en: ["The second (25)", "The first (10)", "Equal"],
        },
        correct: 1,
        explain: { ar: "تدفع أقل لكل ريال أرباح مع نفس النمو — قيمة أفضل.", en: "You pay less per riyal of earnings at the same growth — better value." },
      },
      {
        q: { ar: "صافي ربح ٣٠ وحقوق ملكية ٢٠٠. ROE =", en: "Net profit 30, equity 200. ROE =" },
        options: { ar: ["١٥٪", "٦.٦٪", "٣٠٪"], en: ["15%", "6.6%", "30%"] },
        correct: 0,
        explain: { ar: "ROE = ٣٠ ÷ ٢٠٠ = ١٥٪.", en: "ROE = 30 ÷ 200 = 15%." },
      },
    ],
  },
  {
    id: "charts",
    level: "intermediate",
    title: { ar: "قراءة الرسوم", en: "Reading charts" },
    desc: { ar: "الشموع، الاتجاهات، والمؤشّرات وحدودها.", en: "Candles, trends and indicators' limits." },
    questions: [
      {
        q: { ar: "شمعة إغلاقها أدنى من افتتاحها تعني…", en: "A candle closing below its open means…" },
        options: { ar: ["سيطرة المشترين", "سيطرة البائعين", "لا تداول"], en: ["Buyers in control", "Sellers in control", "No trading"] },
        correct: 1,
        explain: { ar: "الإغلاق الأدنى من الافتتاح ضغط بيعي (شمعة هابطة).", en: "A close below the open is selling pressure (a down candle)." },
      },
      {
        q: { ar: "اتجاه صاعد يتميّز بـ…", en: "An uptrend is marked by…" },
        options: {
          ar: ["قمم وقيعان أدنى", "قمم وقيعان أعلى", "خطّ أفقي"],
          en: ["Lower highs and lows", "Higher highs and lows", "A flat line"],
        },
        correct: 1,
        explain: { ar: "ارتفاع القمم والقيعان معاً = اتجاه صاعد.", en: "Rising highs and lows together = an uptrend." },
      },
      {
        q: { ar: "RSI = ٧٥ يوصف بأنه…", en: "An RSI of 75 is described as…" },
        options: { ar: ["تشبّع بيعي", "تشبّع شرائي", "محايد"], en: ["Oversold", "Overbought", "Neutral"] },
        correct: 1,
        explain: { ar: "فوق ٧٠ تشبّع شرائي — تنبيه لا أمر بيع.", en: "Above 70 is overbought — a prompt, not a sell order." },
      },
      {
        q: { ar: "قفزة سعرية بحجم تداول ضعيف جداً…", en: "A price jump on very thin volume is…" },
        options: {
          ar: ["أقوى تأكيداً", "أضعف تأكيداً", "لا علاقة للحجم"],
          en: ["More confirmed", "Weakly confirmed", "Unrelated to volume"],
        },
        correct: 1,
        explain: { ar: "ضعف الحجم = مشاركة قليلة = حركة أقل موثوقية.", en: "Thin volume = little participation = less reliable move." },
      },
    ],
  },
];

export function getQuiz(id: string) {
  return quizzes.find((q) => q.id === id);
}
