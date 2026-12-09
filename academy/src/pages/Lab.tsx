import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/ui/common";
import { LessonBody } from "@/components/lesson/LessonBody";
import { Icon } from "@/components/ui/Icons";
import { storage } from "@/lib/storage";
import type { Block } from "@/data/curriculum/types";

const labBlocks: Block[] = [
  {
    type: "p",
    text: {
      ar: "البحث الجيّد عن شركة مهارة تُتقَن بالتكرار، لا موهبة. هنا نحوّل ما تعلّمته إلى خطوات عملية، مع قالب تملؤه بنفسك وحالات تتدرّب عليها.",
      en: "Researching a company well is a skill honed by repetition, not a talent. Here we turn what you learned into practical steps, with a template you fill and cases to practice on.",
    },
  },
  { type: "h", text: { ar: "من أين تأتي بالمعلومة الموثوقة؟", en: "Where does reliable info come from?" } },
  {
    type: "list",
    items: {
      ar: [
        "التقارير الرسمية أولاً: موقع «تداول» للسعودي، وقاعدة EDGAR للأمريكي.",
        "التقرير السنوي (10-K) والربعي (10-Q): مصدرك الأعمق.",
        "إعلانات الأرباح الرسمية، لا منشورات التواصل.",
        "احذر الآراء المتنكّرة في صورة حقائق.",
      ],
      en: [
        "Official reports first: Tadawul for Saudi, EDGAR for US.",
        "The annual (10-K) and quarterly (10-Q): your deepest source.",
        "Official earnings announcements, not social posts.",
        "Beware opinions disguised as facts.",
      ],
    },
  },
  {
    type: "callout",
    tone: "tip",
    title: { ar: "الحقيقة مقابل الرأي", en: "Fact vs. opinion" },
    text: {
      ar: "«ارتفع الإيراد ١٢٪» حقيقة قابلة للتحقّق. «هذا السهم صاروخ قادم» رأي بلا دليل. تعلّم أن تسأل: أين الرقم؟ أين المصدر؟",
      en: "'Revenue rose 12%' is a verifiable fact. 'This stock is the next rocket' is an opinion with no evidence. Learn to ask: where's the number? Where's the source?",
    },
  },
  { type: "h", text: { ar: "كيف تقرأ إعلان أرباح؟", en: "How to read an earnings report?" } },
  {
    type: "list",
    ordered: true,
    items: {
      ar: [
        "قارن الإيراد وصافي الربح بالعام السابق ونفس الربع.",
        "اقرأ هامش الربح: هل يتحسّن أم يتآكل؟",
        "تابع التدفّق النقدي لا الربح وحده.",
        "اقرأ تعليق الإدارة على النتائج والتوقّعات.",
        "انتبه للبنود «لمرّة واحدة» التي تجمّل الصورة.",
      ],
      en: [
        "Compare revenue and net profit to last year and the same quarter.",
        "Read the margin: improving or eroding?",
        "Follow cash flow, not just profit.",
        "Read management's commentary on results and outlook.",
        "Watch for 'one-off' items that flatter the picture.",
      ],
    },
  },
  {
    type: "callout",
    tone: "warn",
    title: { ar: "ادّعاءات مضلّلة شائعة", en: "Common misleading claims" },
    text: {
      ar: "«أرباح قياسية» قد تخفي تراجع الهوامش. «نمو ١٠٠٠٪» قد يكون من رقم صغير جداً. دائماً اسأل: مقارنةً بماذا؟",
      en: "'Record profits' can hide shrinking margins. '1000% growth' may be off a tiny base. Always ask: compared to what?",
    },
  },
];

const templateItems = {
  ar: [
    "ماذا تبيع الشركة ومن عميلها؟ (نموذج العمل)",
    "هل تنمو إيراداتها وأرباحها عبر ٣–٤ سنوات؟",
    "هل تحقّق نقداً تشغيلياً موجباً؟",
    "ما نسبة ديونها إلى حقوق الملكية؟",
    "ما هامش صافي ربحها واتجاهه؟",
    "هل لها خندق (ميزة تنافسية) واضح؟",
    "من أبرز منافسيها؟ وما موقعها بينهم؟",
    "ما أكبر ٣ مخاطر تهدّد أرباحها؟",
    "هل مكرّر ربحيتها معقول مقارنةً بقطاعها؟",
    "خلاصتي: نقاط القوّة ونقاط الضعف.",
  ],
  en: [
    "What does the company sell and who's the customer? (model)",
    "Are revenue and profit growing over 3–4 years?",
    "Does it generate positive operating cash?",
    "What's its debt-to-equity ratio?",
    "What's its net margin and its trend?",
    "Does it have a clear moat?",
    "Who are its main competitors and where does it rank?",
    "What are the top 3 risks to its profits?",
    "Is its P/E reasonable vs. its sector?",
    "My conclusion: strengths and weaknesses.",
  ],
};

const cases = [
  {
    icon: "Chart" as const,
    title: { ar: "حالة ١: إيراد يرتفع والربح ينزل", en: "Case 1: revenue up, profit down" },
    q: { ar: "شركة إيرادها زاد ٢٠٪ لكن صافي ربحها نزل ١٠٪. ماذا تستنتج؟", en: "A company's revenue rose 20% but net profit fell 10%. What do you conclude?" },
    a: {
      ar: "تبيع أكثر لكن تكاليفها ترتفع أسرع (ربما خصومات كبيرة أو مصاريف تشغيل). ابحث في الهوامش: هل المشكلة مؤقّتة (توسّع) أم مزمنة (منافسة سعرية)؟ لا تكتفِ بعنوان «إيراد قياسي».",
      en: "It sells more but costs rise faster (maybe heavy discounts or operating expenses). Dig into margins: is it temporary (expansion) or chronic (price war)? Don't settle for a 'record revenue' headline.",
    },
  },
  {
    icon: "Wallet" as const,
    title: { ar: "حالة ٢: ربح كبير بلا نقد", en: "Case 2: big profit, no cash" },
    q: { ar: "شركة تعلن أرباحاً ضخمة لكن تدفّقها النقدي التشغيلي سالب. ما الخطر؟", en: "A firm reports huge profit but negative operating cash flow. What's the risk?" },
    a: {
      ar: "قد تكون سجّلت مبيعات لم تقبض ثمنها بعد، أو تعتمد على محاسبة متفائلة. ربح بلا نقد علامة تحذير؛ النقد هو الملك. تابع قائمة التدفّقات عدّة أرباع.",
      en: "It may have booked sales it hasn't collected, or leans on optimistic accounting. Profit without cash is a warning; cash is king. Track the cash flow statement across several quarters.",
    },
  },
  {
    icon: "Shield" as const,
    title: { ar: "حالة ٣: وعد بعائد مضمون", en: "Case 3: a guaranteed-return promise" },
    q: { ar: "حساب يعدك بمضاعفة مالك خلال شهر «بلا مخاطرة». ماذا تفعل؟", en: "An account promises to double your money in a month 'with no risk'. What do you do?" },
    a: {
      ar: "تبتعد فوراً. العائد المرتفع بلا مخاطرة لا وجود له، وهذا نمط احتيال كلاسيكي. القاعدة: لو بدا جيداً لدرجة لا تُصدّق، فهو كذلك.",
      en: "Walk away immediately. High return with no risk doesn't exist — a classic scam pattern. Rule: if it sounds too good to be true, it is.",
    },
  },
];

export default function Lab() {
  const { t, tx, lang } = useI18n();
  const [checks, setChecks] = useState<boolean[]>(() =>
    storage.get<boolean[]>("lab-template", Array(templateItems.ar.length).fill(false)),
  );
  const [openCase, setOpenCase] = useState<number | null>(null);

  function toggle(i: number) {
    setChecks((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      storage.set("lab-template", next);
      return next;
    });
  }
  const doneCount = checks.filter(Boolean).length;

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "تعلّم كيف تبحث" : "Learn how to research"}
        title={t("nav.lab")}
        subtitle={
          lang === "ar"
            ? "بيئة تدرّبك على البحث الحقيقي: أين تجد المعلومة، كيف تقرأ التقارير، وكيف تميّز الحقيقة من الضجيج."
            : "An environment to practice real research: where to find info, how to read reports, and how to tell fact from noise."
        }
        icon="Flask"
      />

      <div className="shell grid gap-10 pb-12 lg:grid-cols-[1fr_360px]">
        <div className="order-2 lg:order-1">
          <LessonBody blocks={labBlocks} />

          {/* الحالات الدراسية */}
          <h3 className="mb-4 mt-10 font-display text-xl font-bold">{lang === "ar" ? "حالات دراسية" : "Case studies"}</h3>
          <div className="grid gap-3">
            {cases.map((cs, i) => {
              const I = Icon[cs.icon];
              const open = openCase === i;
              return (
                <div key={i} className="card overflow-hidden">
                  <button
                    onClick={() => setOpenCase(open ? null : i)}
                    className="flex w-full items-center gap-3 p-5 text-start"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold-400/15 text-gold-500">
                      <I width={18} />
                    </span>
                    <span className="flex-1 font-bold">{tx(cs.title)}</span>
                    <Icon.ArrowRight width={16} className={`transition ${open ? "rotate-90" : ""}`} />
                  </button>
                  {open && (
                    <div className="border-t px-5 py-4">
                      <p className="mb-3 text-sm leading-7">{tx(cs.q)}</p>
                      <div className="rounded-lg border-s-4 border-bull bg-bull/5 px-4 py-3 text-sm leading-7 text-muted">
                        {tx(cs.a)}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* قالب البحث الموجّه */}
        <aside className="order-1 lg:order-2">
          <div className="card sticky top-20 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{lang === "ar" ? "قالب تحليل شركة" : "Company research template"}</h3>
              <span className="num chip">{doneCount}/{checks.length}</span>
            </div>
            <p className="mb-4 text-xs text-muted">
              {lang === "ar" ? "استخدمه مع أي شركة. يُحفظ تلقائياً." : "Use it with any company. Saved automatically."}
            </p>
            <ul className="grid gap-2">
              {templateItems[lang].map((item, i) => (
                <li key={i}>
                  <button
                    onClick={() => toggle(i)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-2 py-2 text-start text-sm hover:bg-[rgb(var(--border))]/30"
                  >
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border ${
                        checks[i] ? "border-bull bg-bull text-white" : ""
                      }`}
                    >
                      {checks[i] && <Icon.Check width={12} />}
                    </span>
                    <span className={checks[i] ? "text-muted line-through" : ""}>{item}</span>
                  </button>
                </li>
              ))}
            </ul>
            {doneCount === checks.length && (
              <p className="mt-4 rounded-lg bg-bull/10 px-3 py-2 text-center text-sm font-semibold text-bull">
                {lang === "ar" ? "أكملت تحليلاً كاملاً! 🎯" : "You completed a full analysis! 🎯"}
              </p>
            )}
            <button
              onClick={() => {
                const cleared = Array(checks.length).fill(false);
                setChecks(cleared);
                storage.set("lab-template", cleared);
              }}
              className="btn-ghost mt-3 w-full text-xs"
            >
              {lang === "ar" ? "ابدأ تحليلاً جديداً" : "Start a new analysis"}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
