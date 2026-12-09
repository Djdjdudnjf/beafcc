import type { Bi } from "./curriculum/types";

/**
 * القاموس المالي: مصطلحات ثنائية اللغة.
 * كل مصطلح: الكلمة بالإنجليزية، ترجمتها العربية، شرح مبسّط، مثال، ومصطلحات مرتبطة.
 */
export type Term = {
  en: string;
  ar: string;
  category: TermCategory;
  def: Bi;
  example: Bi;
  related: string[];
};

export type TermCategory = "basics" | "statements" | "ratios" | "technical" | "market" | "risk";

export const categories: { id: TermCategory; label: Bi }[] = [
  { id: "basics", label: { ar: "الأساسيات", en: "Basics" } },
  { id: "statements", label: { ar: "القوائم المالية", en: "Financial statements" } },
  { id: "ratios", label: { ar: "النِّسب المالية", en: "Financial ratios" } },
  { id: "technical", label: { ar: "التحليل الفنّي", en: "Technical analysis" } },
  { id: "market", label: { ar: "السوق والاقتصاد", en: "Market & economy" } },
  { id: "risk", label: { ar: "المحفظة والمخاطر", en: "Portfolio & risk" } },
];

export const terms: Term[] = [
  // ===== الأساسيات =====
  { en: "Stock / Share", ar: "السهم", category: "basics", def: { ar: "حصّة ملكية صغيرة في شركة.", en: "A small ownership slice in a company." }, example: { ar: "امتلاك ١٠ أسهم من شركة يعني أنك شريك صغير فيها.", en: "Owning 10 shares of a company makes you a small partner." }, related: ["Market cap", "Dividend"] },
  { en: "Stock Exchange", ar: "البورصة / السوق المالية", category: "basics", def: { ar: "مكان منظّم يلتقي فيه البائعون والمشترون لتداول الأسهم.", en: "An organized place where buyers and sellers trade shares." }, example: { ar: "«تداول» هي بورصة السوق السعودي.", en: "'Tadawul' is the Saudi exchange." }, related: ["Broker", "Index"] },
  { en: "IPO", ar: "الاكتتاب العام الأولي", category: "basics", def: { ar: "أول بيع لأسهم الشركة لعامة الناس.", en: "A company's first public sale of shares." }, example: { ar: "اكتتاب أرامكو ٢٠١٩ من أكبر الاكتتابات تاريخياً.", en: "Aramco's 2019 IPO was among the largest ever." }, related: ["Primary market"] },
  { en: "Broker", ar: "الوسيط", category: "basics", def: { ar: "جهة مرخّصة تنفّذ أوامر البيع والشراء نيابةً عنك.", en: "A licensed firm that executes buy/sell orders for you." }, example: { ar: "تشتري السهم عبر تطبيق الوسيط لا من البورصة مباشرة.", en: "You buy via a broker's app, not the exchange directly." }, related: ["Commission"] },
  { en: "Dividend", ar: "التوزيعات (الأرباح الموزّعة)", category: "basics", def: { ar: "جزء من أرباح الشركة يُوزّع نقداً على المساهمين.", en: "Part of a company's profit paid in cash to shareholders." }, example: { ar: "توزيع ريالين عن كل سهم يعطيك ٢٠٠ ريال عن ١٠٠ سهم.", en: "A 2 dividend per share gives 200 on 100 shares." }, related: ["Dividend yield"] },
  { en: "Market Cap", ar: "القيمة السوقية", category: "basics", def: { ar: "حجم الشركة = سعر السهم × عدد الأسهم.", en: "Company size = share price × number of shares." }, example: { ar: "سهم ١٠ ريالات × مليار سهم = ١٠ مليارات قيمة سوقية.", en: "10 × 1B shares = 10B market cap." }, related: ["Large cap", "Small cap"] },
  { en: "Ticker", ar: "رمز التداول", category: "basics", def: { ar: "اختصار يرمز للشركة في السوق.", en: "A short code representing a company in the market." }, example: { ar: "AAPL رمز شركة آبل.", en: "AAPL is Apple's ticker." }, related: ["Stock"] },
  { en: "Portfolio", ar: "المحفظة", category: "basics", def: { ar: "مجموع استثماراتك كلها في مكان واحد.", en: "The sum of all your investments in one place." }, example: { ar: "محفظة من ٥ شركات في قطاعات مختلفة.", en: "A portfolio of 5 companies across sectors." }, related: ["Diversification"] },
  { en: "Investing", ar: "الاستثمار", category: "basics", def: { ar: "امتلاك أصول لسنوات بناءً على قيمتها.", en: "Owning assets for years based on their value." }, example: { ar: "شراء شركة قوية والاحتفاظ بها خمس سنوات.", en: "Buying a strong company and holding it five years." }, related: ["Speculation"] },
  { en: "Speculation", ar: "المضاربة", category: "basics", def: { ar: "محاولة الربح من حركة السعر القصيرة.", en: "Trying to profit from short-term price moves." }, example: { ar: "شراء سهم صباحاً لبيعه بعد ساعة.", en: "Buying a stock in the morning to sell within an hour." }, related: ["Investing", "Volatility"] },
  { en: "Bull Market", ar: "السوق الصاعد", category: "basics", def: { ar: "فترة ترتفع فيها الأسعار عموماً.", en: "A period when prices are generally rising." }, example: { ar: "تفاؤل واسع ونموّ مستمرّ في الأسعار.", en: "Broad optimism and steady price growth." }, related: ["Bear market"] },
  { en: "Bear Market", ar: "السوق الهابط", category: "basics", def: { ar: "فترة تنخفض فيها الأسعار بنسبة كبيرة.", en: "A period when prices fall significantly." }, example: { ar: "هبوط السوق ٢٠٪ أو أكثر عن قمّته.", en: "A market dropping 20% or more from its peak." }, related: ["Bull market"] },

  // ===== القوائم المالية =====
  { en: "Revenue", ar: "الإيراد", category: "statements", def: { ar: "إجمالي ما دخل من المبيعات (أعلى سطر).", en: "Total sales income (the top line)." }, example: { ar: "بيع ١٠٠٠ وحدة بـ ١٠ = إيراد ١٠٠٠٠.", en: "Selling 1,000 units at 10 = 10,000 revenue." }, related: ["Net profit", "Gross profit"] },
  { en: "Net Profit", ar: "صافي الربح", category: "statements", def: { ar: "ما يتبقّى بعد خصم كل المصروفات والضرائب.", en: "What remains after all expenses and taxes." }, example: { ar: "إيراد ١٠٠٠ ناقص مصروفات ٨٠٠ = صافي ٢٠٠.", en: "Revenue 1,000 minus expenses 800 = 200 net." }, related: ["Revenue", "Net margin"] },
  { en: "Gross Profit", ar: "الربح الإجمالي", category: "statements", def: { ar: "الإيراد ناقص تكلفة البضاعة المباعة.", en: "Revenue minus the cost of goods sold." }, example: { ar: "إيراد ١٠٠ وتكلفة ٦٠ = إجمالي ٤٠.", en: "Revenue 100, cost 60 = gross 40." }, related: ["Revenue"] },
  { en: "Income Statement", ar: "قائمة الدخل", category: "statements", def: { ar: "تقرير أرباح الشركة خلال فترة.", en: "A report of the company's profit over a period." }, example: { ar: "تبدأ بالإيراد وتنتهي بصافي الربح.", en: "Starts with revenue, ends with net profit." }, related: ["Balance sheet", "Cash flow"] },
  { en: "Balance Sheet", ar: "الميزانية العمومية", category: "statements", def: { ar: "صورة لحظية: الأصول = الخصوم + حقوق الملكية.", en: "A snapshot: assets = liabilities + equity." }, example: { ar: "أصول ١٠٠ وخصوم ٧٠ = حقوق ملكية ٣٠.", en: "Assets 100, liabilities 70 = equity 30." }, related: ["Assets", "Equity"] },
  { en: "Cash Flow Statement", ar: "قائمة التدفّقات النقدية", category: "statements", def: { ar: "تتبّع النقد الداخل والخارج فعلياً.", en: "Tracks actual cash in and out." }, example: { ar: "تنقسم: تشغيلي، استثماري، تمويلي.", en: "Split into operating, investing, financing." }, related: ["Free cash flow"] },
  { en: "Assets", ar: "الأصول", category: "statements", def: { ar: "كل ما تملكه الشركة وله قيمة.", en: "Everything the company owns that has value." }, example: { ar: "نقد، مبانٍ، معدّات، مخزون.", en: "Cash, buildings, equipment, inventory." }, related: ["Liabilities"] },
  { en: "Liabilities", ar: "الخصوم", category: "statements", def: { ar: "كل ما على الشركة من ديون والتزامات.", en: "All the company's debts and obligations." }, example: { ar: "قروض بنكية ومستحقّات للموردين.", en: "Bank loans and amounts owed to suppliers." }, related: ["Assets", "Debt"] },
  { en: "Equity", ar: "حقوق الملكية", category: "statements", def: { ar: "الأصول ناقص الخصوم: نصيب المساهمين الصافي.", en: "Assets minus liabilities: shareholders' net share." }, example: { ar: "أصول ١٠٠ وخصوم ٦٠ = حقوق ٤٠.", en: "Assets 100, liabilities 60 = equity 40." }, related: ["Balance sheet", "ROE"] },
  { en: "EPS", ar: "ربحية السهم", category: "statements", def: { ar: "صافي الربح ÷ عدد الأسهم.", en: "Net profit ÷ number of shares." }, example: { ar: "ربح ١٠٠ مليون على ٥٠ مليون سهم = ٢.", en: "100M profit over 50M shares = 2." }, related: ["P/E", "Net profit"] },
  { en: "Free Cash Flow", ar: "التدفّق النقدي الحر", category: "statements", def: { ar: "النقد التشغيلي ناقص الإنفاق الرأسمالي.", en: "Operating cash minus capital spending." }, example: { ar: "نقد تشغيلي ٥٠٠ وإنفاق ٢٠٠ = حر ٣٠٠.", en: "Operating 500, capex 200 = FCF 300." }, related: ["Cash flow statement"] },
  { en: "Capex", ar: "الإنفاق الرأسمالي", category: "statements", def: { ar: "ما تنفقه الشركة على أصول ومعدّات طويلة الأمد.", en: "Spending on long-term assets and equipment." }, example: { ar: "بناء مصنع جديد إنفاق رأسمالي.", en: "Building a new factory is capex." }, related: ["Free cash flow"] },

  // ===== النِّسب =====
  { en: "P/E Ratio", ar: "مكرّر الربحية", category: "ratios", def: { ar: "السعر ÷ ربحية السهم: كم تدفع مقابل الأرباح.", en: "Price ÷ EPS: what you pay per unit of earnings." }, example: { ar: "سعر ٢٠ وربحية ٢ = مكرّر ١٠.", en: "Price 20, EPS 2 = P/E 10." }, related: ["EPS", "Valuation"] },
  { en: "ROE", ar: "العائد على حقوق الملكية", category: "ratios", def: { ar: "الربح ÷ حقوق الملكية: كفاءة استخدام أموال المساهمين.", en: "Profit ÷ equity: efficiency of using shareholders' money." }, example: { ar: "ربح ٣٠ وحقوق ١٥٠ = ٢٠٪.", en: "Profit 30, equity 150 = 20%." }, related: ["ROIC", "Equity"] },
  { en: "ROIC", ar: "العائد على رأس المال المستثمَر", category: "ratios", def: { ar: "العائد على كل رأس المال (حقوق + ديون).", en: "Return on all capital (equity + debt)." }, example: { ar: "صورة أنظف من ROE لأنها تشمل الديون.", en: "A cleaner picture than ROE as it includes debt." }, related: ["ROE"] },
  { en: "Net Margin", ar: "هامش صافي الربح", category: "ratios", def: { ar: "صافي الربح ÷ الإيراد × ١٠٠٪.", en: "Net profit ÷ revenue × 100%." }, example: { ar: "ربح ٢٠٠ وإيراد ١٠٠٠ = هامش ٢٠٪.", en: "Profit 200, revenue 1,000 = 20% margin." }, related: ["Gross profit"] },
  { en: "Debt-to-Equity", ar: "نسبة الدين إلى حقوق الملكية", category: "ratios", def: { ar: "إجمالي الدين ÷ حقوق الملكية.", en: "Total debt ÷ equity." }, example: { ar: "أقل من ١ أكثر أماناً غالباً.", en: "Below 1 is usually safer." }, related: ["Liabilities"] },
  { en: "Dividend Yield", ar: "عائد التوزيع", category: "ratios", def: { ar: "التوزيع السنوي ÷ السعر × ١٠٠٪.", en: "Annual dividend ÷ price × 100%." }, example: { ar: "توزيع ٤ وسعر ١٠٠ = عائد ٤٪.", en: "Dividend 4, price 100 = 4% yield." }, related: ["Dividend"] },
  { en: "P/B Ratio", ar: "مكرّر القيمة الدفترية", category: "ratios", def: { ar: "السعر ÷ القيمة الدفترية للسهم.", en: "Price ÷ book value per share." }, example: { ar: "يُستخدم كثيراً مع البنوك.", en: "Often used with banks." }, related: ["Equity"] },
  { en: "Valuation", ar: "التقييم", category: "ratios", def: { ar: "تقدير القيمة الحقيقية للشركة ومقارنتها بالسعر.", en: "Estimating a company's true value vs. its price." }, example: { ar: "«السعر ما تدفعه، والقيمة ما تحصل عليه».", en: "'Price is what you pay; value is what you get.'" }, related: ["P/E ratio"] },

  // ===== التحليل الفنّي =====
  { en: "Candlestick", ar: "الشمعة اليابانية", category: "technical", def: { ar: "تلخّص افتتاح وإغلاق وأعلى وأدنى سعر لفترة.", en: "Summarizes open, close, high and low for a period." }, example: { ar: "خضراء = إغلاق أعلى، حمراء = إغلاق أدنى.", en: "Green = higher close, red = lower close." }, related: ["Trend"] },
  { en: "Support", ar: "الدعم", category: "technical", def: { ar: "مستوى سعري يجد عنده الهبوط مشترين يوقفونه.", en: "A price level where falls meet buyers who halt them." }, example: { ar: "السعر يرتدّ لأعلى كلما لمس الدعم.", en: "Price bounces up whenever it touches support." }, related: ["Resistance"] },
  { en: "Resistance", ar: "المقاومة", category: "technical", def: { ar: "مستوى سعري يجد عنده الصعود بائعين يوقفونه.", en: "A level where climbs meet sellers who stop them." }, example: { ar: "السعر يتراجع كلما اقترب من المقاومة.", en: "Price pulls back as it nears resistance." }, related: ["Support"] },
  { en: "Trend", ar: "الاتجاه", category: "technical", def: { ar: "الوجهة العامة للسعر: صاعد، هابط، أو عرضي.", en: "The price's general direction: up, down or sideways." }, example: { ar: "صاعد = قمم وقيعان أعلى.", en: "Up = higher highs and lows." }, related: ["Moving average"] },
  { en: "Moving Average", ar: "المتوسّط المتحرّك", category: "technical", def: { ar: "متوسّط الأسعار يُنعّم الضجيج ويُظهر الاتجاه.", en: "An average of prices smoothing noise to show trend." }, example: { ar: "متوسّط ٥٠ يوماً شائع لمتابعة الاتجاه.", en: "A 50-day average is common for trend-following." }, related: ["Trend"] },
  { en: "RSI", ar: "مؤشّر القوّة النسبية", category: "technical", def: { ar: "يقيس الزخم بين ٠ و١٠٠.", en: "Measures momentum between 0 and 100." }, example: { ar: "فوق ٧٠ تشبّع شرائي، تحت ٣٠ بيعي.", en: "Above 70 overbought, below 30 oversold." }, related: ["MACD"] },
  { en: "MACD", ar: "الماكد", category: "technical", def: { ar: "يقارن متوسّطين لإظهار تسارع الاتجاه.", en: "Compares two averages to show trend acceleration." }, example: { ar: "تقاطع خطّيه إشارة زخم.", en: "Its lines crossing is a momentum signal." }, related: ["RSI"] },
  { en: "Volume", ar: "حجم التداول", category: "technical", def: { ar: "عدد الأسهم المتداولة في فترة.", en: "Number of shares traded in a period." }, example: { ar: "حركة بحجم كبير أصدق من حجم ضعيف.", en: "A move on big volume is more genuine." }, related: ["Liquidity"] },

  // ===== السوق والاقتصاد =====
  { en: "Index", ar: "المؤشّر", category: "market", def: { ar: "رقم يلخّص أداء مجموعة أسهم.", en: "A number summarizing a group of stocks." }, example: { ar: "«تاسي» مؤشّر السوق السعودي.", en: "'TASI' is the Saudi market index." }, related: ["ETF"] },
  { en: "ETF", ar: "صندوق المؤشّرات المتداول", category: "market", def: { ar: "صندوق يتبع مؤشّراً فتملك جزءاً من كل شركاته.", en: "A fund tracking an index, owning a slice of all its firms." }, example: { ar: "صندوق يتبع S&P 500 يعطيك ٥٠٠ شركة دفعة واحدة.", en: "An S&P 500 ETF gives you 500 firms at once." }, related: ["Index", "Diversification"] },
  { en: "Inflation", ar: "التضخّم", category: "market", def: { ar: "ارتفاع الأسعار عبر الزمن فيقلّ ما يشتريه النقد.", en: "Prices rising over time, so money buys less." }, example: { ar: "ما يشتريه ١٠٠ ريال اليوم أقل من قبل.", en: "100 buys less today than before." }, related: ["Interest rate"] },
  { en: "Interest Rate", ar: "سعر الفائدة", category: "market", def: { ar: "سعر «استئجار» المال؛ تحدّده البنوك المركزية.", en: "The 'rent' price of money, set by central banks." }, example: { ar: "رفع الفائدة يغلّي الاقتراض على الشركات.", en: "Rate hikes make borrowing pricier for firms." }, related: ["Inflation", "Fed"] },
  { en: "The Fed", ar: "الاحتياطي الفيدرالي", category: "market", def: { ar: "البنك المركزي الأمريكي؛ قراراته تحرّك العالم.", en: "The US central bank; its decisions move the world." }, example: { ar: "فائدة السعودية مرتبطة به بسبب ربط الريال بالدولار.", en: "Saudi rates track it due to the dollar peg." }, related: ["Interest rate"] },
  { en: "SEC", ar: "هيئة الأوراق المالية الأمريكية", category: "market", def: { ar: "الرقيب على السوق الأمريكي.", en: "The US market regulator." }, example: { ar: "الشركات تنشر تقاريرها في قاعدة EDGAR.", en: "Companies file reports in the EDGAR database." }, related: ["Disclosure"] },
  { en: "CMA", ar: "هيئة السوق المالية", category: "market", def: { ar: "الرقيب على السوق السعودي.", en: "The Saudi market regulator." }, example: { ar: "تحمي المستثمرين وتنظّم الإفصاحات.", en: "Protects investors and regulates disclosures." }, related: ["Disclosure"] },
  { en: "Disclosure", ar: "الإفصاح", category: "market", def: { ar: "نشر الشركة لنتائجها وأخبارها الجوهرية رسمياً.", en: "A company officially publishing its results and material news." }, example: { ar: "مصدرك الموثوق للمعلومة لا الإشاعات.", en: "Your trusted source — not rumors." }, related: ["SEC", "CMA"] },
  { en: "Economic Cycle", ar: "الدورة الاقتصادية", category: "market", def: { ar: "تناوب الاقتصاد بين توسّع وركود وتعافٍ.", en: "The economy alternating between expansion, recession and recovery." }, example: { ar: "قطاعات دفاعية تصمد في الركود.", en: "Defensive sectors hold up in recessions." }, related: ["Recession"] },
  { en: "Recession", ar: "الركود", category: "market", def: { ar: "فترة تباطؤ اقتصادي وانكماش في النشاط.", en: "A period of economic slowdown and shrinking activity." }, example: { ar: "تتراجع أرباح كثير من الشركات.", en: "Many companies' profits decline." }, related: ["Economic cycle"] },

  // ===== المحفظة والمخاطر =====
  { en: "Diversification", ar: "التنويع", category: "risk", def: { ar: "توزيع الأموال على شركات وقطاعات لتقليل الخطر.", en: "Spreading money across companies and sectors to cut risk." }, example: { ar: "لو تعثّر قطاع لا تنهار محفظتك كلها.", en: "If one sector stumbles, your whole portfolio doesn't collapse." }, related: ["Portfolio", "Risk"] },
  { en: "Risk", ar: "المخاطرة", category: "risk", def: { ar: "احتمال خسارة جزء من المال أو كلّه.", en: "The chance of losing part or all of your money." }, example: { ar: "العائد الأعلى يأتي بمخاطرة أعلى دائماً.", en: "Higher return always comes with higher risk." }, related: ["Return", "Volatility"] },
  { en: "Return", ar: "العائد", category: "risk", def: { ar: "ما ربحته أو خسرته نسبةً لما استثمرته.", en: "What you gained or lost relative to what you invested." }, example: { ar: "ربح ١٠ من استثمار ١٠٠ = عائد ١٠٪.", en: "A gain of 10 on 100 = a 10% return." }, related: ["Risk"] },
  { en: "Volatility", ar: "التقلّب", category: "risk", def: { ar: "مقدار تذبذب السعر صعوداً وهبوطاً.", en: "How much a price swings up and down." }, example: { ar: "سهم يتحرّك ٥٪ يومياً عالي التقلّب.", en: "A stock moving 5% daily is highly volatile." }, related: ["Risk"] },
  { en: "Liquidity", ar: "السيولة", category: "risk", def: { ar: "سهولة بيع السهم بسرعة دون تأثير كبير على سعره.", en: "How easily you can sell fast without moving the price much." }, example: { ar: "الأسهم الكبيرة أعلى سيولة غالباً.", en: "Large stocks are usually more liquid." }, related: ["Volume"] },
  { en: "Moat", ar: "الخندق (الميزة التنافسية)", category: "risk", def: { ar: "ما يحمي أرباح الشركة من المنافسين.", en: "What protects a company's profits from competitors." }, example: { ar: "علامة قوية أو أثر شبكة.", en: "A strong brand or a network effect." }, related: ["Competitive advantage"] },
  { en: "Loss Aversion", ar: "تجنّب الخسارة", category: "risk", def: { ar: "انحياز يجعل ألم الخسارة أقوى من متعة الربح.", en: "A bias making a loss hurt more than a gain pleases." }, example: { ar: "نتمسّك بالسهم الخاسر خوفاً من تثبيت الخسارة.", en: "We cling to a losing stock to avoid locking the loss." }, related: ["Behavioral finance"] },
  { en: "Behavioral Finance", ar: "التمويل السلوكي", category: "risk", def: { ar: "دراسة أثر نفسية الإنسان على قراراته المالية.", en: "The study of how psychology affects financial decisions." }, example: { ar: "الخوف والطمع يحرّكان السوق.", en: "Fear and greed drive the market." }, related: ["Loss aversion"] },
  { en: "Compounding", ar: "الفائدة المركبة", category: "risk", def: { ar: "نموّ المال على المال، فيتسارع مع الوقت.", en: "Money growing on money, accelerating over time." }, example: { ar: "أرباح تُعاد استثمارها تولّد أرباحاً جديدة.", en: "Reinvested gains generate new gains." }, related: ["Return"] },
];
