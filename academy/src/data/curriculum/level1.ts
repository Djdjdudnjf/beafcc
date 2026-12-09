import type { Level } from "./types";

/** المستوى الأول — المبتدئ من الصفر. */
export const level1: Level = {
  id: 1,
  title: { ar: "المبتدئ من الصفر", en: "Absolute Beginner" },
  subtitle: {
    ar: "تبدأ من لا شيء: ما السهم؟ ما السوق؟ وكيف يتحرّك السعر؟",
    en: "Start from nothing: what's a stock, what's a market, and why prices move.",
  },
  lessons: [
    {
      id: "what-is-a-stock",
      level: 1,
      title: { ar: "ما هو السهم؟", en: "What is a stock?" },
      summary: {
        ar: "السهم حصة صغيرة تملكها في شركة حقيقية. نفهم معناها بمثال بسيط.",
        en: "A stock is a small slice of ownership in a real company. We'll see it with a simple example.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "تخيّل محل عصير يملكه صديقك. احتاج فلوس يفتح فرعاً ثانياً، فقسّم محله إلى ١٠٠ قطعة صغيرة وباع لك قطعة واحدة. صرت تملك ١٪ من المحل. القطعة هذي اسمها «سهم».",
            en: "Picture a juice shop your friend owns. He needs money for a second branch, so he splits the shop into 100 small pieces and sells you one. Now you own 1% of the shop. That piece is a 'stock' (a share).",
          },
        },
        {
          type: "p",
          text: {
            ar: "السهم في البورصة نفس الفكرة بالضبط، بس الشركة أكبر بكثير — مثل أرامكو أو آبل — ومقسّمة إلى ملايين وأحياناً مليارات الأسهم. لمّا تشتري سهماً، صرت شريكاً صغيراً في الشركة، لك نصيب من أرباحها ومن نموّها.",
            en: "A stock on an exchange is exactly the same idea, just with a much bigger company — like Aramco or Apple — split into millions, sometimes billions, of shares. When you buy one, you become a tiny partner, with a share of the company's profits and growth.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: { ar: "الفكرة باختصار", en: "In one line" },
          text: {
            ar: "سهم = ملكية جزء صغير من شركة. كثرة الأسهم التي تملكها = حصّة أكبر.",
            en: "A share = owning a small part of a company. More shares = a bigger slice.",
          },
        },
        {
          type: "h",
          text: { ar: "ليش الناس تشتري أسهماً؟", en: "Why do people buy stocks?" },
        },
        {
          type: "list",
          items: {
            ar: [
              "ليكبر رأس مالهم لو كبرت الشركة وارتفع سعر السهم.",
              "ليأخذوا جزءاً من الأرباح الموزّعة (نتعلّمها لاحقاً).",
              "ليملكوا جزءاً من شركات يؤمنون بمستقبلها.",
            ],
            en: [
              "To grow their money if the company grows and the share price rises.",
              "To receive a portion of distributed profits (we'll cover this later).",
              "To own a piece of companies they believe in.",
            ],
          },
        },
        {
          type: "example",
          title: { ar: "مثال واقعي", en: "A real example" },
          text: {
            ar: "لو اشتريت سهماً بـ ١٠٠ ريال، وبعد سنة صارت الشركة أكبر وطلب الناس سهمها، قد يصير سعره ١٣٠ ريالاً. الفرق (٣٠ ريالاً) ربح على الورق ما لم تبع. والعكس صحيح: قد ينزل إلى ٨٠.",
            en: "If you buy a share for 100 SAR and a year later the company has grown and people want its stock, the price might become 130 SAR. The 30 SAR difference is a paper gain until you sell. The reverse is also true: it could drop to 80.",
          },
        },
        {
          type: "callout",
          tone: "warn",
          title: { ar: "انتبه", en: "Heads up" },
          text: {
            ar: "السعر يرتفع وينزل. ملكية السهم ليست ضماناً للربح، وهذا طبيعي في كل الأسواق.",
            en: "Prices go up and down. Owning a share is no guarantee of profit — that's normal in every market.",
          },
        },
        {
          type: "quiz",
          question: {
            ar: "لمّا تشتري سهماً واحداً من شركة، أنت في الحقيقة…",
            en: "When you buy one share of a company, you actually…",
          },
          options: {
            ar: [
              "أقرضت الشركة مبلغاً سترجعه كاملاً",
              "أصبحت مالكاً لجزء صغير من الشركة",
              "استأجرت مكاناً في مقرّها",
            ],
            en: [
              "Lent the company money it will fully repay",
              "Became the owner of a small part of the company",
              "Rented a spot in its headquarters",
            ],
          },
          correct: 1,
          explain: {
            ar: "السهم ملكية لا قرض. القرض شيء مختلف اسمه «السند»، نشرحه لاحقاً.",
            en: "A share is ownership, not a loan. A loan is a different thing called a 'bond', covered later.",
          },
        },
      ],
      takeaways: {
        ar: [
          "السهم = حصّة ملكية صغيرة في شركة حقيقية.",
          "تربح لو كبرت الشركة أو وزّعت أرباحاً، وتخسر لو نزل سعرها.",
          "ملكية السهم ليست قرضاً وليست ضماناً للربح.",
        ],
        en: [
          "A share = a small ownership slice in a real company.",
          "You gain if the company grows or pays profits, and lose if its price falls.",
          "Owning a share is not a loan and not a guarantee of profit.",
        ],
      },
    },

    {
      id: "what-is-an-exchange",
      level: 1,
      title: { ar: "ما هي البورصة (سوق الأسهم)؟", en: "What is a stock exchange?" },
      summary: {
        ar: "المكان المنظّم الذي يلتقي فيه البائع والمشتري لتداول الأسهم بأمان.",
        en: "The organized place where buyers and sellers meet to trade shares safely.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "البورصة مثل سوق كبير، لكن بدل الخضار والفواكه، البضاعة فيه أسهم شركات. المشترون والبائعون يلتقون — إلكترونياً اليوم — ويتفقون على السعر. في السعودية اسمها «تداول»، وفي أمريكا أشهرها «نيويورك» و«نازداك».",
            en: "An exchange is like a big marketplace, but instead of fruit and vegetables, the goods are company shares. Buyers and sellers meet — electronically today — and agree on a price. In Saudi Arabia it's 'Tadawul'; in the US the most famous are the 'NYSE' and 'NASDAQ'.",
          },
        },
        {
          type: "h",
          text: { ar: "ليش نحتاج بورصة أصلاً؟", en: "Why do we even need an exchange?" },
        },
        {
          type: "list",
          items: {
            ar: [
              "تجمع كل البائعين والمشترين في مكان واحد، فتلقى من يبيعك أو يشتري منك بسرعة.",
              "تضع قواعد ورقابة تمنع الغش وتحمي أموال الناس.",
              "تعرض الأسعار للجميع بشفافية، فما أحد يبيعك بسعر مغشوش.",
            ],
            en: [
              "It gathers all buyers and sellers in one place, so you quickly find someone to trade with.",
              "It sets rules and oversight that prevent fraud and protect people's money.",
              "It shows prices to everyone transparently, so no one sells to you at a rigged price.",
            ],
          },
        },
        {
          type: "p",
          text: {
            ar: "النقطة المهمة: البورصة لا تملك الأسهم ولا تحدّد أسعارها. هي فقط «الملعب» المنظّم. السعر يتحدّد من اتفاق المشترين والبائعين، وهذا موضوع درسنا بعد القادم.",
            en: "Key point: the exchange doesn't own the shares or set their prices. It's just the organized 'playing field'. The price comes from buyers and sellers agreeing — the subject of our lesson after next.",
          },
        },
        {
          type: "compare",
          title: { ar: "السوق الأولي مقابل السوق الثانوي", en: "Primary vs. secondary market" },
          a: { ar: "السوق الأولي", en: "Primary market" },
          b: { ar: "السوق الثانوي", en: "Secondary market" },
          rows: [
            {
              label: { ar: "متى؟", en: "When?" },
              a: { ar: "أول مرة تبيع الشركة أسهمها (الاكتتاب)", en: "The first time a company sells shares (IPO)" },
              b: { ar: "كل يوم بعد ذلك بين المستثمرين", en: "Every day after, between investors" },
            },
            {
              label: { ar: "من يأخذ الفلوس؟", en: "Who gets the money?" },
              a: { ar: "الشركة نفسها", en: "The company itself" },
              b: { ar: "المستثمر الذي باع سهمه", en: "The investor who sold the share" },
            },
          ],
        },
        {
          type: "quiz",
          question: {
            ar: "ما الدور الحقيقي للبورصة؟",
            en: "What is the exchange's real role?",
          },
          options: {
            ar: [
              "تحدّد أسعار الأسهم بنفسها",
              "تنظّم مكان اللقاء بين البائع والمشتري وتراقبه",
              "تضمن لك ربحاً في كل صفقة",
            ],
            en: [
              "It sets share prices itself",
              "It organizes and supervises the meeting place for buyers and sellers",
              "It guarantees you a profit on every trade",
            ],
          },
          correct: 1,
          explain: {
            ar: "البورصة منظّم ورقيب، لا مُسعّر ولا ضامن. السعر من السوق نفسه.",
            en: "The exchange is an organizer and regulator — not a pricer or guarantor. Price comes from the market itself.",
          },
        },
      ],
      takeaways: {
        ar: [
          "البورصة سوق منظّم يلتقي فيه البائع والمشتري بأمان وشفافية.",
          "«تداول» في السعودية، و«نيويورك» و«نازداك» في أمريكا.",
          "البورصة لا تملك الأسهم ولا تحدّد الأسعار.",
        ],
        en: [
          "An exchange is an organized market where buyers and sellers meet safely and transparently.",
          "'Tadawul' in Saudi Arabia; the 'NYSE' and 'NASDAQ' in the US.",
          "The exchange doesn't own shares or set prices.",
        ],
      },
    },

    {
      id: "how-companies-go-public",
      level: 1,
      title: { ar: "كيف تصبح الشركة مدرجة؟ (الاكتتاب)", en: "How companies go public (IPO)" },
      summary: {
        ar: "رحلة الشركة من ملكية خاصة إلى بيع أسهمها لعامة الناس لأول مرة.",
        en: "A company's move from private ownership to selling shares to the public for the first time.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "أغلب الشركات تبدأ «خاصة»: يملكها المؤسّس وعدد قليل من الشركاء. لمّا تكبر وتحتاج أموالاً ضخمة للتوسّع، قد تقرّر بيع جزء منها للناس عبر البورصة. هذي العملية اسمها «الاكتتاب العام الأولي» أو IPO.",
            en: "Most companies start 'private': owned by the founder and a few partners. When they grow and need large sums to expand, they may decide to sell part of the company to the public through the exchange. This is the 'Initial Public Offering', or IPO.",
          },
        },
        { type: "figure", kind: "ipo-flow", caption: { ar: "خطوات تحوّل الشركة إلى مدرجة", en: "Steps of a company going public" } },
        {
          type: "h",
          text: { ar: "ليش تطرح الشركة أسهمها؟", en: "Why does a company list its shares?" },
        },
        {
          type: "list",
          items: {
            ar: [
              "تجمع أموالاً كبيرة لتبني مصانع أو تدخل أسواقاً جديدة.",
              "يقدر المؤسّسون والمستثمرون الأوائل يبيعون جزءاً من حصصهم.",
              "تكسب سمعة وثقة أكبر لأنها صارت تحت رقابة ومكشوفة للجميع.",
            ],
            en: [
              "To raise large sums to build factories or enter new markets.",
              "Founders and early investors can sell part of their stakes.",
              "It gains reputation and trust, now regulated and visible to everyone.",
            ],
          },
        },
        {
          type: "example",
          title: { ar: "مثال تتذكّره", en: "An example you'll remember" },
          text: {
            ar: "اكتتاب أرامكو سنة ٢٠١٩ كان من أكبر الاكتتابات في التاريخ. قبله كانت الشركة مملوكة للدولة بالكامل، وبعده صار بإمكان الناس العاديين شراء حصص صغيرة فيها عبر تداول.",
            en: "Aramco's 2019 IPO was one of the largest in history. Before it, the company was fully state-owned; after it, ordinary people could buy small stakes through Tadawul.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: { ar: "معلومة تميّزك", en: "A point that sets you apart" },
          text: {
            ar: "في الاكتتاب، الفلوس تذهب للشركة لتنمو. بعد ذلك، لمّا تتداول الأسهم يومياً، الفلوس تنتقل بين المستثمرين ولا تصل الشركة.",
            en: "In the IPO, the money goes to the company to grow. After that, as shares trade daily, money moves between investors and doesn't reach the company.",
          },
        },
        {
          type: "quiz",
          question: { ar: "في لحظة الاكتتاب، إلى أين تذهب أموال المشترين؟", en: "At the IPO moment, where does buyers' money go?" },
          options: {
            ar: ["إلى الشركة لتموّل نموّها", "إلى البورصة كرسوم", "تُحرق ولا تذهب لأحد"],
            en: ["To the company to fund its growth", "To the exchange as fees", "It's burned and goes to no one"],
          },
          correct: 0,
          explain: {
            ar: "الاكتتاب هو السوق الأولي: الشركة تبيع أسهمها وتأخذ المال مباشرة.",
            en: "The IPO is the primary market: the company sells its shares and takes the money directly.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الاكتتاب (IPO) أول بيع لأسهم الشركة لعامة الناس.",
          "تطرح الشركة أسهمها لتجمع أموالاً للتوسّع وتكسب ثقة أكبر.",
          "أموال الاكتتاب تذهب للشركة، وبعده التداول بين المستثمرين.",
        ],
        en: [
          "An IPO is a company's first public sale of shares.",
          "A company lists to raise expansion money and gain trust.",
          "IPO money goes to the company; afterward, trading is between investors.",
        ],
      },
    },

    {
      id: "why-prices-change",
      level: 1,
      title: { ar: "لماذا تتغيّر أسعار الأسهم؟", en: "Why do stock prices change?" },
      summary: {
        ar: "السعر رقصة بين العرض والطلب. نفهم من يحرّكه ولماذا يتذبذب.",
        en: "Price is a dance between supply and demand. We'll see what moves it and why it swings.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "السعر ليس رقماً تحدّده الشركة. هو نتيجة بسيطة: إذا الناس اللي يبون يشترون أكثر من اللي يبون يبيعون، يرتفع السعر. والعكس يخفّضه. هذا هو «العرض والطلب».",
            en: "Price isn't a number the company sets. It's a simple result: if people wanting to buy outnumber those wanting to sell, the price rises. The reverse lowers it. This is 'supply and demand'.",
          },
        },
        { type: "figure", kind: "supply-demand", caption: { ar: "الطلب الأقوى يرفع السعر", en: "Stronger demand lifts the price" } },
        {
          type: "h",
          text: { ar: "وش يخلّي الطلب يزيد أو ينقص؟", en: "What makes demand rise or fall?" },
        },
        {
          type: "list",
          items: {
            ar: [
              "نتائج الشركة: أرباح أعلى من المتوقّع ترفع الحماس.",
              "الأخبار: منتج جديد، صفقة كبيرة، أو مشكلة قانونية.",
              "الاقتصاد ككل: الفائدة والتضخم وأسعار النفط.",
              "مشاعر الناس: الخوف والطمع يحرّكان السوق أكثر مما تتخيّل.",
            ],
            en: [
              "Company results: profits above expectations fuel enthusiasm.",
              "News: a new product, a big deal, or a legal problem.",
              "The wider economy: interest rates, inflation and oil prices.",
              "People's emotions: fear and greed move markets more than you'd think.",
            ],
          },
        },
        {
          type: "example",
          title: { ar: "مثال", en: "Example" },
          text: {
            ar: "تعلن شركة أن أرباحها تضاعفت. فجأة يصير كثيرون يبون السهم، وقليلون يبون يبيعون. الطلب يفوق العرض، فيقفز السعر في دقائق — ليس لأن قيمة المصانع تغيّرت، بل لأن توقّعات الناس تغيّرت.",
            en: "A company announces its profits doubled. Suddenly many want the stock and few want to sell. Demand beats supply, so the price jumps in minutes — not because the factories changed value, but because people's expectations changed.",
          },
        },
        {
          type: "callout",
          tone: "warn",
          text: {
            ar: "لأن المشاعر جزء من المعادلة، السعر على المدى القصير قد يكون غير منطقي. الاستثمار الذكي ينظر لقيمة الشركة الحقيقية لا للضجّة اليومية.",
            en: "Because emotion is part of the equation, short-term price can be irrational. Smart investing looks at a company's real value, not the daily noise.",
          },
        },
        {
          type: "quiz",
          question: { ar: "ارتفع سعر سهم خلال يوم ٨٪ بدون أي خبر عن الشركة. الأقرب أن السبب…", en: "A stock rose 8% in a day with no company news. The likeliest cause is…" },
          options: {
            ar: ["تغيّر عدد مصانعها فجأة", "تغيّر في العرض والطلب ومشاعر المتداولين", "البورصة رفعت السعر"],
            en: ["Its number of factories suddenly changed", "A shift in supply, demand and trader sentiment", "The exchange raised the price"],
          },
          correct: 1,
          explain: {
            ar: "على المدى القصير، التحرّك غالباً من العرض/الطلب والمشاعر، لا من تغيّر فعلي في أصول الشركة.",
            en: "Short-term moves usually come from supply/demand and sentiment, not from a real change in the company's assets.",
          },
        },
      ],
      takeaways: {
        ar: [
          "السعر نتيجة العرض والطلب، لا رقم تحدّده الشركة.",
          "تحرّكه النتائج والأخبار والاقتصاد ومشاعر الناس.",
          "المدى القصير مليء بالضجيج؛ انظر للقيمة الحقيقية.",
        ],
        en: [
          "Price results from supply and demand — not a number the company sets.",
          "It's driven by results, news, the economy and sentiment.",
          "The short term is noisy; look at real value.",
        ],
      },
    },

    {
      id: "dividends",
      level: 1,
      title: { ar: "ما هي الأرباح الموزّعة؟", en: "What are dividends?" },
      summary: {
        ar: "جزء من أرباح الشركة يُوزّع نقداً على المالكين. متى؟ وكم؟",
        en: "A slice of company profits paid in cash to owners. When? And how much?",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "لمّا تربح الشركة، أمامها خياران: تعيد استثمار الربح لتكبر أكثر، أو توزّع جزءاً منه نقداً على المساهمين. الجزء الموزّع اسمه «التوزيعات» أو dividends.",
            en: "When a company profits, it has two options: reinvest the profit to grow more, or distribute part of it in cash to shareholders. The distributed part is called 'dividends'.",
          },
        },
        {
          type: "example",
          title: { ar: "مثال بالأرقام", en: "A numeric example" },
          text: {
            ar: "تملك ١٠٠ سهم في شركة، وأعلنت توزيع ريالين عن كل سهم. يدخل حسابك ٢٠٠ ريال، بدون ما تبيع أي سهم. هذا دخل من مجرد الملكية.",
            en: "You own 100 shares in a company that declares a 2 SAR dividend per share. 200 SAR lands in your account without selling a single share. That's income from ownership alone.",
          },
        },
        {
          type: "h",
          text: { ar: "هل كل الشركات توزّع؟", en: "Do all companies pay dividends?" },
        },
        {
          type: "p",
          text: {
            ar: "لا. الشركات الناضجة والمستقرّة (مثل البنوك والاتصالات) غالباً توزّع. أما الشركات الشابة سريعة النمو فتفضّل إعادة استثمار كل ربحها لتكبر، فلا توزّع — وهذا ليس عيباً، بل اختيار استراتيجي.",
            en: "No. Mature, stable companies (like banks and telecoms) often pay. Young, fast-growing companies prefer to reinvest all profit to grow, so they don't pay — and that's not a flaw, it's a strategic choice.",
          },
        },
        {
          type: "stat",
          label: { ar: "عائد التوزيع (مثال)", en: "Dividend yield (example)" },
          value: "4%",
          note: {
            ar: "يعني: لو السهم ١٠٠ ريال ووزّع ٤ ريالات سنوياً، فعائد التوزيع ٤٪.",
            en: "Means: if a share is 100 SAR and pays 4 SAR a year, the dividend yield is 4%.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "عائد توزيع مرتفع جداً أحياناً إشارة خطر، لا فرصة: قد يكون السعر نزل بشدّة لمشكلة في الشركة. لا تنبهر بالرقم وحده.",
            en: "A very high dividend yield is sometimes a danger sign, not an opportunity: the price may have fallen hard due to a company problem. Don't be dazzled by the number alone.",
          },
        },
        {
          type: "quiz",
          question: { ar: "شركة شابة سريعة النمو لا توزّع أرباحاً. هذا غالباً لأن…", en: "A young, fast-growing company pays no dividends. That's usually because…" },
          options: {
            ar: ["ليست رابحة أبداً", "تعيد استثمار أرباحها لتكبر أسرع", "ممنوعة نظاماً من التوزيع"],
            en: ["It's never profitable", "It reinvests profits to grow faster", "It's legally barred from paying"],
          },
          correct: 1,
          explain: {
            ar: "كثير من شركات النمو تختار إعادة الاستثمار بدل التوزيع، وهذا قرار سليم لمرحلتها.",
            en: "Many growth companies choose reinvestment over payouts — a sound choice for their stage.",
          },
        },
      ],
      takeaways: {
        ar: [
          "التوزيعات جزء من الأرباح يصلك نقداً دون بيع أسهمك.",
          "الشركات الناضجة توزّع غالباً، وشركات النمو تعيد الاستثمار.",
          "عائد مرتفع جداً قد يكون إشارة خطر، فافحص السبب.",
        ],
        en: [
          "Dividends are a share of profits paid to you in cash without selling.",
          "Mature firms often pay; growth firms reinvest.",
          "A very high yield can be a warning — check the reason.",
        ],
      },
    },

    {
      id: "market-cap",
      level: 1,
      title: { ar: "ما هي القيمة السوقية؟", en: "What is market capitalization?" },
      summary: {
        ar: "حجم الشركة الحقيقي في البورصة = سعر السهم × عدد الأسهم.",
        en: "A company's true size on the exchange = share price × number of shares.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "خطأ شائع: الناس تظن أن السهم الأغلى سعراً يعني شركة أكبر. غلط. اللي يحدّد حجم الشركة هو «القيمة السوقية»، وهي ناتج ضرب سعر السهم في عدد الأسهم كلها.",
            en: "A common mistake: people think a higher-priced share means a bigger company. Wrong. A company's size is set by its 'market cap' — share price multiplied by the total number of shares.",
          },
        },
        { type: "figure", kind: "market-cap", caption: { ar: "القيمة السوقية = السعر × عدد الأسهم", en: "Market cap = price × share count" } },
        {
          type: "formula",
          name: { ar: "القيمة السوقية", en: "Market Capitalization" },
          formula: "Market Cap = Share Price × Shares Outstanding",
          explain: {
            ar: "سعر السهم مضروباً في عدد الأسهم المُصدَرة. هذا هو السعر النظري لشراء الشركة كاملة.",
            en: "Share price times shares outstanding — the theoretical price to buy the whole company.",
          },
        },
        {
          type: "example",
          title: { ar: "مقارنة توضيحية", en: "An illustrative comparison" },
          text: {
            ar: "شركة (أ) سهمها ٢٠٠ ريالاً ولديها مليون سهم = قيمتها ٢٠٠ مليون. شركة (ب) سهمها ١٠ ريالات ولديها مليار سهم = قيمتها ١٠ مليارات. الأرخص سهماً هي الأكبر بكثير!",
            en: "Company A: share 200 SAR, 1 million shares = 200 million. Company B: share 10 SAR, 1 billion shares = 10 billion. The cheaper share belongs to the far bigger company!",
          },
        },
        {
          type: "h",
          text: { ar: "تصنيف الشركات بالحجم", en: "Sizing companies by cap" },
        },
        {
          type: "list",
          items: {
            ar: [
              "شركات كبيرة (Large Cap): ضخمة ومستقرّة غالباً.",
              "شركات متوسطة (Mid Cap): في طور النمو.",
              "شركات صغيرة (Small Cap): فرص نمو أعلى، ومخاطر أعلى.",
            ],
            en: [
              "Large cap: huge and usually stable.",
              "Mid cap: in a growth phase.",
              "Small cap: higher growth potential, higher risk.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "أي العبارتين صحيحة؟", en: "Which statement is correct?" },
          options: {
            ar: [
              "السهم بـ ٥٠٠ ريالاً شركته أكبر حتماً",
              "حجم الشركة = السعر × عدد الأسهم، لا السعر وحده",
              "عدد الأسهم لا علاقة له بالحجم",
            ],
            en: [
              "A 500 SAR share must belong to a bigger company",
              "Company size = price × share count, not price alone",
              "Share count has nothing to do with size",
            ],
          },
          correct: 1,
          explain: {
            ar: "السعر وحده يخدعك. القيمة السوقية هي المقياس الصحيح للحجم.",
            en: "Price alone misleads you. Market cap is the right measure of size.",
          },
        },
      ],
      takeaways: {
        ar: [
          "القيمة السوقية = سعر السهم × عدد الأسهم.",
          "السعر المرتفع لا يعني شركة أكبر.",
          "نصنّف الشركات: كبيرة ومتوسطة وصغيرة.",
        ],
        en: [
          "Market cap = share price × number of shares.",
          "A high price doesn't mean a bigger company.",
          "We classify companies as large, mid and small cap.",
        ],
      },
    },

    {
      id: "brokers",
      level: 1,
      title: { ar: "الوسطاء: كيف تشتري سهماً فعلاً؟", en: "Brokers: how do you actually buy a share?" },
      summary: {
        ar: "لا تشتري من البورصة مباشرة، بل عبر وسيط مرخّص يوصل أمرك.",
        en: "You don't buy from the exchange directly — a licensed broker routes your order.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "ما تقدر تدخل البورصة وتشتري بنفسك، مثل ما ما تقدر تهبط أرض المطار وتركب طائرة بدون تذكرة. تحتاج «وسيطاً» (broker): جهة مرخّصة تنفّذ أوامر البيع والشراء نيابةً عنك مقابل عمولة بسيطة.",
            en: "You can't walk onto the exchange and buy yourself, just as you can't stroll onto the runway and board a plane without a ticket. You need a 'broker': a licensed firm that executes buy and sell orders on your behalf for a small commission.",
          },
        },
        {
          type: "p",
          text: {
            ar: "في السعودية، الوسطاء غالباً بنوك أو شركات مالية مرخّصة من هيئة السوق المالية. تفتح حساب استثمار، تحوّل فلوسك، وتطلب شراء السهم من تطبيق الوسيط. هو يرسل الأمر إلى تداول وينفّذه.",
            en: "In Saudi Arabia, brokers are usually banks or financial firms licensed by the Capital Market Authority. You open an investment account, transfer money, and request a share purchase from the broker's app. It sends the order to Tadawul and executes it.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: { ar: "مهم جداً لعمرك", en: "Very important at your age" },
          text: {
            ar: "فتح حساب تداول حقيقي له شروط عمرية ونظامية، وغالباً يحتاج وليّ أمر. هذي المنصة للتعلّم والمحاكاة فقط، والتداول الحقيقي يكون ببالغ مسؤول.",
            en: "Opening a real brokerage account has age and legal requirements and usually needs a guardian. This platform is for learning and simulation only; real trading happens with a responsible adult.",
          },
        },
        {
          type: "h",
          text: { ar: "أنواع الأوامر الأساسية", en: "Basic order types" },
        },
        {
          type: "list",
          items: {
            ar: [
              "أمر بسعر السوق: ينفّذ فوراً بأفضل سعر متاح الآن.",
              "أمر محدّد السعر: ينفّذ فقط إذا وصل السعر لرقم تختاره.",
            ],
            en: [
              "Market order: executes immediately at the best available price now.",
              "Limit order: executes only if the price reaches a number you set.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "لماذا نحتاج وسيطاً؟", en: "Why do we need a broker?" },
          options: {
            ar: [
              "لأنه يضمن لنا الربح",
              "لأنه الجهة المرخّصة التي توصل أمرنا إلى البورصة",
              "لأنه يملك الأسهم ويبيعها لنا",
            ],
            en: [
              "Because it guarantees us profit",
              "Because it's the licensed party that routes our order to the exchange",
              "Because it owns the shares and sells them to us",
            ],
          },
          correct: 1,
          explain: {
            ar: "الوسيط ينفّذ أوامرك في السوق، لا يضمن ربحاً ولا يملك الأسهم.",
            en: "A broker executes your orders in the market; it doesn't guarantee profit or own the shares.",
          },
        },
      ],
      takeaways: {
        ar: [
          "تشتري وتبيع عبر وسيط مرخّص، لا من البورصة مباشرة.",
          "الوسيط يأخذ عمولة بسيطة مقابل تنفيذ أوامرك.",
          "الحساب الحقيقي له شروط عمرية ويحتاج وليّ أمر.",
        ],
        en: [
          "You trade through a licensed broker, not directly with the exchange.",
          "The broker takes a small commission to execute your orders.",
          "A real account has age requirements and needs a guardian.",
        ],
      },
    },

    {
      id: "investing-vs-speculation",
      level: 1,
      title: { ar: "الاستثمار مقابل المضاربة", en: "Investing vs. speculation" },
      summary: {
        ar: "الفرق الجوهري بين بناء الثروة بهدوء والمراهنة السريعة.",
        en: "The core difference between calmly building wealth and fast betting.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الكلمتان تبدوان متشابهتين، لكنهما عالمان. المستثمر يشتري حصّة في شركة يفهمها ويبقى سنوات. المضارب يحاول يكسب من حركة السعر خلال أيام أو دقائق، وغالباً لا يهتم بالشركة نفسها.",
            en: "The two words sound similar but are different worlds. An investor buys a stake in a company they understand and holds for years. A speculator tries to profit from price moves over days or minutes, often caring little about the company itself.",
          },
        },
        {
          type: "compare",
          a: { ar: "المستثمر", en: "Investor" },
          b: { ar: "المضارب", en: "Speculator" },
          rows: [
            {
              label: { ar: "المدة", en: "Horizon" },
              a: { ar: "سنوات", en: "Years" },
              b: { ar: "دقائق إلى أسابيع", en: "Minutes to weeks" },
            },
            {
              label: { ar: "الأساس", en: "Basis" },
              a: { ar: "قيمة الشركة وأرباحها", en: "Company value and earnings" },
              b: { ar: "حركة السعر والمشاعر", en: "Price moves and sentiment" },
            },
            {
              label: { ar: "المخاطرة", en: "Risk" },
              a: { ar: "أقل مع الوقت والتنويع", en: "Lower over time, with diversification" },
              b: { ar: "عالية جداً", en: "Very high" },
            },
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: { ar: "الصدق مطلوب", en: "Be honest with yourself" },
          text: {
            ar: "المضاربة قريبة من القمار، وأغلب المضاربين الأفراد يخسرون على المدى الطويل. منصّتنا تعلّمك طريق الاستثمar الواعي، لا المراهنة.",
            en: "Speculation is close to gambling, and most individual speculators lose over the long run. Our platform teaches the path of informed investing, not betting.",
          },
        },
        {
          type: "quiz",
          question: { ar: "شخص يشتري سهماً صباحاً ليبيعه بعد ساعة على أمل قفزة سريعة. هو…", en: "Someone buys a stock in the morning to sell it an hour later hoping for a quick jump. They're a…" },
          options: {
            ar: ["مستثمر طويل الأمد", "مضارب", "موزّع أرباح"],
            en: ["Long-term investor", "Speculator", "Dividend payer"],
          },
          correct: 1,
          explain: {
            ar: "التركيز على حركة السعر خلال ساعات سلوك مضاربة بامتياز.",
            en: "Focusing on price moves over hours is textbook speculation.",
          },
        },
      ],
      takeaways: {
        ar: [
          "المستثمر يملك شركة لسنوات بناءً على قيمتها.",
          "المضارب يراهن على حركة السعر القصيرة.",
          "المضاربة عالية المخاطر وقريبة من القمار.",
        ],
        en: [
          "An investor owns a company for years based on its value.",
          "A speculator bets on short-term price moves.",
          "Speculation is high-risk and close to gambling.",
        ],
      },
    },

    {
      id: "basic-terms",
      level: 1,
      title: { ar: "مصطلحات أساسية تلزمك", en: "Basic terms you'll need" },
      summary: {
        ar: "قاموس صغير يجهّزك للمستوى الثاني: مؤشر، سيولة، محفظة، وغيرها.",
        en: "A mini glossary to ready you for level two: index, liquidity, portfolio and more.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "قبل ما نغوص في الشركات، خلّنا نثبّت كلمات راح تتكرّر كثيراً. اقرأها بهدوء، وما يلزم تحفظها — بتترسّخ مع الاستخدام.",
            en: "Before we dive into companies, let's lock in words you'll hear a lot. Read them calmly; no need to memorize — they'll stick with use.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: {
            ar: [
              "المؤشر: رقم يلخّص أداء مجموعة أسهم، مثل «تاسي» للسوق السعودي.",
              "السيولة: سهولة بيع السهم بسرعة وبدون تأثير كبير على السعر.",
              "المحفظة: مجموع استثماراتك كلها في مكان واحد.",
              "التنويع: توزيع أموالك على شركات وقطاعات مختلفة لتقليل الخطر.",
              "العائد: ما ربحته أو خسرته نسبةً إلى ما استثمرته.",
              "التقلّب: مقدار تذبذب السعر صعوداً وهبوطاً.",
            ],
            en: [
              "Index: a number summarizing a group of stocks, like 'TASI' for the Saudi market.",
              "Liquidity: how easily you can sell a share fast without moving its price much.",
              "Portfolio: the sum of all your investments in one place.",
              "Diversification: spreading money across different companies and sectors to cut risk.",
              "Return: what you gained or lost relative to what you invested.",
              "Volatility: how much a price swings up and down.",
            ],
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "عندنا «قاموس مالي» كامل في المنصّة فيه مئات المصطلحات بأمثلة. ارجع له كل ما صادفت كلمة جديدة.",
            en: "We have a full 'Financial Dictionary' in the platform with hundreds of terms and examples. Return to it whenever you meet a new word.",
          },
        },
        {
          type: "exercise",
          prompt: {
            ar: "بكلماتك أنت: ما الفرق بين «السيولة» و«التقلّب»؟",
            en: "In your own words: what's the difference between 'liquidity' and 'volatility'?",
          },
          hint: {
            ar: "واحدة عن سهولة البيع، والثانية عن حجم تذبذب السعر.",
            en: "One is about ease of selling; the other about how much the price swings.",
          },
          answer: {
            ar: "السيولة = هل أقدر أبيع بسرعة بسعر عادل؟ التقلّب = كم يرتفع وينزل السعر؟ سهم قد يكون سائلاً (سهل البيع) ومتقلّباً (سعره يقفز) في آنٍ واحد.",
            en: "Liquidity = can I sell quickly at a fair price? Volatility = how much does the price move? A stock can be both liquid (easy to sell) and volatile (jumpy) at once.",
          },
        },
      ],
      takeaways: {
        ar: [
          "المؤشر يلخّص أداء مجموعة أسهم (مثل تاسي).",
          "السيولة سهولة البيع، والتقلّب حجم تذبذب السعر.",
          "التنويع يقلّل الخطر بتوزيع الأموال.",
        ],
        en: [
          "An index summarizes a group of stocks (like TASI).",
          "Liquidity is ease of selling; volatility is price swing.",
          "Diversification cuts risk by spreading money.",
        ],
      },
    },
  ],
};
