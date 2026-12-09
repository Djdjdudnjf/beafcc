import type { Level } from "./types";

/** المستوى الخامس — تعليم استثماري متقدّم. */
export const level5: Level = {
  id: 5,
  title: { ar: "الاستثمار المتقدّم", en: "Advanced Investing" },
  subtitle: {
    ar: "من إدارة المحفظة إلى سيكولوجيا السوق والدورات الاقتصادية.",
    en: "From portfolio management to market psychology and economic cycles.",
  },
  lessons: [
    {
      id: "portfolio-diversification",
      level: 5,
      title: { ar: "المحفظة والتنويع", en: "Portfolio and diversification" },
      summary: {
        ar: "لا تضع كل بيضك في سلّة واحدة — لكن لا تبالغ في السلال أيضاً.",
        en: "Don't put all your eggs in one basket — but don't overdo the baskets either.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "المحفظة مجموع استثماراتك. التنويع توزيعها على شركات وقطاعات مختلفة، بحيث لو تعثّرت واحدة لا تنهار ثروتك. الفكرة بسيطة لكنها أقوى حماية يملكها المستثمر العادي.",
            en: "A portfolio is the sum of your investments. Diversification spreads them across different companies and sectors, so if one stumbles your wealth doesn't collapse. A simple idea, yet the strongest protection an ordinary investor has.",
          },
        },
        { type: "figure", kind: "diversification", caption: { ar: "توزيع المخاطر على قطاعات متعدّدة", en: "Spreading risk across sectors" } },
        {
          type: "callout",
          tone: "warn",
          text: {
            ar: "التنويع المفرط ضار أيضاً: ٥٠ سهماً يصعب متابعتها، وتذوب أفضل أفكارك وسط المتوسّط. التوازن هو الفن.",
            en: "Over-diversifying hurts too: 50 stocks are hard to follow, and your best ideas dissolve into the average. Balance is the art.",
          },
        },
        {
          type: "quiz",
          question: { ar: "الهدف الأساسي من التنويع هو…", en: "The main goal of diversification is to…" },
          options: {
            ar: ["مضاعفة الربح بسرعة", "تقليل أثر تعثّر استثمار واحد", "إلغاء المخاطرة تماماً"],
            en: ["Double profit fast", "Reduce the impact of one investment failing", "Eliminate risk entirely"],
          },
          correct: 1,
          explain: {
            ar: "التنويع يخفّف الخطر لا يُلغيه، ولا يضمن ربحاً أسرع.",
            en: "Diversification lowers risk but doesn't erase it, nor guarantee faster profit.",
          },
        },
      ],
      takeaways: {
        ar: [
          "المحفظة مجموع استثماراتك.",
          "التنويع يخفّف أثر تعثّر استثمار واحد.",
          "التنويع المفرط يذيب أفضل أفكارك.",
        ],
        en: [
          "A portfolio is the sum of your investments.",
          "Diversification softens one failure's impact.",
          "Over-diversifying dilutes your best ideas.",
        ],
      },
    },
    {
      id: "risk-return",
      level: 5,
      title: { ar: "المخاطرة والعائد", en: "Risk and return" },
      summary: {
        ar: "قانون لا يُكسر: العائد الأعلى يأتي دائماً بمخاطرة أعلى.",
        en: "An unbreakable law: higher return always comes with higher risk.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "كلّ من يعدك بعائد مرتفع «بلا مخاطرة» يكذب أو يجهل. السندات الحكومية آمنة لكن عائدها متواضع. الأسهم عائدها أعلى تاريخياً لكن تتذبذب. فهم علاقتك بالمخاطرة أساس كل قرار.",
            en: "Anyone promising a high return 'with no risk' is lying or clueless. Government bonds are safe but modest. Stocks have historically returned more but swing. Understanding your relationship with risk underlies every decision.",
          },
        },
        {
          type: "callout",
          tone: "warn",
          title: { ar: "قاعدة حماية", en: "A protection rule" },
          text: {
            ar: "لو سمعت «ربح مضمون ١٠٠٪» أو «تضاعف مالك في أسبوع»، فهذا غالباً احتيال. اركض بعيداً.",
            en: "If you hear '100% guaranteed profit' or 'double your money in a week', it's usually a scam. Run.",
          },
        },
        {
          type: "quiz",
          question: { ar: "إعلان يعد بعائد ضخم بلا أي مخاطرة. الأرجح أنه…", en: "An ad promises a huge return with zero risk. Most likely it's…" },
          options: {
            ar: ["فرصة نادرة", "احتيال يجب تجنّبه", "استثمار حكومي"],
            en: ["A rare opportunity", "A scam to avoid", "A government investment"],
          },
          correct: 1,
          explain: {
            ar: "العائد المرتفع بلا مخاطرة لا وجود له؛ هذا نمط احتيال كلاسيكي.",
            en: "High return with no risk doesn't exist; this is a classic scam pattern.",
          },
        },
      ],
      takeaways: {
        ar: [
          "عائد أعلى = مخاطرة أعلى، دائماً.",
          "لا وجود لعائد مرتفع «بلا مخاطرة».",
          "وعود الربح المضمون إشارة احتيال.",
        ],
        en: [
          "Higher return = higher risk, always.",
          "There's no high return 'with no risk'.",
          "Guaranteed-profit promises signal a scam.",
        ],
      },
    },
    {
      id: "behavioral-finance",
      level: 5,
      title: { ar: "التمويل السلوكي ونفسية السوق", en: "Behavioral finance and market psychology" },
      summary: {
        ar: "عدوّك الأكبر في الاستثمار غالباً… أنت. انحيازاتك تكلّفك.",
        en: "Your biggest enemy in investing is often… you. Your biases cost you.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "نظن أننا نقرّر بعقلانية، لكن أدمغتنا مليئة بانحيازات. الخوف يجعلنا نبيع في القاع، والطمع يجعلنا نشتري في القمّة. السوق في جوهره تذبذب بين خوف الناس وطمعهم.",
            en: "We think we decide rationally, but our brains are full of biases. Fear makes us sell at the bottom; greed makes us buy at the top. The market is, at its core, a swing between people's fear and greed.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "القطيع: نشتري لأن الجميع يشتري، لا لأننا فهمنا.",
              "تجنّب الخسارة: ألم الخسارة أقوى من متعة الربح، فنتمسّك بالخاسر.",
              "الثقة المفرطة: نظن أننا نعرف أكثر مما نعرف فعلاً.",
            ],
            en: [
              "Herding: buying because everyone is, not because we understood.",
              "Loss aversion: a loss hurts more than a gain pleases, so we cling to losers.",
              "Overconfidence: thinking we know more than we actually do.",
            ],
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "أقوى سلاح: خطّة مكتوبة مسبقاً تلتزم بها وقت الهلع. القرارات الهادئة تُتّخذ قبل العاصفة لا أثناءها.",
            en: "Your strongest weapon: a written plan you follow when panic hits. Calm decisions are made before the storm, not during it.",
          },
        },
        {
          type: "quiz",
          question: { ar: "انحياز «تجنّب الخسارة» يدفعنا غالباً إلى…", en: "Loss aversion often pushes us to…" },
          options: {
            ar: ["بيع الرابح بسرعة والتمسّك بالخاسر", "اتخاذ قرارات عقلانية بحتة", "تجاهل السعر نهائياً"],
            en: ["Sell winners fast and cling to losers", "Make purely rational choices", "Ignore price entirely"],
          },
          correct: 0,
          explain: {
            ar: "ألم الخسارة يجعلنا نؤجّل الاعتراف بها فنتمسّك بالسهم الخاسر.",
            en: "The pain of loss makes us delay admitting it, so we cling to the losing stock.",
          },
        },
      ],
      takeaways: {
        ar: [
          "انحيازاتك النفسية تكلّفك مالاً.",
          "السوق تذبذب بين الخوف والطمع.",
          "خطّة مكتوبة مسبقاً تحميك وقت الهلع.",
        ],
        en: [
          "Your psychological biases cost you money.",
          "The market swings between fear and greed.",
          "A pre-written plan protects you in panic.",
        ],
      },
    },
    {
      id: "economic-cycles",
      level: 5,
      title: { ar: "الدورات الاقتصادية", en: "Economic cycles" },
      summary: {
        ar: "الاقتصاد يتنفّس: توسّع ثم ركود ثم تعافٍ. أين نحن الآن؟",
        en: "The economy breathes: expansion, then recession, then recovery. Where are we now?",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الاقتصاد لا يصعد للأبد ولا ينهار للأبد؛ يدور في مراحل. في التوسّع تزدهر الشركات، وفي الركود تتباطأ، ثم يأتي التعافي. فهم موقعك في الدورة يساعدك على قراءة ما حولك بهدوء.",
            en: "The economy neither rises forever nor collapses forever; it cycles through phases. In expansion companies thrive; in recession they slow; then recovery comes. Knowing where you are in the cycle helps you read events calmly.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "بعض القطاعات «دفاعية» (غذاء، صحّة) تصمد في الركود.",
              "قطاعات «دورية» (سيارات، سفر) تزدهر في التوسّع وتتألّم في الركود.",
              "لا أحد يعرف توقيت الدورة بدقّة؛ احذر من يدّعي ذلك.",
            ],
            en: [
              "Some sectors are 'defensive' (food, health) and hold up in recessions.",
              "'Cyclical' sectors (cars, travel) boom in expansion and suffer in recession.",
              "No one times the cycle precisely; beware anyone who claims to.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "في فترة ركود، أي قطاع يُتوقّع أن يكون أكثر صموداً؟", en: "In a recession, which sector is expected to be more resilient?" },
          options: {
            ar: ["السفر والسياحة", "الأغذية الأساسية والرعاية الصحّية", "السيارات الفاخرة"],
            en: ["Travel and tourism", "Staple food and healthcare", "Luxury cars"],
          },
          correct: 1,
          explain: {
            ar: "القطاعات الدفاعية (ضروريات) تصمد لأن الناس تحتاجها مهما ساء الاقتصاد.",
            en: "Defensive sectors (essentials) hold up because people need them no matter the economy.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الاقتصاد يدور: توسّع، ركود، تعافٍ.",
          "قطاعات دفاعية تصمد وأخرى دورية تتأرجح.",
          "لا أحد يوقّت الدورة بدقّة.",
        ],
        en: [
          "The economy cycles: expansion, recession, recovery.",
          "Defensive sectors hold; cyclical ones swing.",
          "No one times the cycle precisely.",
        ],
      },
    },
    {
      id: "rates-inflation",
      level: 5,
      title: { ar: "الفائدة والتضخّم", en: "Interest rates and inflation" },
      summary: {
        ar: "قوّتان خفيّتان تحرّكان كل الأسواق. كيف تؤثّران على أسهمك؟",
        en: "Two hidden forces that move all markets. How do they affect your stocks?",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "التضخّم ارتفاع الأسعار عبر الزمن، فيقلّ ما يشتريه الريال. الفائدة سعر «استئجار» المال. حين يرتفع التضخّم، ترفع البنوك المركزية الفائدة لتهدئته، وهذا يؤثّر على الشركات والأسهم مباشرة.",
            en: "Inflation is prices rising over time, so a riyal buys less. Interest is the 'rent' price of money. When inflation rises, central banks raise rates to cool it, and that directly affects companies and stocks.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "فائدة أعلى = اقتراض أغلى على الشركات = نموّ أبطأ أحياناً.",
              "فائدة أعلى تجعل الادّخار الآمن أكثر جاذبية، فتنافس الأسهم.",
              "التضخّم يأكل قيمة النقد، فالاستثمار وسيلة للحفاظ على القوّة الشرائية.",
            ],
            en: [
              "Higher rates = pricier borrowing for companies = sometimes slower growth.",
              "Higher rates make safe saving more attractive, competing with stocks.",
              "Inflation erodes cash's value, so investing helps preserve purchasing power.",
            ],
          },
        },
        {
          type: "p",
          text: {
            ar: "في السعودية، يرتبط سعر الفائدة عملياً بسياسة الفيدرالي الأمريكي بسبب ربط الريال بالدولار. لهذا نتابع قرارات الفيدرالي حتى ونحن في تداول.",
            en: "In Saudi Arabia, the interest rate is effectively tied to US Fed policy because the riyal is pegged to the dollar. That's why we follow Fed decisions even when trading on Tadawul.",
          },
        },
        {
          type: "quiz",
          question: { ar: "عند رفع الفائدة بقوّة، أحد الآثار المتوقّعة على الشركات…", en: "When rates are hiked sharply, one expected effect on companies is…" },
          options: {
            ar: ["يصبح اقتراضها أرخص", "يصبح اقتراضها أغلى وقد يبطؤ نموّها", "لا أثر إطلاقاً"],
            en: ["Their borrowing gets cheaper", "Their borrowing gets pricier, slowing growth", "No effect at all"],
          },
          correct: 1,
          explain: {
            ar: "ارتفاع الفائدة يرفع كلفة الاقتراض، فيضغط على نموّ الشركات المعتمدة على الدين.",
            en: "Higher rates raise borrowing costs, pressuring growth at debt-reliant firms.",
          },
        },
      ],
      takeaways: {
        ar: [
          "التضخّم يرفع الأسعار ويأكل قيمة النقد.",
          "رفع الفائدة يغلّي الاقتراض وينافس الأسهم.",
          "فائدة السعودية مرتبطة عملياً بالفيدرالي.",
        ],
        en: [
          "Inflation lifts prices and erodes cash.",
          "Rate hikes make borrowing pricier and rival stocks.",
          "Saudi rates are effectively tied to the Fed.",
        ],
      },
    },
    {
      id: "reading-news-valuation",
      level: 5,
      title: { ar: "قراءة الأخبار ومدخل التقييم", en: "Reading news and an intro to valuation" },
      summary: {
        ar: "تميّز الخبر المهم من الضجيج، وتأخذ أول خطوة نحو تقدير القيمة.",
        en: "Tell signal from noise, and take a first step toward estimating value.",
      },
      minutes: 8,
      blocks: [
        {
          type: "p",
          text: {
            ar: "٩٠٪ من أخبار السوق ضجيج يومي لا يغيّر قيمة شركة على المدى الطويل. المحلّل الناضج يسأل: هل هذا الخبر يغيّر قدرة الشركة على الربح لسنوات؟ أم مجرد عنوان مثير يُنسى غداً؟",
            en: "90% of market news is daily noise that doesn't change a company's long-term value. A mature analyst asks: does this news change the company's ability to earn for years? Or is it a flashy headline forgotten tomorrow?",
          },
        },
        {
          type: "p",
          text: {
            ar: "التقييم محاولة الإجابة عن سؤال: كم تساوي هذه الشركة فعلاً؟ طريقة مبسّطة تنظر لأرباحها المستقبلية المتوقّعة وتقدّر قيمتها اليوم. الأمر يحتاج افتراضات، فلا يوجد رقم «صحيح» واحد، بل نطاق منطقي.",
            en: "Valuation tries to answer: what is this company really worth? A simplified approach looks at its expected future earnings and estimates today's value. It needs assumptions, so there's no single 'correct' number — just a reasonable range.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: { ar: "خاتمة المنهج", en: "The curriculum's closing note" },
          text: {
            ar: "وصلت لنهاية المسار! تملك الآن أساساً حقيقياً: تفهم الشركة، تقرأ قوائمها، تحسب نسبها، تقرأ رسمها بوعي، وتعرف نفسيّتك. الخطوة التالية: طبّق في المحاكي ومختبر البحث.",
            en: "You've reached the end of the path! You now hold a real foundation: you understand a company, read its statements, compute its ratios, read its chart wisely, and know your own psychology. Next step: practice in the simulator and research lab.",
          },
        },
        {
          type: "exercise",
          prompt: {
            ar: "خبر: «شركة تطلق لوناً جديداً لمنتجها». خبر آخر: «الشركة توقّع عقداً يضاعف مبيعاتها لخمس سنوات». أيّهما يستحق اهتمام المستثمر طويل الأمد؟",
            en: "News A: 'A company launches a new color for its product.' News B: 'The company signs a deal doubling its sales for five years.' Which deserves a long-term investor's attention?",
          },
          hint: { ar: "أيّهما يغيّر قدرة الشركة على الربح لسنوات؟", en: "Which changes the company's earning power for years?" },
          answer: {
            ar: "الخبر الثاني: يغيّر أرباح الشركة جوهرياً لسنوات. الأول ضجيج تسويقي يُنسى. هذا هو فرز الإشارة من الضجيج.",
            en: "News B: it fundamentally changes earnings for years. News A is marketing noise soon forgotten. That's separating signal from noise.",
          },
        },
      ],
      takeaways: {
        ar: [
          "أغلب الأخبار ضجيج لا يغيّر القيمة طويلة الأمد.",
          "اسأل: هل يغيّر الخبر قدرة الشركة على الربح لسنوات؟",
          "التقييم نطاق منطقي لا رقم واحد مؤكّد.",
        ],
        en: [
          "Most news is noise that doesn't change long-term value.",
          "Ask: does this change the firm's earning power for years?",
          "Valuation is a reasonable range, not one certain number.",
        ],
      },
    },
  ],
};
