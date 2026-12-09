import type { Level } from "./types";

/** المستوى الثالث — التحليل الأساسي. */
export const level3: Level = {
  id: 3,
  title: { ar: "التحليل الأساسي", en: "Fundamental Analysis" },
  subtitle: {
    ar: "اقرأ القوائم المالية والنِّسب لتعرف القيمة الحقيقية للشركة.",
    en: "Read financial statements and ratios to find a company's true value.",
  },
  lessons: [
    {
      id: "income-statement",
      level: 3,
      title: { ar: "قائمة الدخل", en: "The income statement" },
      summary: {
        ar: "تقرير يحكي قصّة ربح الشركة خلال فترة: كم دخل وكم صرف وكم بقي.",
        en: "A report telling the company's profit story over a period: what came in, went out, and stayed.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "قائمة الدخل مثل كشف حساب لمدّة ثلاثة أشهر أو سنة. تبدأ بالإيراد في الأعلى، وتنزل خصماً بعد خصم حتى تصل لصافي الربح. تعلّمنا شكلها في المستوى الثاني، والآن نقرأها كمحلّلين.",
            en: "The income statement is like a statement covering three months or a year. It starts with revenue at the top and descends, subtraction by subtraction, to net profit. We saw its shape in level two; now we read it like analysts.",
          },
        },
        { type: "figure", kind: "income-statement", caption: { ar: "طبقات قائمة الدخل", en: "The income statement's layers" } },
        {
          type: "formula",
          name: { ar: "هامش صافي الربح", en: "Net profit margin" },
          formula: "Net Margin = Net Profit ÷ Revenue × 100%",
          explain: {
            ar: "كم ريالاً صافياً يبقى من كل ١٠٠ ريال مبيعات. هامش ١٥٪ يعني تبقى ١٥ من كل ١٠٠.",
            en: "How many net riyals remain from every 100 in sales. A 15% margin means 15 remain from every 100.",
          },
        },
        {
          type: "example",
          title: { ar: "اقرأها معي", en: "Read it with me" },
          text: {
            ar: "شركة إيرادها ١٠٠٠ وصافي ربحها ٢٠٠. الهامش ٢٠٪ — ممتاز. لو العام الماضي كان ١٥٪، فهي تتحسّن في التحكّم بالتكاليف. الاتجاه عبر السنين أهم من رقم سنة واحدة.",
            en: "A company with revenue 1000 and net profit 200 has a 20% margin — excellent. If last year it was 15%, it's improving cost control. The trend across years matters more than one year's number.",
          },
        },
        {
          type: "quiz",
          question: { ar: "شركتان ربحهما الصافي ١٠٠. (أ) إيرادها ٥٠٠، (ب) إيرادها ٢٠٠٠. أيّهما أكفأ في تحويل المبيعات لربح؟", en: "Two firms each net 100. A: revenue 500, B: revenue 2000. Which turns sales into profit more efficiently?" },
          options: {
            ar: ["الشركة (أ) هامشها ٢٠٪", "الشركة (ب) هامشها ٥٪", "متساويتان"],
            en: ["Company A, 20% margin", "Company B, 5% margin", "They're equal"],
          },
          correct: 0,
          explain: {
            ar: "هامش (أ) = ١٠٠÷٥٠٠ = ٢٠٪، و(ب) = ٥٪. (أ) أكفأ رغم تساوي الربح المطلق.",
            en: "A's margin = 100÷500 = 20%; B's = 5%. A is more efficient despite equal absolute profit.",
          },
        },
      ],
      takeaways: {
        ar: [
          "قائمة الدخل: من الإيراد إلى صافي الربح خلال فترة.",
          "هامش صافي الربح = صافي الربح ÷ الإيراد.",
          "الاتجاه عبر السنين أهم من رقم سنة واحدة.",
        ],
        en: [
          "The income statement runs from revenue to net profit over a period.",
          "Net margin = net profit ÷ revenue.",
          "The multi-year trend beats one year's number.",
        ],
      },
    },
    {
      id: "balance-sheet",
      level: 3,
      title: { ar: "الميزانية العمومية", en: "The balance sheet" },
      summary: {
        ar: "صورة لحظية: ما تملكه الشركة، وما عليها، وما يخصّ المساهمين.",
        en: "A snapshot: what the company owns, what it owes, and what belongs to shareholders.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "إن كانت قائمة الدخل «فيلماً» عن فترة، فالميزانية «صورة» في لحظة. تقوم على معادلة واحدة لا تختل أبداً: ما تملكه = ما عليك + حقّ الملّاك.",
            en: "If the income statement is a 'movie' over a period, the balance sheet is a 'photo' at a moment. It rests on one equation that never breaks: what you own = what you owe + owners' equity.",
          },
        },
        { type: "figure", kind: "balance-sheet", caption: { ar: "الأصول = الخصوم + حقوق الملكية", en: "Assets = liabilities + equity" } },
        {
          type: "formula",
          name: { ar: "المعادلة المحاسبية", en: "The accounting equation" },
          formula: "Assets = Liabilities + Shareholders' Equity",
          explain: {
            ar: "الأصول (نقد، مبانٍ، مخزون) تساوي الديون زائد ما يخصّ المساهمين فعلاً.",
            en: "Assets (cash, buildings, inventory) equal debts plus what truly belongs to shareholders.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "الأصول: كل ما تملكه الشركة وله قيمة.",
              "الخصوم: كل ما عليها من ديون والتزامات.",
              "حقوق الملكية: الأصول ناقص الخصوم — نصيب المساهمين الصافي.",
            ],
            en: [
              "Assets: everything the company owns that has value.",
              "Liabilities: all its debts and obligations.",
              "Equity: assets minus liabilities — shareholders' net share.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "شركة أصولها ١٠٠ وخصومها ٧٠. حقوق الملكية =", en: "A company has assets 100 and liabilities 70. Equity =" },
          options: { ar: ["١٧٠", "٣٠", "٧٠"], en: ["170", "30", "70"] },
          correct: 1,
          explain: {
            ar: "حقوق الملكية = الأصول ناقص الخصوم = ١٠٠ ناقص ٧٠ = ٣٠.",
            en: "Equity = assets − liabilities = 100 − 70 = 30.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الميزانية صورة لحظية للمركز المالي.",
          "الأصول = الخصوم + حقوق الملكية، دائماً.",
          "حقوق الملكية نصيب المساهمين الصافي.",
        ],
        en: [
          "The balance sheet is a snapshot of financial position.",
          "Assets = liabilities + equity, always.",
          "Equity is shareholders' net share.",
        ],
      },
    },
    {
      id: "cashflow-statement",
      level: 3,
      title: { ar: "قائمة التدفّقات النقدية", en: "The cash flow statement" },
      summary: {
        ar: "تتبّع النقد الحقيقي داخلاً وخارجاً — أصعب قائمة على التجميل.",
        en: "It tracks real cash in and out — the hardest statement to dress up.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "ذكرنا أن «النقد هو الملك». هذي القائمة تريك من أين جاء النقد وإلى أين ذهب، مقسوماً لثلاثة أنشطة. يصعب تجميلها لأن النقد إمّا دخل أو لا.",
            en: "We said 'cash is king'. This statement shows where cash came from and went, split into three activities. It's hard to dress up because cash either came in or didn't.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: {
            ar: [
              "النشاط التشغيلي: نقد من صميم عمل الشركة (الأهم).",
              "النشاط الاستثماري: شراء/بيع أصول ومعدّات.",
              "النشاط التمويلي: اقتراض، سداد ديون، توزيعات.",
            ],
            en: [
              "Operating: cash from the core business (the most important).",
              "Investing: buying/selling assets and equipment.",
              "Financing: borrowing, repaying debt, dividends.",
            ],
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "علامة صحّة قوية: نقد تشغيلي موجب ومتنامٍ. يعني العمل الأساسي ذاته يولّد نقداً، لا الاقتراض.",
            en: "A strong health sign: positive and growing operating cash. It means the core business itself generates cash, not borrowing.",
          },
        },
        {
          type: "quiz",
          question: { ar: "أي نشاط يكشف أن عمل الشركة الأساسي يولّد نقداً؟", en: "Which activity shows the core business generates cash?" },
          options: { ar: ["التمويلي", "التشغيلي", "الاستثماري"], en: ["Financing", "Operating", "Investing"] },
          correct: 1,
          explain: {
            ar: "النقد التشغيلي الموجب أقوى دليل على صحّة العمل الأساسي.",
            en: "Positive operating cash is the strongest sign of a healthy core business.",
          },
        },
      ],
      takeaways: {
        ar: [
          "ثلاثة أنشطة: تشغيلي، استثماري، تمويلي.",
          "النقد التشغيلي الموجب المتنامي أهم إشارة.",
          "أصعب قائمة على التجميل لأن النقد حقيقة.",
        ],
        en: [
          "Three activities: operating, investing, financing.",
          "Positive, growing operating cash is the key sign.",
          "Hardest statement to fake because cash is factual.",
        ],
      },
    },
    {
      id: "eps-pe",
      level: 3,
      title: { ar: "ربحية السهم ومكرّر الربحية (EPS و P/E)", en: "EPS and the P/E ratio" },
      summary: {
        ar: "أشهر رقمين يُسأل عنهما: كم يربح السهم؟ وهل سعره غالٍ؟",
        en: "The two most-asked numbers: how much does a share earn, and is its price expensive?",
      },
      minutes: 8,
      blocks: [
        {
          type: "formula",
          name: { ar: "ربحية السهم (EPS)", en: "Earnings per share (EPS)" },
          formula: "EPS = Net Profit ÷ Number of Shares",
          explain: {
            ar: "نصيب السهم الواحد من صافي ربح الشركة. أرباح ١٠٠ مليون على ٥٠ مليون سهم = ٢ لكل سهم.",
            en: "A single share's slice of net profit. 100M profit over 50M shares = 2 per share.",
          },
        },
        {
          type: "formula",
          name: { ar: "مكرّر الربحية (P/E)", en: "Price-to-earnings (P/E)" },
          formula: "P/E = Share Price ÷ EPS",
          explain: {
            ar: "كم ريالاً تدفع مقابل كل ريال أرباح. سعر ٢٠ وربحية سهم ٢ = مكرّر ١٠.",
            en: "How many riyals you pay for each riyal of earnings. Price 20, EPS 2 = P/E of 10.",
          },
        },
        {
          type: "p",
          text: {
            ar: "المكرّر يجاوب سؤالاً بديهياً: «كم سنة من الأرباح الحالية يلزم لأسترد ثمن السهم؟». مكرّر ١٠ يعني ١٠ سنوات تقريباً (بثبات الأرباح). المرتفع جداً يعني السوق يتوقّع نمواً كبيراً — أو أن السهم مبالغ فيه.",
            en: "The P/E answers an intuitive question: 'How many years of current earnings to recoup the share's price?' A P/E of 10 means roughly 10 years (if earnings hold). A very high one means the market expects big growth — or the stock is overpriced.",
          },
        },
        {
          type: "callout",
          tone: "warn",
          title: { ar: "لا تقارن تفّاحاً بموزة", en: "Don't compare apples to bananas" },
          text: {
            ar: "المكرّر يُقارن بين شركات نفس القطاع فقط. مكرّر بنك لا يُقارن بمكرّر شركة تقنية ناشئة؛ طبيعتهما مختلفة.",
            en: "P/E compares companies within the same sector only. A bank's P/E shouldn't be compared to a young tech firm's; their natures differ.",
          },
        },
        {
          type: "quiz",
          question: { ar: "سهم سعره ٦٠ وربحية سهمه ٣. مكرّر الربحية =", en: "A share priced 60 with EPS 3 has a P/E of =" },
          options: { ar: ["٢٠", "٥", "١٨٠"], en: ["20", "5", "180"] },
          correct: 0,
          explain: {
            ar: "P/E = السعر ÷ ربحية السهم = ٦٠ ÷ ٣ = ٢٠.",
            en: "P/E = price ÷ EPS = 60 ÷ 3 = 20.",
          },
        },
      ],
      takeaways: {
        ar: [
          "EPS = صافي الربح ÷ عدد الأسهم.",
          "P/E = السعر ÷ ربحية السهم: كم تدفع مقابل الأرباح.",
          "قارن المكرّر داخل نفس القطاع فقط.",
        ],
        en: [
          "EPS = net profit ÷ share count.",
          "P/E = price ÷ EPS: what you pay per unit of earnings.",
          "Compare P/E only within the same sector.",
        ],
      },
    },
    {
      id: "roe-roic",
      level: 3,
      title: { ar: "العائد على حقوق الملكية ورأس المال (ROE و ROIC)", en: "ROE and ROIC" },
      summary: {
        ar: "مقياس جودة: كم ربحاً تصنع الشركة من كل ريال وُضع فيها؟",
        en: "A quality gauge: how much profit does the company make from each riyal put into it?",
      },
      minutes: 7,
      blocks: [
        {
          type: "formula",
          name: { ar: "العائد على حقوق الملكية (ROE)", en: "Return on equity (ROE)" },
          formula: "ROE = Net Profit ÷ Shareholders' Equity × 100%",
          explain: {
            ar: "كم ربحاً صنعت الشركة من أموال المساهمين. ROE ٢٠٪ يعني ٢٠ ريالاً ربحاً عن كل ١٠٠ من حقوقهم.",
            en: "How much profit the company made from shareholders' money. A 20% ROE means 20 in profit per 100 of their equity.",
          },
        },
        {
          type: "p",
          text: {
            ar: "ROE مرتفع ومستقرّ عبر السنين إشارة ممتازة: الشركة تُجيد تحويل أموال المساهمين إلى أرباح. لكن انتبه — قد يرتفع ROE بسبب ديون كثيرة لا بسبب كفاءة حقيقية.",
            en: "A high, stable ROE across years is an excellent sign: the company turns shareholders' money into profit well. But beware — ROE can be inflated by heavy debt rather than true efficiency.",
          },
        },
        {
          type: "callout",
          tone: "info",
          text: {
            ar: "هنا يأتي ROIC (العائد على رأس المال المستثمَر): يحسب العائد على كل الأموال المستخدمة (حقوق + ديون)، فيعطي صورة أنظف من أثر الاقتراض.",
            en: "That's where ROIC (return on invested capital) comes in: it measures return on all capital used (equity + debt), giving a cleaner picture free of the borrowing effect.",
          },
        },
        {
          type: "quiz",
          question: { ar: "شركة صافي ربحها ٣٠ وحقوق ملكيتها ١٥٠. ROE =", en: "Net profit 30, equity 150. ROE =" },
          options: { ar: ["٢٠٪", "٥٪", "٥٠٪"], en: ["20%", "5%", "50%"] },
          correct: 0,
          explain: {
            ar: "ROE = ٣٠ ÷ ١٥٠ = ٢٠٪.",
            en: "ROE = 30 ÷ 150 = 20%.",
          },
        },
      ],
      takeaways: {
        ar: [
          "ROE = الربح ÷ حقوق الملكية: كفاءة استخدام أموال المساهمين.",
          "ROE مرتفع مستقرّ ممتاز، لكن قد تضخّمه الديون.",
          "ROIC يصحّح ذلك بحساب كل رأس المال.",
        ],
        en: [
          "ROE = profit ÷ equity: efficiency of using shareholders' money.",
          "A high, stable ROE is great, but debt can inflate it.",
          "ROIC corrects this by counting all capital.",
        ],
      },
    },
    {
      id: "debt-to-equity",
      level: 3,
      title: { ar: "نسبة الدين إلى حقوق الملكية", en: "Debt-to-equity ratio" },
      summary: {
        ar: "كم تعتمد الشركة على الاقتراض مقابل أموال ملّاكها؟",
        en: "How much does the company lean on borrowing versus its owners' money?",
      },
      minutes: 6,
      blocks: [
        {
          type: "formula",
          name: { ar: "الدين إلى حقوق الملكية", en: "Debt-to-equity" },
          formula: "D/E = Total Debt ÷ Shareholders' Equity",
          explain: {
            ar: "نسبة أقلّ من ١ تعني حقوق الملكية أكبر من الديون (أكثر أماناً غالباً).",
            en: "A ratio below 1 means equity exceeds debt (usually safer).",
          },
        },
        {
          type: "p",
          text: {
            ar: "ليست كل الديون سيئة، لكن النسبة العالية تجعل الشركة هشّة أمام ارتفاع الفائدة أو تراجع المبيعات. القطاعات تختلف: البنوك بطبيعتها تعمل بنسب دين عالية، فلا تقارنها بشركة صناعية.",
            en: "Not all debt is bad, but a high ratio makes a company fragile against rising rates or falling sales. Sectors differ: banks naturally run high debt ratios, so don't compare them to a manufacturer.",
          },
        },
        {
          type: "quiz",
          question: { ar: "نسبة دين إلى حقوق ملكية = ٣. هذا يعني…", en: "A debt-to-equity of 3 means…" },
          options: {
            ar: ["الديون ثلاثة أضعاف حقوق الملكية", "حقوق الملكية ثلاثة أضعاف الديون", "لا ديون عليها"],
            en: ["Debt is triple the equity", "Equity is triple the debt", "It has no debt"],
          },
          correct: 0,
          explain: {
            ar: "النسبة = الديون ÷ حقوق الملكية = ٣ تعني الديون أكبر بثلاث مرّات — اعتماد عالٍ على الاقتراض.",
            en: "Ratio = debt ÷ equity = 3 means debt is three times larger — heavy reliance on borrowing.",
          },
        },
      ],
      takeaways: {
        ar: [
          "D/E = إجمالي الدين ÷ حقوق الملكية.",
          "نسبة أقلّ من ١ أكثر أماناً غالباً.",
          "قارن داخل القطاع؛ البنوك استثناء طبيعي.",
        ],
        en: [
          "D/E = total debt ÷ equity.",
          "Below 1 is usually safer.",
          "Compare within a sector; banks are a natural exception.",
        ],
      },
    },
    {
      id: "free-cash-flow",
      level: 3,
      title: { ar: "التدفّق النقدي الحر (FCF)", en: "Free cash flow (FCF)" },
      summary: {
        ar: "النقد المتبقّي فعلاً بعد أن تنفق الشركة على بقائها ونموّها.",
        en: "The cash truly left after the company spends on staying alive and growing.",
      },
      minutes: 6,
      blocks: [
        {
          type: "formula",
          name: { ar: "التدفّق النقدي الحر", en: "Free cash flow" },
          formula: "FCF = Operating Cash Flow − Capital Expenditures",
          explain: {
            ar: "النقد التشغيلي ناقص ما أُنفق على المعدّات والأصول. هذا النقد «الحر» للتوزيعات وسداد الديون والنمو.",
            en: "Operating cash minus spending on equipment and assets. This 'free' cash funds dividends, debt repayment and growth.",
          },
        },
        {
          type: "p",
          text: {
            ar: "FCF من أصدق مقاييس الجودة. شركة تولّد نقداً حرّاً وفيراً تملك حرّية: توزّع، تسدّد ديونها، تشتري منافسين، أو تستثمر — كلّه دون اقتراض جديد.",
            en: "FCF is among the most honest quality measures. A company generating ample free cash has freedom: pay dividends, repay debt, buy rivals, or invest — all without fresh borrowing.",
          },
        },
        {
          type: "quiz",
          question: { ar: "نقد تشغيلي ٥٠٠ وإنفاق رأسمالي ٢٠٠. FCF =", en: "Operating cash 500, capex 200. FCF =" },
          options: { ar: ["٧٠٠", "٣٠٠", "٢٠٠"], en: ["700", "300", "200"] },
          correct: 1,
          explain: {
            ar: "FCF = ٥٠٠ ناقص ٢٠٠ = ٣٠٠.",
            en: "FCF = 500 − 200 = 300.",
          },
        },
      ],
      takeaways: {
        ar: [
          "FCF = النقد التشغيلي ناقص الإنفاق الرأسمالي.",
          "النقد الحر يعطي الشركة حرّية القرار.",
          "من أصدق مقاييس الجودة.",
        ],
        en: [
          "FCF = operating cash minus capex.",
          "Free cash gives a company decision freedom.",
          "One of the most honest quality measures.",
        ],
      },
    },
    {
      id: "valuation-basics",
      level: 3,
      title: { ar: "أساسيات التقييم والنمو", en: "Valuation and growth basics" },
      summary: {
        ar: "الفرق بين «شركة جيدة» و«سهم جيد»: السعر مقابل القيمة.",
        en: "The gap between 'a good company' and 'a good stock': price versus value.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "أهم درس في المستوى كلّه: الشركة الممتازة قد تكون استثماراً سيئاً لو اشتريتها بسعر مبالغ فيه. التقييم هو فنّ تقدير القيمة الحقيقية ومقارنتها بالسعر المعروض.",
            en: "The most important lesson of the whole level: a great company can be a bad investment if you buy it at an inflated price. Valuation is the art of estimating true value and comparing it to the offered price.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "نمو الإيراد والأرباح يبرّر مكرّراً أعلى، لكن حتى النمو له سعر معقول.",
              "قارن مكرّر الشركة بمتوسّط قطاعها وبتاريخها.",
              "لا تعتمد على رقم واحد؛ اجمع نموّاً، وهامشاً، ونقداً حرّاً، وديناً.",
            ],
            en: [
              "Revenue and earnings growth justify a higher P/E, but even growth has a fair price.",
              "Compare the company's P/E to its sector average and its own history.",
              "Don't rely on one number; combine growth, margin, free cash and debt.",
            ],
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: { ar: "قاعدة تبقى معك", en: "A rule to keep" },
          text: {
            ar: "«السعر ما تدفعه، والقيمة ما تحصل عليه». هدف المستثمر أن تكون القيمة أكبر من السعر.",
            en: "'Price is what you pay; value is what you get.' The investor's aim: value greater than price.",
          },
        },
        {
          type: "exercise",
          prompt: {
            ar: "شركتان متطابقتان تماماً، لكن سهم الأولى مكرّره ١٢ والثانية ٣٥، بنفس النمو. أيّهما أفضل شراءً ولماذا؟",
            en: "Two identical companies, but one trades at P/E 12 and the other at 35, with the same growth. Which is the better buy and why?",
          },
          hint: { ar: "تدفع أقل مقابل نفس الأرباح والنمو.", en: "You pay less for the same earnings and growth." },
          answer: {
            ar: "الأولى (مكرّر ١٢): تحصل على نفس الشركة ونفس النمو بسعر أرخص لكل ريال أرباح. هذا جوهر «القيمة مقابل السعر».",
            en: "The first (P/E 12): you get the same company and growth at a cheaper price per riyal of earnings. That's the essence of 'value vs. price'.",
          },
        },
      ],
      takeaways: {
        ar: [
          "شركة ممتازة بسعر مبالغ = استثمار سيئ.",
          "التقييم يقارن القيمة الحقيقية بالسعر.",
          "اجمع عدّة مقاييس، ولا تعتمد رقماً واحداً.",
        ],
        en: [
          "A great company at an inflated price = a bad investment.",
          "Valuation compares true value to price.",
          "Combine several measures; don't rely on one.",
        ],
      },
    },
  ],
};
