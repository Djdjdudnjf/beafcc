import type { Level } from "./types";

/** المستوى الرابع — التحليل الفنّي. */
export const level4: Level = {
  id: 4,
  title: { ar: "التحليل الفنّي", en: "Technical Analysis" },
  subtitle: {
    ar: "اقرأ الرسوم والأنماط — وافهم حدودها قبل أن تثق بها.",
    en: "Read charts and patterns — and know their limits before trusting them.",
  },
  lessons: [
    {
      id: "candlesticks",
      level: 4,
      title: { ar: "الشموع اليابانية", en: "Candlestick charts" },
      summary: {
        ar: "كل شمعة تحكي معركة يوم كامل بين المشترين والبائعين.",
        en: "Each candle tells a whole day's battle between buyers and sellers.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الشمعة الواحدة تلخّص أربعة أرقام في فترة: سعر الافتتاح، الإغلاق، أعلى سعر، وأدنى سعر. جسمها يبيّن الفرق بين الافتتاح والإغلاق، والخيوط (الظلال) تبيّن أقصى تحرّك.",
            en: "A single candle summarizes four numbers over a period: the open, the close, the high, and the low. Its body shows the gap between open and close; the wicks (shadows) show the extreme moves.",
          },
        },
        { type: "figure", kind: "candle-anatomy", caption: { ar: "تشريح الشمعة الصاعدة والهابطة", en: "Anatomy of up and down candles" } },
        {
          type: "list",
          items: {
            ar: [
              "شمعة خضراء: الإغلاق أعلى من الافتتاح (سيطرة المشترين).",
              "شمعة حمراء: الإغلاق أدنى من الافتتاح (سيطرة البائعين).",
              "خيط طويل: رفض السوق لسعر معيّن.",
            ],
            en: [
              "Green candle: close above open (buyers in control).",
              "Red candle: close below open (sellers in control).",
              "Long wick: the market rejected a certain price.",
            ],
          },
        },
        {
          type: "callout",
          tone: "warn",
          text: {
            ar: "شمعة واحدة لا تصنع قراراً. الأنماط تُقرأ في سياق عدّة شموع واتجاه عام، لا بمعزل.",
            en: "One candle doesn't make a decision. Patterns are read in the context of several candles and the broader trend, not in isolation.",
          },
        },
        {
          type: "quiz",
          question: { ar: "شمعة إغلاقها أعلى من افتتاحها تعني غالباً…", en: "A candle closing above its open usually means…" },
          options: {
            ar: ["سيطرة البائعين", "سيطرة المشترين خلال الفترة", "لا تداول"],
            en: ["Sellers in control", "Buyers in control during the period", "No trading"],
          },
          correct: 1,
          explain: {
            ar: "الإغلاق الأعلى من الافتتاح يدلّ على دفع شرائي خلال الفترة.",
            en: "A close above the open signals buying pressure during the period.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الشمعة تلخّص: افتتاح، إغلاق، أعلى، أدنى.",
          "الخضراء صعود واللون الأحمر هبوط.",
          "اقرأ الشموع في سياقها لا منفردة.",
        ],
        en: [
          "A candle summarizes: open, close, high, low.",
          "Green is up, red is down.",
          "Read candles in context, not alone.",
        ],
      },
    },
    {
      id: "support-resistance",
      level: 4,
      title: { ar: "الدعم والمقاومة", en: "Support and resistance" },
      summary: {
        ar: "مستويات سعرية يتكرّر عندها توقّف الحركة — أرضية وسقف نفسيان.",
        en: "Price levels where moves keep pausing — a psychological floor and ceiling.",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الدعم سعر ينزل إليه السهم فيجد مشترين يوقفون الهبوط — كأنه أرضية. المقاومة سعر يصعد إليه فيجد بائعين يوقفون الصعود — كأنه سقف. ليست خطوطاً سحرية، بل مناطق يتذكّرها المتداولون.",
            en: "Support is a price the stock drops to and finds buyers who halt the fall — like a floor. Resistance is a price it rises to and finds sellers who stop the climb — like a ceiling. They're not magic lines, but zones traders remember.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            ar: "عند كسر المقاومة بقوة، قد تتحوّل إلى دعم جديد، والعكس. هذا «قلب الأدوار».",
            en: "When resistance breaks firmly, it can flip into new support, and vice versa. This is 'role reversal'.",
          },
        },
        {
          type: "quiz",
          question: { ar: "المقاومة هي…", en: "Resistance is…" },
          options: {
            ar: ["سعر يتكرّر توقّف الصعود عنده", "سعر الافتتاح", "عدد الأسهم"],
            en: ["A price where climbs keep stalling", "The opening price", "Number of shares"],
          },
          correct: 0,
          explain: {
            ar: "المقاومة سقف يجد عنده الصعود بائعين يوقفونه.",
            en: "Resistance is a ceiling where climbs meet sellers who stop them.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الدعم أرضية، والمقاومة سقف.",
          "مناطق نفسية يتذكّرها المتداولون، لا خطوط مؤكّدة.",
          "كسر المستوى قد يقلب دوره.",
        ],
        en: [
          "Support is a floor; resistance is a ceiling.",
          "Psychological zones traders remember, not certain lines.",
          "A break can flip a level's role.",
        ],
      },
    },
    {
      id: "trends",
      level: 4,
      title: { ar: "الاتجاهات", en: "Trends" },
      summary: {
        ar: "«الاتجاه صديقك». كيف تعرف إن كان السهم صاعداً أم هابطاً؟",
        en: "'The trend is your friend.' How do you tell if a stock is rising or falling?",
      },
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الاتجاه الصاعد سلسلة قمم وقيعان أعلى تدريجياً. الهابط قمم وقيعان أدنى. العرضي تذبذب أفقي بلا وجهة. تحديد الاتجاه أول خطوة قبل أي قرار فنّي.",
            en: "An uptrend is a series of progressively higher peaks and troughs. A downtrend has lower peaks and troughs. A sideways trend drifts horizontally with no direction. Identifying the trend is the first step before any technical decision.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "صاعد: قمم أعلى وقيعان أعلى.",
              "هابط: قمم أدنى وقيعان أدنى.",
              "عرضي: تذبذب بين دعم ومقاومة أفقيين.",
            ],
            en: [
              "Up: higher highs and higher lows.",
              "Down: lower highs and lower lows.",
              "Sideways: ranging between horizontal support and resistance.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "اتجاه صاعد يتكوّن من…", en: "An uptrend is made of…" },
          options: {
            ar: ["قمم وقيعان أدنى", "قمم وقيعان أعلى تدريجياً", "خطّ أفقي ثابت"],
            en: ["Lower highs and lows", "Progressively higher highs and lows", "A flat horizontal line"],
          },
          correct: 1,
          explain: {
            ar: "صعود القمم والقيعان معاً علامة الاتجاه الصاعد.",
            en: "Rising highs and lows together mark an uptrend.",
          },
        },
      ],
      takeaways: {
        ar: [
          "ثلاثة اتجاهات: صاعد، هابط، عرضي.",
          "الصاعد قمم وقيعان أعلى.",
          "حدّد الاتجاه قبل أي قرار.",
        ],
        en: [
          "Three trends: up, down, sideways.",
          "An uptrend has higher highs and lows.",
          "Identify the trend before deciding.",
        ],
      },
    },
    {
      id: "moving-averages",
      level: 4,
      title: { ar: "المتوسّطات المتحرّكة", en: "Moving averages" },
      summary: {
        ar: "خطّ يُنعّم ضجيج السعر ليظهر الاتجاه الحقيقي.",
        en: "A line that smooths price noise to reveal the real trend.",
      },
      minutes: 6,
      blocks: [
        {
          type: "formula",
          name: { ar: "المتوسّط المتحرّك البسيط", en: "Simple moving average" },
          formula: "SMA(n) = average of the last n closing prices",
          explain: {
            ar: "متوسّط إغلاقات آخر n يوم. متوسّط ٥٠ يوماً يُنعّم التذبذب ويُظهر الاتجاه المتوسّط.",
            en: "The average of the last n daily closes. A 50-day average smooths swings and shows the medium trend.",
          },
        },
        {
          type: "p",
          text: {
            ar: "لمّا يكون السعر فوق متوسّطه طويل المدى، يُعدّ ذلك اتجاهاً صحّياً عموماً. وتقاطع متوسّط قصير فوق طويل إشارة قوّة يراقبها كثيرون (ويُسمّى أحياناً «التقاطع الذهبي»).",
            en: "When price sits above its long-term average, that's generally viewed as a healthy trend. A short average crossing above a long one is a strength signal many watch (sometimes called a 'golden cross').",
          },
        },
        {
          type: "callout",
          tone: "warn",
          text: {
            ar: "المتوسّطات متأخّرة بطبيعتها: تحسب الماضي. مفيدة لتأكيد الاتجاه، لا للتنبّؤ بالقاع أو القمّة.",
            en: "Averages are inherently lagging: they compute the past. Useful to confirm a trend, not to predict a bottom or top.",
          },
        },
        {
          type: "quiz",
          question: { ar: "عيب أساسي في المتوسّطات المتحرّكة أنها…", en: "A core drawback of moving averages is that they…" },
          options: {
            ar: ["تتنبّأ بالمستقبل بدقّة", "متأخّرة لأنها تحسب الماضي", "تلغي الحاجة للتحليل"],
            en: ["Predict the future precisely", "Lag because they compute the past", "Remove the need for analysis"],
          },
          correct: 1,
          explain: {
            ar: "تعتمد على بيانات سابقة، فتتأخّر عن التحوّلات اللحظية.",
            en: "They rely on past data, so they lag sudden shifts.",
          },
        },
      ],
      takeaways: {
        ar: [
          "المتوسّط يُنعّم الضجيج ويُظهر الاتجاه.",
          "السعر فوق المتوسّط طويل المدى إشارة صحّية.",
          "متأخّر بطبعه: للتأكيد لا للتنبّؤ.",
        ],
        en: [
          "An average smooths noise and shows trend.",
          "Price above the long average is healthy.",
          "Lagging by nature: for confirmation, not prediction.",
        ],
      },
    },
    {
      id: "rsi-macd",
      level: 4,
      title: { ar: "مؤشّرا RSI و MACD", en: "RSI and MACD" },
      summary: {
        ar: "أداتان شهيرتان لقياس زخم الحركة وقوّتها.",
        en: "Two famous tools measuring a move's momentum and strength.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "RSI مؤشّر بين ٠ و١٠٠ يقيس «زخم» الحركة. فوق ٧٠ يوصف بالتشبّع الشرائي (ربما مبالغ صعوداً)، وتحت ٣٠ بالتشبّع البيعي (ربما مبالغ هبوطاً). ليست أوامر بيع وشراء، بل تنبيهات لإعادة النظر.",
            en: "RSI is an indicator between 0 and 100 measuring a move's 'momentum'. Above 70 is called overbought (maybe stretched up); below 30, oversold (maybe stretched down). These aren't buy/sell orders, just prompts to reconsider.",
          },
        },
        {
          type: "p",
          text: {
            ar: "MACD يقارن متوسّطين متحرّكين ليُظهر تسارع الاتجاه أو تباطؤه. تقاطع خطّيه يُستخدم كإشارة زخم. مثل كل الأدوات: قوّته في التأكيد مع غيره، لا وحده.",
            en: "MACD compares two moving averages to show a trend accelerating or slowing. Its two lines' crossover is used as a momentum signal. Like all tools: strongest when confirming alongside others, not alone.",
          },
        },
        {
          type: "callout",
          tone: "warn",
          text: {
            ar: "«تشبّع شرائي» لا يعني هبوطاً مؤكّداً. سهم قوي قد يبقى متشبّعاً شرائياً وهو يصعد أسابيع. المؤشّرات أدوات احتمال لا نبوءة.",
            en: "'Overbought' doesn't mean a certain drop. A strong stock can stay overbought while rising for weeks. Indicators are probability tools, not prophecy.",
          },
        },
        {
          type: "quiz",
          question: { ar: "RSI فوق ٧٠ يوصف عادةً بأنه…", en: "An RSI above 70 is usually described as…" },
          options: {
            ar: ["تشبّع بيعي", "تشبّع شرائي", "إشارة بيع مؤكّدة"],
            en: ["Oversold", "Overbought", "A confirmed sell signal"],
          },
          correct: 1,
          explain: {
            ar: "فوق ٧٠ = تشبّع شرائي، تنبيه لإعادة النظر لا أمر بيع.",
            en: "Above 70 = overbought, a prompt to reconsider, not a sell order.",
          },
        },
      ],
      takeaways: {
        ar: [
          "RSI يقيس الزخم (٧٠ تشبّع شرائي، ٣٠ بيعي).",
          "MACD يُظهر تسارع الاتجاه عبر متوسّطين.",
          "إشارات احتمال تُؤكَّد بغيرها، لا نبوءات.",
        ],
        en: [
          "RSI measures momentum (70 overbought, 30 oversold).",
          "MACD shows trend acceleration via two averages.",
          "Probability signals confirmed by others, not prophecy.",
        ],
      },
    },
    {
      id: "volume",
      level: 4,
      title: { ar: "حجم التداول", en: "Trading volume" },
      summary: {
        ar: "كم سهماً تداول؟ الحجم يكشف صدق الحركة من زيفها.",
        en: "How many shares traded? Volume reveals whether a move is genuine.",
      },
      minutes: 5,
      blocks: [
        {
          type: "p",
          text: {
            ar: "الحجم عدد الأسهم المتداولة في فترة. حركة سعرية بحجم كبير أصدق من حركة بحجم ضعيف. صعود قوي بحجم ضخم يعني اقتناعاً جماعياً؛ صعود بحجم هزيل قد ينطفئ بسرعة.",
            en: "Volume is the number of shares traded in a period. A price move on big volume is more genuine than one on thin volume. A strong rise on huge volume means broad conviction; a rise on feeble volume may fizzle fast.",
          },
        },
        {
          type: "quiz",
          question: { ar: "قفزة سعرية بحجم تداول ضعيف جداً…", en: "A price jump on very thin volume…" },
          options: {
            ar: ["أقوى تأكيداً", "أضعف تأكيداً وقد لا تدوم", "لا علاقة للحجم بها"],
            en: ["Is more strongly confirmed", "Is weakly confirmed and may not last", "Has nothing to do with volume"],
          },
          correct: 1,
          explain: {
            ar: "الحجم الضعيف يعني مشاركة قليلة، فالحركة أقل موثوقية.",
            en: "Thin volume means little participation, so the move is less reliable.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الحجم عدد الأسهم المتداولة.",
          "حركة بحجم كبير أصدق من حجم ضعيف.",
          "الحجم يؤكّد الحركة أو يُضعفها.",
        ],
        en: [
          "Volume is the number of shares traded.",
          "A move on big volume beats one on thin volume.",
          "Volume confirms or weakens a move.",
        ],
      },
    },
    {
      id: "patterns-limits",
      level: 4,
      title: { ar: "الأنماط وحدود التحليل الفنّي", en: "Patterns and the limits of technicals" },
      summary: {
        ar: "أشكال متكرّرة على الرسم — ولماذا يجب ألّا تعبدها.",
        en: "Recurring shapes on the chart — and why you shouldn't worship them.",
      },
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: {
            ar: "يبحث المتداولون عن أشكال متكرّرة مثل «الرأس والكتفين» أو «القاع المزدوج»، بافتراض أن التاريخ يميل للتكرار لأن سلوك البشر يتكرّر. أحياناً تنجح، وأحياناً كثيرة تفشل.",
            en: "Traders look for recurring shapes like 'head and shoulders' or 'double bottom', assuming history tends to repeat because human behavior repeats. Sometimes they work; often they fail.",
          },
        },
        {
          type: "callout",
          tone: "warn",
          title: { ar: "الحقيقة الصريحة", en: "The blunt truth" },
          text: {
            ar: "التحليل الفنّي ليس كرة بلّورية. لا يخبرك بالمستقبل، بل يصف احتمالات مبنية على الماضي. المتداول الناجح يجمعه مع إدارة مخاطر صارمة، ولا يراهن بكل شيء على نمط.",
            en: "Technical analysis isn't a crystal ball. It doesn't tell the future; it describes probabilities based on the past. A successful trader pairs it with strict risk management and never bets everything on a pattern.",
          },
        },
        {
          type: "list",
          items: {
            ar: [
              "الأنماط تفشل كثيراً، خصوصاً في الأسواق الهادئة أو المتلاعب بها.",
              "ما ينفع في سهم سائل قد لا ينفع في سهم ضعيف السيولة.",
              "دمج التحليل الفنّي مع الأساسي أقوى من كلٍّ وحده.",
            ],
            en: [
              "Patterns fail often, especially in quiet or manipulated markets.",
              "What works on a liquid stock may not on a thinly-traded one.",
              "Blending technical with fundamental beats either alone.",
            ],
          },
        },
        {
          type: "quiz",
          question: { ar: "أدقّ وصف للتحليل الفنّي أنه…", en: "The most accurate description of technical analysis is that it…" },
          options: {
            ar: ["يتنبّأ بالمستقبل يقيناً", "يصف احتمالات مبنية على سلوك سابق", "يُغني عن إدارة المخاطر"],
            en: ["Predicts the future with certainty", "Describes probabilities from past behavior", "Replaces risk management"],
          },
          correct: 1,
          explain: {
            ar: "أداة احتمالات لا نبوءة، وتحتاج دائماً إدارة مخاطر.",
            en: "A probability tool, not prophecy, and always needs risk management.",
          },
        },
      ],
      takeaways: {
        ar: [
          "الأنماط أشكال متكرّرة قد تنجح أو تفشل.",
          "التحليل الفنّي احتمالات لا نبوءة.",
          "ادمجه مع الأساسي وإدارة المخاطر.",
        ],
        en: [
          "Patterns are recurring shapes that may work or fail.",
          "Technicals are probabilities, not prophecy.",
          "Blend with fundamentals and risk management.",
        ],
      },
    },
  ],
};
