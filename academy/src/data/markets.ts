import type { Block, Bi } from "./curriculum/types";

/** قطاع في السوق — لعرض شبكة القطاعات. */
export type Sector = { name: Bi; note: Bi };

/** ====================== السوق السعودي ====================== */
export const saudiSectors: Sector[] = [
  { name: { ar: "البنوك", en: "Banks" }, note: { ar: "من أثقل القطاعات وزناً في تاسي.", en: "One of TASI's heaviest-weighted sectors." } },
  { name: { ar: "الطاقة", en: "Energy" }, note: { ar: "تهيمن عليه أرامكو؛ مرتبط بأسعار النفط.", en: "Dominated by Aramco; tied to oil prices." } },
  { name: { ar: "المواد الأساسية", en: "Materials" }, note: { ar: "بتروكيماويات وأسمنت مثل سابك.", en: "Petrochemicals and cement, like SABIC." } },
  { name: { ar: "الاتصالات", en: "Telecom" }, note: { ar: "شركات مستقرّة وموزّعة للأرباح غالباً.", en: "Stable firms that often pay dividends." } },
  { name: { ar: "الرعاية الصحّية", en: "Healthcare" }, note: { ar: "مستشفيات وخدمات طبية.", en: "Hospitals and medical services." } },
  { name: { ar: "التجزئة", en: "Retail" }, note: { ar: "متاجر وسلع استهلاكية.", en: "Stores and consumer goods." } },
  { name: { ar: "العقار", en: "Real Estate" }, note: { ar: "تطوير عقاري وصناديق ريت.", en: "Developers and REIT funds." } },
  { name: { ar: "التأمين", en: "Insurance" }, note: { ar: "عدد كبير من الشركات المتنافسة.", en: "Many competing companies." } },
];

export const saudiBlocks: Block[] = [
  {
    type: "p",
    text: {
      ar: "السوق المالية السعودية «تداول» (المعروفة أيضاً بالسوق المالية السعودية Saudi Exchange) هي البورصة الوحيدة في المملكة ومن أكبر أسواق المنطقة. تنقسم إلى سوقين: السوق الرئيسية ومؤشّرها «تاسي»، والسوق الموازية «نمو».",
      en: "The Saudi stock market 'Tadawul' (also the Saudi Exchange) is the Kingdom's sole exchange and one of the region's largest. It splits into two: the Main Market, tracked by 'TASI', and the parallel market 'Nomu'.",
    },
  },
  { type: "h", text: { ar: "السوق الرئيسية ومؤشّر تاسي", en: "The Main Market and TASI" } },
  {
    type: "p",
    text: {
      ar: "«تاسي» (TASI) مؤشّر يلخّص أداء كل الشركات المدرجة في السوق الرئيسية برقم واحد. إذا ارتفع، فذلك يعني أن غالبية الأسهم الكبيرة ارتفعت. هو نبض السوق السعودي الذي تسمع عنه في الأخبار.",
      en: "TASI is an index summarizing all Main Market listed companies in one number. If it rises, most large stocks rose. It's the Saudi market's pulse you hear about in the news.",
    },
  },
  { type: "h", text: { ar: "السوق الموازية «نمو»", en: "The parallel market 'Nomu'" } },
  {
    type: "p",
    text: {
      ar: "«نمو» سوق بشروط إدراج أخف، مخصّص للشركات الأصغر والناشئة. فرصه قد تكون أكبر، لكن مخاطره أعلى وسيولته أقل، ولذلك موجّه للمستثمرين المؤهّلين أكثر من المبتدئين.",
      en: "Nomu is a market with lighter listing requirements, for smaller and emerging companies. Its opportunities can be larger, but its risks are higher and liquidity lower, so it targets qualified investors more than beginners.",
    },
  },
  { type: "h", text: { ar: "كيف يعمل السوق عملياً؟", en: "How the market works in practice" } },
  {
    type: "list",
    items: {
      ar: [
        "التداول من الأحد إلى الخميس، والعطلة الجمعة والسبت.",
        "العملة الريال السعودي (SAR).",
        "تسوية الصفقات تتم خلال يومي عمل (T+2).",
        "تشرف عليه «هيئة السوق المالية» (CMA) لحماية المستثمرين.",
      ],
      en: [
        "Trading runs Sunday to Thursday; the weekend is Friday–Saturday.",
        "The currency is the Saudi Riyal (SAR).",
        "Trades settle within two business days (T+2).",
        "It's overseen by the Capital Market Authority (CMA) to protect investors.",
      ],
    },
  },
  {
    type: "callout",
    tone: "info",
    title: { ar: "الإفصاحات والإعلانات", en: "Disclosures and announcements" },
    text: {
      ar: "الشركات المدرجة ملزمة بنشر نتائجها المالية وأي خبر جوهري عبر موقع تداول الرسمي. هذا «الإفصاح» مصدرك الأول والموثوق للمعلومة — لا الإشاعات.",
      en: "Listed companies must publish their financial results and any material news via Tadawul's official site. This 'disclosure' is your first, trustworthy source — not rumors.",
    },
  },
  { type: "h", text: { ar: "كيف تبحث عن شركة سعودية؟", en: "How to research a Saudi company" } },
  {
    type: "list",
    ordered: true,
    items: {
      ar: [
        "ادخل موقع «تداول» الرسمي وابحث باسم الشركة أو رمزها.",
        "اقرأ آخر قوائم مالية ربع سنوية وسنوية.",
        "راجع الإفصاحات الأخيرة والإعلانات الجوهرية.",
        "طبّق ما تعلّمته في المستوى الثالث: النمو، النقد، الديون، النسب.",
      ],
      en: [
        "Go to Tadawul's official site and search by company name or symbol.",
        "Read the latest quarterly and annual financial statements.",
        "Review recent disclosures and material announcements.",
        "Apply what you learned in level three: growth, cash, debt, ratios.",
      ],
    },
  },
  {
    type: "callout",
    tone: "warn",
    text: {
      ar: "تنبيه: أسماء شركات مثل «أرامكو» و«سابك» تُذكر هنا كأمثلة تعليمية للتعريف بالسوق فقط، وليست توصية بشرائها أو بيعها.",
      en: "Note: company names like 'Aramco' and 'SABIC' are mentioned here as educational examples to introduce the market only — not a recommendation to buy or sell them.",
    },
  },
];

/** ====================== السوق الأمريكي ====================== */
export const usSectors: Sector[] = [
  { name: { ar: "التقنية", en: "Technology" }, note: { ar: "أكبر القطاعات؛ شركات البرمجيات والرقائق.", en: "The biggest sector; software and chip firms." } },
  { name: { ar: "الخدمات المالية", en: "Financials" }, note: { ar: "بنوك وتأمين وبطاقات دفع.", en: "Banks, insurance and payment cards." } },
  { name: { ar: "الرعاية الصحّية", en: "Healthcare" }, note: { ar: "أدوية وأجهزة ومستشفيات.", en: "Pharma, devices and hospitals." } },
  { name: { ar: "الاستهلاكي", en: "Consumer" }, note: { ar: "تجزئة وسلع ومطاعم.", en: "Retail, goods and restaurants." } },
  { name: { ar: "الطاقة", en: "Energy" }, note: { ar: "نفط وغاز وطاقة متجدّدة.", en: "Oil, gas and renewables." } },
  { name: { ar: "الصناعة", en: "Industrials" }, note: { ar: "طيران وآلات ولوجستيات.", en: "Aerospace, machinery and logistics." } },
  { name: { ar: "الاتصالات والإعلام", en: "Communication" }, note: { ar: "منصّات ومحتوى واتصالات.", en: "Platforms, media and telecom." } },
  { name: { ar: "المرافق", en: "Utilities" }, note: { ar: "كهرباء وماء — قطاع دفاعي.", en: "Electricity and water — a defensive sector." } },
];

export const usBlocks: Block[] = [
  {
    type: "p",
    text: {
      ar: "السوق الأمريكي أكبر سوق أسهم في العالم. فيه بورصتان رئيسيتان: «نيويورك» (NYSE) الأعرق، و«نازداك» (NASDAQ) الأشهر بشركات التقنية. آلاف الشركات من كل العالم مدرجة فيهما.",
      en: "The US market is the world's largest stock market. It has two main exchanges: the 'NYSE' (the oldest) and the 'NASDAQ' (famed for tech). Thousands of companies worldwide are listed on them.",
    },
  },
  { type: "h", text: { ar: "المؤشّرات الثلاثة الكبرى", en: "The three big indices" } },
  {
    type: "list",
    items: {
      ar: [
        "S&P 500: أشهر مؤشّر، يضم أكبر ٥٠٠ شركة أمريكية — أفضل ملخّص لصحّة السوق.",
        "داو جونز: ٣٠ شركة عملاقة عريقة، مؤشّر تاريخي.",
        "ناسداك المركّب: يغلب عليه القطاع التقني.",
      ],
      en: [
        "S&P 500: the most famous index, the 500 largest US firms — the best summary of market health.",
        "Dow Jones: 30 giant, storied companies, a historic index.",
        "Nasdaq Composite: dominated by the tech sector.",
      ],
    },
  },
  {
    type: "callout",
    tone: "info",
    title: { ar: "صناديق المؤشّرات (ETFs)", en: "Index funds (ETFs)" },
    text: {
      ar: "بدل شراء ٥٠٠ سهم، يمكن شراء صندوق واحد يتبع مؤشّر S&P 500، فتملك جزءاً صغيراً من كلّها دفعة واحدة. هذي فكرة الصناديق المتداولة ETF: تنويع فوري وتكلفة منخفضة.",
      en: "Instead of buying 500 stocks, you can buy one fund tracking the S&P 500, owning a small slice of all of them at once. That's the idea of ETFs: instant diversification at low cost.",
    },
  },
  { type: "h", text: { ar: "الإفصاحات: ملفات SEC", en: "Disclosures: SEC filings" } },
  {
    type: "p",
    text: {
      ar: "تخضع الشركات الأمريكية لهيئة «SEC». تنشر تقاريرها في ملفات معروفة: «10-K» (التقرير السنوي المفصّل) و«10-Q» (الربعي). كلها متاحة مجاناً للجميع في قاعدة «EDGAR» الرسمية — كنز للباحث.",
      en: "US companies answer to the 'SEC'. They publish reports in well-known filings: the '10-K' (detailed annual report) and the '10-Q' (quarterly). All are free to everyone in the official 'EDGAR' database — a researcher's treasure.",
    },
  },
  { type: "h", text: { ar: "الفيدرالي والفائدة والتضخّم", en: "The Fed, rates and inflation" } },
  {
    type: "p",
    text: {
      ar: "«الفيدرالي» هو البنك المركزي الأمريكي. قراراته برفع الفائدة أو خفضها تحرّك الأسواق في العالم كلّه، بما فيها السعودي بسبب ربط الريال بالدولار. لهذا يتابع المستثمرون اجتماعاته باهتمام بالغ.",
      en: "The 'Fed' is the US central bank. Its decisions to raise or cut rates move markets worldwide — including Saudi Arabia's, due to the riyal's dollar peg. That's why investors watch its meetings so closely.",
    },
  },
  {
    type: "compare",
    title: { ar: "السوق السعودي مقابل الأمريكي", en: "Saudi vs. US market" },
    a: { ar: "السعودي (تداول)", en: "Saudi (Tadawul)" },
    b: { ar: "الأمريكي", en: "US" },
    rows: [
      { label: { ar: "أيام التداول", en: "Trading days" }, a: { ar: "الأحد–الخميس", en: "Sun–Thu" }, b: { ar: "الاثنين–الجمعة", en: "Mon–Fri" } },
      { label: { ar: "العملة", en: "Currency" }, a: { ar: "الريال", en: "Riyal" }, b: { ar: "الدولار", en: "Dollar" } },
      { label: { ar: "الحجم", en: "Size" }, a: { ar: "الأكبر إقليمياً", en: "Largest in the region" }, b: { ar: "الأكبر عالمياً", en: "Largest globally" } },
      { label: { ar: "الرقيب", en: "Regulator" }, a: { ar: "هيئة السوق المالية", en: "CMA" }, b: { ar: "SEC", en: "SEC" } },
      { label: { ar: "مصدر الإفصاح", en: "Disclosure source" }, a: { ar: "موقع تداول", en: "Tadawul site" }, b: { ar: "قاعدة EDGAR", en: "EDGAR database" } },
    ],
  },
  {
    type: "callout",
    tone: "warn",
    text: {
      ar: "الوصول للسوق الأمريكي من خارج أمريكا له متطلّبات (وسيط يتيح ذلك، وأحياناً ضرائب ونماذج). وكل الأسماء هنا أمثلة تعريفية لا توصيات.",
      en: "Accessing the US market from abroad has requirements (a broker that allows it, sometimes taxes and forms). All names here are introductory examples, not recommendations.",
    },
  },
];
