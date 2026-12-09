import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader, Callout } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import {
  companies,
  marketCap,
  peRatio,
  revenueGrowth,
  dividendYield,
  debtToEquity,
  roe,
  netMargin,
  latest,
  fmtMoney,
  type Company,
} from "@/data/companies";

export default function Research() {
  const { t, tx, lang } = useI18n();
  const [q, setQ] = useState("");
  const [market, setMarket] = useState<"all" | "saudi" | "us">("all");
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return companies.filter((c) => {
      const okMarket = market === "all" || c.market === market;
      const okTerm =
        !term ||
        c.ticker.toLowerCase().includes(term) ||
        c.name.ar.includes(term) ||
        c.name.en.toLowerCase().includes(term) ||
        c.sector.ar.includes(term) ||
        c.sector.en.toLowerCase().includes(term);
      return okMarket && okTerm;
    });
  }, [q, market]);

  function toggleSelect(id: string) {
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p));
  }

  const compareList = companies.filter((c) => selected.includes(c.id));

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "بيانات توضيحية خيالية" : "Fictional demo data"}
        title={t("nav.research")}
        subtitle={
          lang === "ar"
            ? "تدرّب على أدوات تحليل الشركات: اللوحة الأساسية، عارض القوائم، والمقارنة. الشركات هنا خيالية لتعلّم الأداة بأمان."
            : "Practice company-analysis tools: the fundamental dashboard, statement viewer and comparison. Companies here are fictional, so you learn the tool safely."
        }
        icon="Chart"
      />

      <div className="shell pb-12">
        <Callout tone="info" title={lang === "ar" ? "من أين آتي بالبيانات الحقيقية؟" : "Where do real numbers come from?"}>
          {lang === "ar"
            ? "للسوق السعودي: موقع «تداول» الرسمي. للسوق الأمريكي: قاعدة «EDGAR» التابعة لـ SEC. هذي المنصّة تعلّمك كيف تقرأ تلك الأرقام، لا أن تختلقها."
            : "Saudi market: the official Tadawul site. US market: the SEC's 'EDGAR' database. This platform teaches you how to read those numbers, not to fabricate them."}
        </Callout>

        {/* أدوات البحث */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Icon.Search width={18} className="pointer-events-none absolute inset-y-0 start-3 my-auto text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={lang === "ar" ? "ابحث باسم أو رمز أو قطاع…" : "Search by name, ticker or sector…"}
              className="w-full rounded-xl border bg-[rgb(var(--surface-raised))] py-2.5 ps-10 pe-4 text-sm outline-none focus:border-gold-400/60 focus:ring-2 focus:ring-gold-400/30"
            />
          </div>
          <div className="flex gap-1.5">
            {(["all", "saudi", "us"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMarket(m)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  market === m ? "border-gold-400 bg-gold-400/10 text-gold-600 dark:text-gold-300" : "text-muted hover:text-[rgb(var(--text))]"
                }`}
              >
                {m === "all" ? (lang === "ar" ? "الكل" : "All") : m === "saudi" ? (lang === "ar" ? "السعودي" : "Saudi") : (lang === "ar" ? "الأمريكي" : "US")}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setCompareMode((v) => !v);
              setSelected([]);
            }}
            className={compareMode ? "btn-primary" : "btn-ghost"}
          >
            <Icon.Scale width={16} /> {lang === "ar" ? "قارن" : "Compare"}
          </button>
        </div>

        {/* جدول المقارنة */}
        {compareMode && compareList.length >= 2 && (
          <div className="card mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="px-4 py-3 text-start font-semibold text-muted">{lang === "ar" ? "المقياس" : "Metric"}</th>
                  {compareList.map((c) => (
                    <th key={c.id} className="px-4 py-3 text-start font-bold">{tx(c.name)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { k: lang === "ar" ? "السعر" : "Price", f: (c: Company) => `${c.price} ${c.currency}` },
                  { k: lang === "ar" ? "القيمة السوقية" : "Market cap", f: (c: Company) => fmtMoney(marketCap(c), lang) },
                  { k: "P/E", f: (c: Company) => peRatio(c).toFixed(1) },
                  { k: "ROE", f: (c: Company) => `${roe(c).toFixed(1)}%` },
                  { k: lang === "ar" ? "هامش صافي" : "Net margin", f: (c: Company) => `${netMargin(c).toFixed(1)}%` },
                  { k: lang === "ar" ? "دين/حقوق" : "Debt/Equity", f: (c: Company) => debtToEquity(c).toFixed(2) },
                  { k: lang === "ar" ? "نمو الإيراد" : "Rev. growth", f: (c: Company) => `${revenueGrowth(c).toFixed(1)}%` },
                  { k: lang === "ar" ? "عائد التوزيع" : "Div. yield", f: (c: Company) => `${dividendYield(c).toFixed(1)}%` },
                ].map((row, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="px-4 py-2.5 font-medium text-muted">{row.k}</td>
                    {compareList.map((c) => (
                      <td key={c.id} className="num px-4 py-2.5">{row.f(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {compareMode && (
          <p className="mt-3 text-sm text-muted">
            {lang === "ar"
              ? `اختر ٢ إلى ٣ شركات للمقارنة (المحدّد: ${selected.length}).`
              : `Pick 2 to 3 companies to compare (selected: ${selected.length}).`}
          </p>
        )}

        {/* شبكة الشركات */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const picked = selected.includes(c.id);
            const Wrapper: React.ElementType = compareMode ? "button" : Link;
            const wrapProps = compareMode
              ? { onClick: () => toggleSelect(c.id), type: "button" as const }
              : { to: `/research/${c.id}` };
            return (
              <Wrapper
                key={c.id}
                {...wrapProps}
                className={`card group p-5 text-start transition hover:-translate-y-0.5 hover:shadow-glow ${
                  picked ? "ring-2 ring-gold-400" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy-900 text-xs font-bold text-gold-400 dark:bg-navy-700">
                    {c.ticker.slice(0, 2)}
                  </span>
                  {compareMode ? (
                    <span className={`grid h-6 w-6 place-items-center rounded-full border ${picked ? "border-gold-400 bg-gold-400 text-navy-950" : ""}`}>
                      {picked && <Icon.Check width={13} />}
                    </span>
                  ) : (
                    <span className="chip num text-[10px]">{c.ticker}</span>
                  )}
                </div>
                <h3 className="mt-3 font-display font-bold">{tx(c.name)}</h3>
                <p className="text-xs text-muted">{tx(c.sector)} · {c.market === "saudi" ? (lang === "ar" ? "تداول" : "Tadawul") : (lang === "ar" ? "أمريكي" : "US")}</p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div><p className="num text-sm font-bold">{c.price}</p><p className="text-[10px] text-muted">{lang === "ar" ? "السعر" : "Price"}</p></div>
                  <div><p className="num text-sm font-bold">{peRatio(c).toFixed(1)}</p><p className="text-[10px] text-muted">P/E</p></div>
                  <div><p className={`num text-sm font-bold ${revenueGrowth(c) >= 0 ? "text-bull" : "text-bear"}`}>{revenueGrowth(c) >= 0 ? "+" : ""}{revenueGrowth(c).toFixed(0)}%</p><p className="text-[10px] text-muted">{lang === "ar" ? "نمو" : "Growth"}</p></div>
                </div>
                <p className="num mt-3 text-[11px] text-muted">{latest(c).year} · {fmtMoney(marketCap(c), lang)}</p>
              </Wrapper>
            );
          })}
        </div>
        {filtered.length === 0 && <p className="mt-10 text-center text-muted">{t("common.noResults")}</p>}
      </div>
    </>
  );
}
