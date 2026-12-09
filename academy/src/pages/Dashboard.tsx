import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader, DemoBadge } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import { PriceChart } from "@/components/PriceChart";
import { companies, type Company } from "@/data/companies";
import { generateCandles } from "@/lib/priceSeries";

const timeframes = [
  { id: "1W", days: 5 },
  { id: "1M", days: 22 },
  { id: "3M", days: 66 },
  { id: "6M", days: 130 },
  { id: "1Y", days: 252 },
] as const;

export default function Dashboard() {
  const { t, tx, lang } = useI18n();
  const [symbol, setSymbol] = useState<Company>(companies[1]);
  const [tf, setTf] = useState<(typeof timeframes)[number]["id"]>("3M");
  const [chartType, setChartType] = useState<"candles" | "area">("candles");
  const [q, setQ] = useState("");

  const days = timeframes.find((x) => x.id === tf)!.days;
  const candles = useMemo(
    () => generateCandles(symbol.id + ":" + tf, days, symbol.price),
    [symbol, tf, days],
  );

  const change = useMemo(() => {
    if (candles.length < 2) return 0;
    const first = candles[0].close;
    const last = candles[candles.length - 1].close;
    return ((last - first) / first) * 100;
  }, [candles]);

  const filtered = companies.filter(
    (c) =>
      !q ||
      c.ticker.toLowerCase().includes(q.toLowerCase()) ||
      c.name.ar.includes(q) ||
      c.name.en.toLowerCase().includes(q.toLowerCase()),
  );

  const indices = [
    { name: "TASI", market: lang === "ar" ? "السعودي" : "Saudi" },
    { name: "S&P 500", market: lang === "ar" ? "الأمريكي" : "US" },
    { name: "NASDAQ", market: lang === "ar" ? "الأمريكي" : "US" },
    { name: "Dow Jones", market: lang === "ar" ? "الأمريكي" : "US" },
  ];

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "بيانات توضيحية — ليست لحظية" : "Demo data — not live"}
        title={t("nav.dashboard")}
        subtitle={
          lang === "ar"
            ? "جرّب رسوماً احترافية بأطر زمنية مختلفة. كل الأرقام هنا توضيحية مولّدة للتعليم."
            : "Try professional charts across timeframes. All numbers here are generated demo data for teaching."
        }
        icon="Candles"
      />

      <div className="shell pb-12">
        {/* شريط المؤشّرات */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {indices.map((idx) => (
            <div key={idx.name} className="card p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{idx.name}</span>
                <DemoBadge text={lang === "ar" ? "توضيحي" : "Demo"} />
              </div>
              <p className="num mt-2 text-lg font-extrabold text-muted">—</p>
              <p className="text-[11px] text-muted">{idx.market}</p>
            </div>
          ))}
        </div>

        {/* حالة السوق وملاحظة المصدر */}
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border bg-[rgb(var(--surface-raised))] px-4 py-3 text-xs">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-gold-400" /> {lang === "ar" ? "الحالة: بيانات توضيحية" : "Status: demo data"}</span>
          <span className="text-muted">·</span>
          <span className="text-muted">{lang === "ar" ? "المصدر: مولّد تعليمي داخلي" : "Source: internal teaching generator"}</span>
          <span className="text-muted">·</span>
          <span className="num text-muted">{new Date().toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US")}</span>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[260px_1fr]">
          {/* قائمة الرموز */}
          <aside className="order-2 lg:order-1">
            <div className="card p-3">
              <div className="relative mb-2">
                <Icon.Search width={16} className="pointer-events-none absolute inset-y-0 start-2.5 my-auto text-muted" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={lang === "ar" ? "ابحث عن رمز…" : "Search symbol…"}
                  className="w-full rounded-lg border bg-[rgb(var(--surface))] py-2 ps-8 pe-3 text-sm outline-none focus:border-gold-400/60"
                />
              </div>
              <div className="grid gap-1">
                {filtered.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSymbol(c)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-start text-sm transition ${
                      symbol.id === c.id ? "bg-gold-400/15 text-gold-700 dark:text-gold-200" : "hover:bg-[rgb(var(--border))]/40"
                    }`}
                  >
                    <span>
                      <span className="num font-bold">{c.ticker}</span>
                      <span className="ms-2 text-xs text-muted">{tx(c.name)}</span>
                    </span>
                    <span className="num text-xs text-muted">{c.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* الرسم */}
          <div className="order-1 lg:order-2">
            <div className="card p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-xl font-extrabold">{tx(symbol.name)}</h3>
                    <span className="chip num text-[10px]">{symbol.ticker}</span>
                  </div>
                  <p className="num mt-1 text-2xl font-extrabold">
                    {symbol.price} <span className="text-sm font-medium text-muted">{symbol.currency}</span>
                    <span className={`ms-3 text-sm font-bold ${change >= 0 ? "text-bull" : "text-bear"}`}>
                      {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
                    </span>
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => setChartType("candles")} className={`btn-ghost h-8 !px-2 ${chartType === "candles" ? "text-gold-500" : ""}`} title="Candles"><Icon.Candles width={16} /></button>
                  <button onClick={() => setChartType("area")} className={`btn-ghost h-8 !px-2 ${chartType === "area" ? "text-gold-500" : ""}`} title="Area"><Icon.Chart width={16} /></button>
                </div>
              </div>

              {/* أطر زمنية */}
              <div className="mb-4 flex gap-1.5">
                {timeframes.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setTf(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      tf === f.id ? "bg-navy-900 text-gold-400 dark:bg-navy-700" : "text-muted hover:bg-[rgb(var(--border))]/40"
                    }`}
                  >
                    {f.id}
                  </button>
                ))}
              </div>

              <PriceChart candles={candles} type={chartType} height={400} />

              <div className="mt-3 flex items-center justify-between">
                <p className="text-[11px] text-muted">
                  {lang === "ar" ? "حركة سعر توضيحية مولّدة — ليست حقيقية ولا لحظية." : "Illustrative generated price action — not real or live."}
                </p>
                <Link to={`/research/${symbol.id}`} className="btn-ghost text-xs">
                  {lang === "ar" ? "تحليل الشركة" : "Analyze company"}
                  {lang === "ar" ? <Icon.ArrowLeft width={14} /> : <Icon.ArrowRight width={14} />}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
