import type { Level } from "./types";

/** المستوى الثاني — فهم الشركات. */
export const level2: Level = {
  id: 2,
  title: { ar: "فهم الشركات", en: "Understanding Companies" },
  subtitle: {
    ar: "قبل أن تشتري شركة، افهم كيف تكسب المال وأين قوّتها.",
    en: "Before you buy a company, understand how it makes money and where its strength lies.",
  },
  lessons: [
    {
      id: "how-businesses-make-money",
      level: 2,
      title: { ar: "كيف تكسب الشركات المال؟", en: "How do businesses make money?" },
      summary: {
        ar: "الفكرة الأبسط في عالم الأعمال: بِع شيئاً بأكثر مما كلّفك.",
        en: "The simplest idea in business: sell something for more than it cost you.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "كل شركة، مهما كبرت، تعيش على جملة واحدة: تبيع منتجاً أو خدمة بسعر أعلى من تكلفته. الفرق هو الربح. آبل تبيع جوالات، أرامكو تبيع نفطاً، وموبايلي يبيع باقات اتصال.",
            en: "Every company, however big, lives on one sentence: it sells a product or service for more than it costs. The difference is profit. Apple sells phones, Aramco sells oil, Mobily sells connectivity plans.",
          },
        },
        {
          type: "h",
          text: { ar: "طرق جني المال", en: "Ways to earn" },
        },
        {
          type: "list",
          items: {
            ar: [
              "بيع منتج مرّة واحدة (سيارة، جوال).",
              "اشتراك متكرّر (نتفلكس، باقة جوال) — دخل ثابت ومحبوب للمستثمرين.",
              "عمولة على كل عملية (بنك، متجر وسيط).",
              "إعلانات (محرّك بحث، منصّة تواصل).",
            ],
            en: [
              "A one-time product sale (a car, a phone).",
              "A recurring subscription (Netflix, a mobile plan) — steady income investors love.",
              "A commission per transaction (a bank, a marketplace).",
              "Advertising (a search engine, a social platform).",
            ],
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "الدخل المتكرّر (الاشتراكات) أثمن من البيع لمرّة واحدة، لأنه متوقّع ويتكرّر شهرياً دون جهد بيع جديد.",
            en: "Recurring income (subscriptions) is more valuable than one-time sales because it's predictable and repeats monthly without fresh selling effort.",
          },
        },
        {
          type: "quiz",
          question: { ar: "أي مصدر دخل يُعتبر الأكثر استقراراً غالباً؟", en: "Which income source is usually the most stable?" },
          options: {
            ar: ["بيع لمرة واحدة", "اشتراك شهري متكرّر", "صفقة ضخمة نادرة"],
            en: ["A one-time sale", "A recurring monthly subscription", "A rare huge deal"],
          },
          correct: 1,
          explain: {
            ar: "الاشتراك المتكرّر يعطي دخلاً متوقّعاً، وهذا ما يحب المستثمرون رؤيته.",
            en: "Recurring subscriptions give predictable income — exactly what investors like to see.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الربح = سعر البيع ناقص التكلفة.",
          "نماذج الدخل: بيع، اشتراك، عمولة، إعلانات.",
          "الدخل المتكرّر أثمن لأنه متوقّع.",
        ],
        en: [
          "Profit = selling price minus cost.",
          "Income models: sales, subscriptions, commissions, ads.",
          "Recurring income is more valuable because it's predictable.",
        ],
      },
    },
    {
      id: "revenue-expenses-profit",
      level: 2,
      title: { ar: "الإيرادات والمصروفات والأرباح", en: "Revenue, expenses and profit" },
      summary: {
        ar: "ثلاث كلمات تحكم صحّة أي شركة. نرتّبها من الأعلى للأسفل.",
        en: "Three words that govern any company's health. We'll line them up top to bottom.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "تخيّل الأموال تنزل مثل شلال. في الأعلى «الإيراد»: كل ما دخل من المبيعات. ثم نخصم المصروفات طبقةً طبقة، وما يبقى في الأسفل هو «صافي الربح». هذا الناجي في القاع هو الأهم.",
            en: "Picture money flowing like a waterfall. At the top is 'revenue': everything that came in from sales. Then we subtract expenses layer by layer, and what's left at the bottom is 'net profit'. That survivor at the bottom matters most.",
          },
        },
        { type: "figure", kind: "income-statement", caption: { ar: "شلال من الإيراد إلى صافي الربح", en: "Waterfall from revenue to net profit" } },
        {
          type: "list",
          ordered: true,
          items: {
            ar: [
              "الإيراد: إجمالي المبيعات (أعلى سطر).",
              "تكلفة البضاعة: ما صرفته لصنع ما بعته.",
              "الربح الإجمالي = الإيراد ناقص تكلفة البضاعة.",
              "المصروفات التشغيلية: رواتب، تسويق، إيجار.",
              "صافي الربح: ما تبقّى بعد كل شيء وحتى الضرائب.",
            ],
            en: [
              "Revenue: total sales (the top line).",
              "Cost of goods: what you spent to make what you sold.",
              "Gross profit = revenue minus cost of goods.",
              "Operating expenses: salaries, marketing, rent.",
              "Net profit: what's left after everything, including taxes.",
            ],
          },
        },
        {
          type: "callout",
          tone: "warn",
          title: { ar: "خطأ المبتدئين", en: "A beginner trap" },
          text: {
            ar: "إيراد ضخم لا يعني شركة ناجحة. قد تبيع بمليار وتصرف ١.١ مليار فتخسر. انظر دائماً للسطر الأخير: صافي الربح.",
            en: "Huge revenue doesn't mean a successful company. It might sell a billion and spend 1.1 billion — a loss. Always look at the bottom line: net profit.",
          },
        },
        {
          type: "quiz",
          question: { ar: "شركة إيرادها ١٠٠ ومصروفاتها ١٢٠. هي…", en: "A company with revenue 100 and expenses 120 is…" },
          options: {
            ar: ["رابحة لأن إيرادها كبير", "خاسرة لأن مصروفاتها تفوق إيرادها", "متعادلة"],
            en: ["Profitable because revenue is big", "Loss-making because expenses exceed revenue", "Breaking even"],
          },
          correct: 1,
          explain: {
            ar: "صافي الربح = ١٠٠ ناقص ١٢٠ = -٢٠. خسارة رغم الإيراد.",
            en: "Net profit = 100 − 120 = −20. A loss despite the revenue.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الإيراد أعلى سطر، وصافي الربح آخر سطر.",
          "نخصم التكاليف والمصروفات طبقةً طبقة.",
          "الإيراد الكبير وحده لا يعني ربحاً.",
        ],
        en: [
          "Revenue is the top line; net profit is the bottom line.",
          "We subtract costs and expenses layer by layer.",
          "Big revenue alone doesn't mean profit.",
        ],
      },
    },
    {
      id: "business-models",
      level: 2,
      title: { ar: "نماذج الأعمال", en: "Business models" },
      summary: {
        ar: "الطريقة التي ترتّب بها الشركة نفسها لتكسب وتستمر.",
        en: "The way a company arranges itself to earn and endure.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "نموذج العمل هو إجابة سؤال: «كيف تخلق الشركة قيمة، ولمن تبيعها، وكيف تقبض؟». شركتان في نفس المجال قد تختلفان تماماً في النموذج.",
            en: "A business model answers: 'How does the company create value, who does it sell to, and how does it get paid?' Two companies in the same field can differ entirely in model.",
          },
        },
        {
          type: "example",
          title: { ar: "مثال يوضّح الفكرة", en: "An example that clarifies" },
          text: {
            ar: "مطعم يبيع وجبات مباشرة للزبون. وشركة توصيل تطبيقية لا تطبخ شيئاً، بل تأخذ عمولة على كل طلب بين المطاعم والزبائن. نفس القطاع، نموذجان مختلفان تماماً.",
            en: "A restaurant sells meals directly to the customer. A delivery app cooks nothing — it takes a commission on each order between restaurants and customers. Same sector, two very different models.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "من الزبون؟ أفراد أم شركات؟",
              "كيف يصل المنتج إليه؟",
              "هل الدخل لمرّة أم متكرّر؟",
              "ما أكبر تكلفة في النموذج؟",
            ],
            en: [
              "Who is the customer — individuals or businesses?",
              "How does the product reach them?",
              "Is income one-time or recurring?",
              "What's the biggest cost in the model?",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "أفضل سؤال يكشف نموذج عمل شركة هو…", en: "The best question to reveal a company's model is…" },
          options: {
            ar: ["كم عمر الشركة؟", "كيف تكسب المال ومن تبيع له؟", "ما لون شعارها؟"],
            en: ["How old is the company?", "How does it earn and who does it sell to?", "What color is its logo?"],
          },
          correct: 1,
          explain: {
            ar: "جوهر النموذج: مصدر الدخل والعميل وطريقة التسليم.",
            en: "The model's core: income source, customer and delivery method.",
          },
        },
      ],
      takeaways: {
        ar: [
          "نموذج العمل: كيف تخلق القيمة وتقبض مقابلها.",
          "شركات بنفس القطاع قد تختلف جذرياً في النموذج.",
          "اسأل عن العميل ومصدر الدخل وأكبر تكلفة.",
        ],
        en: [
          "A business model: how value is created and paid for.",
          "Same-sector firms can differ radically in model.",
          "Ask about the customer, income source and biggest cost.",
        ],
      },
    },
    {
      id: "moat",
      level: 2,
      title: { ar: "الميزة التنافسية (الخندق)", en: "Competitive advantage (the moat)" },
      summary: {
        ar: "ما الذي يحمي أرباح الشركة من المنافسين؟ شبّهها بخندق حول قلعة.",
        en: "What protects a company's profits from rivals? Think of a moat around a castle.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "لو شركة تربح كثيراً، سيحاول غيرها تقليدها وأخذ حصّتها. «الخندق» هو ما يصعّب على المنافسين الدخول. كلما كان أعمق، دامت أرباح الشركة أطول.",
            en: "If a company earns a lot, others will try to copy it and take its share. The 'moat' is what makes it hard for rivals to enter. The deeper it is, the longer the company's profits last.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "العلامة التجارية: ثقة تجعل الناس تدفع أكثر (مثل اسم قوي).",
              "تكلفة التحويل: صعوبة انتقال العميل لمنافس (أنظمة بنكية مثلاً).",
              "أثر الشبكة: المنتج يصير أفضل كلما زاد مستخدموه.",
              "ميزة التكلفة: تنتج أرخص من الجميع.",
            ],
            en: [
              "Brand: trust that makes people pay more (a strong name).",
              "Switching cost: how hard it is for a customer to move to a rival (banking systems).",
              "Network effect: the product gets better as more people use it.",
              "Cost advantage: you produce cheaper than everyone.",
            ],
          },
        },
        {
          type: "example",
          title: { ar: "مثال", en: "Example" },
          text: {
            ar: "تطبيق يستخدمه ملايين: كل مستخدم جديد يجعله أنفع للبقية، فيصعب على منافس جديد إقناع الناس بالانتقال. هذا «أثر الشبكة» — خندق قوي.",
            en: "An app used by millions: each new user makes it more useful for everyone else, so a newcomer struggles to lure people away. That's a 'network effect' — a strong moat.",
          },
        },
        {
          type: "quiz",
          question: { ar: "«الخندق» في عالم الاستثمар يعني…", en: "A 'moat' in investing means…" },
          options: {
            ar: ["ديون الشركة", "ما يحمي أرباحها من المنافسين", "مقرّها الرئيسي"],
            en: ["The company's debt", "What protects its profits from competitors", "Its headquarters"],
          },
          correct: 1,
          explain: {
            ar: "الخندق ميزة دائمة تصعّب على المنافسين سحب أرباح الشركة.",
            en: "A moat is a durable advantage that makes it hard for rivals to erode profits.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الخندق يحمي أرباح الشركة من المنافسة.",
          "أنواعه: علامة، تكلفة تحويل، أثر شبكة، ميزة تكلفة.",
          "خندق أعمق = أرباح أطول عمراً.",
        ],
        en: [
          "A moat protects profits from competition.",
          "Types: brand, switching cost, network effect, cost edge.",
          "A deeper moat = longer-lasting profits.",
        ],
      },
    },
    {
      id: "management",
      level: 2,
      title: { ar: "جودة الإدارة", en: "Management quality" },
      summary: {
        ar: "خلف كل شركة بشر يقرّرون. كيف تحكم على فريق لا تعرفه؟",
        en: "Behind every company are people making decisions. How do you judge a team you don't know?",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "شركة ممتازة بإدارة سيئة قد تنهار، وشركة عادية بإدارة ذكية قد تزدهر. لا تقابل المديرين، لكن تقدر تقرأ أفعالهم عبر الأرقام والقرارات.",
            en: "A great company with poor management can collapse, and an average one with smart leadership can thrive. You won't meet the managers, but you can read their actions through numbers and decisions.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "هل وفّوا بوعودهم السابقة للمساهمين؟",
              "هل يصرفون أموال الشركة بحكمة أم في مغامرات؟",
              "هل يملكون أسهماً في شركتهم (مصلحتهم من مصلحتك)؟",
              "هل يصارحون المساهمين حتى بالأخبار السيئة؟",
            ],
            en: [
              "Did they keep past promises to shareholders?",
              "Do they spend the company's money wisely or on gambles?",
              "Do they own shares in their own company (aligned with you)?",
              "Are they honest with shareholders, even about bad news?",
            ],
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "خير دليل على الإدارة: اقرأ رسالة الرئيس التنفيذي في التقرير السنوي عبر عدّة سنوات. الصادق يعترف بأخطائه، والمتهرّب يلوم «الظروف» دائماً.",
            en: "A great tell: read the CEO's letter in the annual report across several years. An honest one admits mistakes; an evasive one always blames 'conditions'.",
          },
        },
        {
          type: "quiz",
          question: { ar: "أي إشارة أقوى على إدارة جديرة بالثقة؟", en: "Which is a stronger sign of trustworthy management?" },
          options: {
            ar: ["وعود كبيرة كل سنة", "الوفاء بالوعود والمصارحة بالأخطاء", "شعار جميل"],
            en: ["Big promises every year", "Keeping promises and owning up to mistakes", "A pretty logo"],
          },
          correct: 1,
          explain: {
            ar: "المصداقية عبر الزمن أهم بكثير من الوعود البرّاقة.",
            en: "Credibility over time matters far more than shiny promises.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الإدارة تصنع فرقاً كبيراً في مصير الشركة.",
          "اقرأ أفعالهم: الوفاء بالوعود، حكمة الصرف، المصارحة.",
          "ملكية المديرين لأسهمهم تواءم مصلحتهم مع مصلحتك.",
        ],
        en: [
          "Management hugely shapes a company's fate.",
          "Read their actions: kept promises, wise spending, candor.",
          "Managers owning shares aligns them with you.",
        ],
      },
    },
    {
      id: "debt-and-cashflow",
      level: 2,
      title: { ar: "الديون والتدفّق النقدي", en: "Debt and cash flow" },
      summary: {
        ar: "الربح رأي، والنقد حقيقة. لماذا قد تفلس شركة رابحة؟",
        en: "Profit is an opinion; cash is a fact. Why can a profitable company still go bankrupt?",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الربح في الورق شيء، ووجود نقد فعلي في الحساب شيء آخر. شركة قد تسجّل ربحاً وهي لم تقبض فلوسها بعد من عملائها. لو احتاجت تدفع رواتب اليوم ولا يوجد نقد، تتعثّر — رغم أنها «رابحة».",
            en: "Paper profit is one thing; actual cash in the account is another. A company can record a profit while it hasn't yet collected from its customers. If it must pay salaries today and has no cash, it stumbles — even while 'profitable'.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: { ar: "قاعدة ذهبية", en: "A golden rule" },
          text: {
            ar: "«النقد هو الملك». التدفّق النقدي يكشف صحّة الشركة أصدق من الربح المحاسبي.",
            en: "'Cash is king'. Cash flow reveals a company's health more truthfully than accounting profit.",
          },
        },
        {
          type: "h",
          text: { ar: "الديون: سلاح ذو حدّين", en: "Debt: a double-edged sword" },
        },
        {
          type: "list",
          items: {
            ar: [
              "دين معقول يموّل نمواً مربحاً = جيد.",
              "دين ضخم بفوائد تلتهم الأرباح = خطر.",
              "في الأزمات، الشركات المثقلة بالديون تسقط أولاً.",
            ],
            en: [
              "Reasonable debt funding profitable growth = good.",
              "Huge debt with interest eating profits = danger.",
              "In crises, debt-heavy companies fall first.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "لماذا قد تتعثّر شركة «رابحة»؟", en: "Why can a 'profitable' company stumble?" },
          options: {
            ar: ["لأن الربح ممنوع", "لأنها قد لا تملك نقداً فعلياً عند الحاجة", "لأن المؤشر نزل"],
            en: ["Because profit is forbidden", "Because it may lack actual cash when needed", "Because the index fell"],
          },
          correct: 1,
          explain: {
            ar: "الربح المحاسبي لا يعني وجود نقد سائل الآن. غياب النقد يسبّب التعثّر.",
            en: "Accounting profit doesn't mean liquid cash now. Lack of cash causes trouble.",
          },
        },
      ],
      takeaways: {
        ar: [
          "النقد أصدق من الربح المحاسبي.",
          "دين معقول مفيد، ودين ضخم خطر في الأزمات.",
          "تابع التدفّق النقدي لا الربح وحده.",
        ],
        en: [
          "Cash is more honest than accounting profit.",
          "Reasonable debt helps; huge debt is dangerous in crises.",
          "Follow cash flow, not profit alone.",
        ],
      },
    },
    {
      id: "financial-health",
      level: 2,
      title: { ar: "كيف تقيس صحّة شركة مالياً؟", en: "How to gauge a company's financial health" },
      summary: {
        ar: "قائمة فحص سريعة تجمع ما تعلّمناه قبل الدخول للتحليل الأساسي.",
        en: "A quick checklist pulling together what we've learned, before fundamental analysis.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "تخيّلها فحصاً طبياً للشركة. ما نحتاج خبيراً؛ أربعة أسئلة تعطيك صورة أولية قوية.",
            en: "Think of it as a medical checkup for the company. You don't need an expert; four questions give you a strong first picture.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: {
            ar: [
              "هل تنمو إيراداتها وأرباحها عبر السنين؟",
              "هل تحقّق نقداً فعلياً، لا أرباحاً ورقية فقط؟",
              "هل ديونها تحت السيطرة؟",
              "هل لها خندق يحمي أرباحها؟",
            ],
            en: [
              "Are its revenue and profit growing over the years?",
              "Does it generate real cash, not just paper profit?",
              "Is its debt under control?",
              "Does it have a moat protecting its profits?",
            ],
          },
        },
        {
          type: "callout",
          tone: "warn",
          text: {
            ar: "جواب «لا» على سؤال لا يعني الرفض فوراً، لكنه يستحق توقّفاً وبحثاً عن السبب. القرار يُبنى على الصورة كاملة.",
            en: "A 'no' on one question isn't an instant reject, but it deserves a pause to find the reason. Decisions rest on the full picture.",
          },
        },
        {
          type: "exercise",
          prompt: {
            ar: "اختر شركة تعرفها (مثل مطعمك المفضّل لو كان مدرجاً). جاوب الأسئلة الأربعة بتخمينك المنطقي.",
            en: "Pick a company you know (like your favorite restaurant chain if listed). Answer the four questions with your reasoned guess.",
          },
          hint: {
            ar: "لا توجد إجابة واحدة صحيحة؛ الهدف تمرين التفكير لا الحفظ.",
            en: "There's no single right answer; the goal is to exercise thinking, not memorize.",
          },
          answer: {
            ar: "الممتاز هنا أنك بدأت تفكّر كمالك للشركة: تنمو؟ تنتج نقداً؟ ديونها مريحة؟ محميّة من المنافسة؟ هذا هو جوهر التحليل الأساسي القادم في المستوى الثالث.",
            en: "The win here is that you started thinking like an owner: growing? generating cash? comfortable debt? protected from rivals? That's the essence of fundamental analysis, coming in level three.",
          },
        },
      ],
      takeaways: {
        ar: [
          "افحص: النمو، النقد، الديون، الخندق.",
          "جواب «لا» تحذير يستحق بحثاً، لا رفضاً فورياً.",
          "القرار على الصورة الكاملة لا رقم واحد.",
        ],
        en: [
          "Check: growth, cash, debt, moat.",
          "A 'no' is a warning worth investigating, not an instant reject.",
          "Decide on the full picture, not one number.",
        ],
      },
    },
  ],
};
