import { Link, useParams } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { Icon } from "@/components/ui/Icons";
import { DemoBadge } from "@/components/ui/common";
import { PriceChart } from "@/components/PriceChart";
import { BarsChart, BarsLegend } from "@/components/ui/MiniCharts";
import {
  getCompany,
  latest,
  marketCap,
  peRatio,
  dividendYield,
  debtToEquity,
  netMargin,
  roe,
  revenueGrowth,
  earningsGrowth,
  fmtMoney,
} from "@/data/companies";
import { generateCandles } from "@/lib/priceSeries";
import { useMemo } from "react";
import NotFound from "./NotFound";

/** بطاقة مقياس مع شرح معناه (تعليم لا عرض أرقام فقط). */
function Metric({ label, value, explain, tone }: { label: string; value: string; explain: string; tone?: "good" | "bad" }) {
  return (
    <div className="card p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className={`num mt-1 text-xl font-extrabold ${tone === "good" ? "text-bull" : tone === "bad" ? "text-bear" : ""}`}>
        {value}
      </p>
      <p className="mt-1 text-[11px] leading-5 text-muted">{explain}</p>
    </div>
  );
}

export default function CompanyDetail() {
  const { id = "" } = useParams();
  const { t, tx, lang } = useI18n();
  const c = getCompany(id);

  const candles = useMemo(
    () => (c ? generateCandles(c.id + ":D", 180, c.price) : []),
    [c],
  );

  if (!c) return <NotFound />;

  const l = latest(c);
  const cur = c.currency;
  const fm = (v: number) => fmtMoney(v, lang);
  const revBars = c.fin.map((f) => ({ label: String(f.year), value: f.revenue }));
  const niBars = c.fin.map((f) => ({ label: String(f.year), value: f.netIncome }));

  return (
    <div className="shell py-8">
      {/* مسار */}
      <nav className="mb-4 flex items-center gap-2 text-sm text-muted">
        <Link to="/research" className="link-underline">{t("nav.research")}</Link>
        <span>/</span>
        <span>{tx(c.name)}</span>
      </nav>

      {/* ترويسة الشركة */}
      <div className="card flex flex-wrap items-center gap-4 p-5">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-navy-900 font-display text-lg font-extrabold text-gold-400 dark:bg-navy-700">
          {c.ticker.slice(0, 2)}
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-extrabold">{tx(c.name)}</h1>
            <span className="chip num">{c.ticker}</span>
            <span className="chip">{tx(c.sector)}</span>
            <span className="chip">{c.market === "saudi" ? (lang === "ar" ? "تداول" : "Tadawul") : (lang === "ar" ? "أمريكي" : "US")}</span>
          </div>
        </div>
        <div className="text-end">
          <p className="num text-2xl font-extrabold">
            {c.price.toLocaleString()} <span className="text-sm font-medium text-muted">{cur}</span>
          </p>
          <DemoBadge text={t("common.demoData")} />
        </div>
      </div>

      {/* نظرة عامة ونموذج العمل */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-2 flex items-center gap-2 font-bold"><Icon.Book width={16} className="text-gold-500" />{lang === "ar" ? "نظرة عامة" : "Overview"}</h3>
          <p className="text-sm leading-7 text-muted">{tx(c.overview)}</p>
        </div>
        <div className="card p-5">
          <h3 className="mb-2 flex items-center gap-2 font-bold"><Icon.Spark width={16} className="text-gold-500" />{lang === "ar" ? "نموذج العمل" : "Business model"}</h3>
          <p className="text-sm leading-7 text-muted">{tx(c.businessModel)}</p>
        </div>
      </div>

      {/* لوحة التحليل الأساسي */}
      <h2 className="mb-3 mt-8 font-display text-xl font-bold">{lang === "ar" ? "لوحة التحليل الأساسي" : "Fundamental dashboard"}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        <Metric label={lang === "ar" ? "القيمة السوقية" : "Market cap"} value={fm(marketCap(c))} explain={lang === "ar" ? "السعر × عدد الأسهم" : "Price × shares"} />
        <Metric label="P/E" value={peRatio(c).toFixed(1)} explain={lang === "ar" ? "كم تدفع مقابل كل ريال أرباح" : "Price per unit of earnings"} />
        <Metric label="EPS" value={l.eps.toFixed(2)} explain={lang === "ar" ? "ربحية السهم الواحد" : "Earnings per share"} />
        <Metric label={lang === "ar" ? "عائد التوزيع" : "Div. yield"} value={`${dividendYield(c).toFixed(1)}%`} explain={lang === "ar" ? "التوزيع السنوي ÷ السعر" : "Annual dividend ÷ price"} />
        <Metric label={lang === "ar" ? "هامش صافي" : "Net margin"} value={`${netMargin(c).toFixed(1)}%`} explain={lang === "ar" ? "صافي الربح ÷ الإيراد" : "Net profit ÷ revenue"} tone={netMargin(c) > 10 ? "good" : undefined} />
        <Metric label="ROE" value={`${roe(c).toFixed(1)}%`} explain={lang === "ar" ? "الربح ÷ حقوق الملكية" : "Profit ÷ equity"} tone={roe(c) > 12 ? "good" : undefined} />
        <Metric label={lang === "ar" ? "دين/حقوق" : "Debt/Equity"} value={debtToEquity(c).toFixed(2)} explain={lang === "ar" ? "أقل من ١ أكثر أماناً غالباً" : "Below 1 is usually safer"} tone={debtToEquity(c) > 1.5 ? "bad" : undefined} />
        <Metric label={lang === "ar" ? "نمو الإيراد" : "Rev. growth"} value={`${revenueGrowth(c).toFixed(1)}%`} explain={lang === "ar" ? "مقارنة بالسنة السابقة" : "Vs. prior year"} tone={revenueGrowth(c) > 0 ? "good" : "bad"} />
        <Metric label={lang === "ar" ? "نمو الأرباح" : "Earnings growth"} value={`${earningsGrowth(c).toFixed(1)}%`} explain={lang === "ar" ? "مقارنة بالسنة السابقة" : "Vs. prior year"} tone={earningsGrowth(c) > 0 ? "good" : "bad"} />
        <Metric label={lang === "ar" ? "التدفّق الحر" : "Free cash flow"} value={fm(l.freeCashFlow)} explain={lang === "ar" ? "نقد متبقٍّ بعد الإنفاق" : "Cash left after capex"} />
      </div>

      {/* الرسم التاريخي للسعر */}
      <div className="card mt-8 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-bold">{lang === "ar" ? "حركة السعر (١٨٠ يوماً)" : "Price action (180 days)"}</h3>
          <DemoBadge text={t("common.demoData")} />
        </div>
        <PriceChart candles={candles} type="candles" />
        <p className="mt-2 text-[11px] text-muted">
          {lang === "ar"
            ? "سلسلة أسعار توضيحية مولّدة للتعليم، وليست حركة سعر حقيقية."
            : "An illustrative generated price series for teaching — not real price action."}
        </p>
      </div>

      {/* رسوم الإيراد والأرباح */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-3 font-bold">{lang === "ar" ? "الإيرادات عبر السنين" : "Revenue over years"}</h3>
          <BarsChart data={revBars} />
          <BarsLegend data={revBars} format={fm} />
        </div>
        <div className="card p-5">
          <h3 className="mb-3 font-bold">{lang === "ar" ? "صافي الربح عبر السنين" : "Net profit over years"}</h3>
          <BarsChart data={niBars} color="#12a47a" />
          <BarsLegend data={niBars} format={fm} />
        </div>
      </div>

      {/* عارض القوائم المالية */}
      <h2 className="mb-3 mt-8 font-display text-xl font-bold">{lang === "ar" ? "عارض القوائم المالية" : "Financial statement viewer"}</h2>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-muted">
              <th className="px-4 py-3 text-start font-semibold">{lang === "ar" ? "البند" : "Item"}</th>
              {c.fin.map((f) => (
                <th key={f.year} className="num px-4 py-3 text-end font-semibold">{f.year}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { k: lang === "ar" ? "الإيراد" : "Revenue", pick: (f: typeof l) => fm(f.revenue) },
              { k: lang === "ar" ? "صافي الربح" : "Net profit", pick: (f: typeof l) => fm(f.netIncome) },
              { k: "EPS", pick: (f: typeof l) => f.eps.toFixed(2) },
              { k: lang === "ar" ? "النقد التشغيلي" : "Operating cash", pick: (f: typeof l) => fm(f.operatingCashFlow) },
              { k: lang === "ar" ? "التدفّق الحر" : "Free cash flow", pick: (f: typeof l) => fm(f.freeCashFlow) },
              { k: lang === "ar" ? "إجمالي الدين" : "Total debt", pick: (f: typeof l) => fm(f.totalDebt) },
              { k: lang === "ar" ? "حقوق الملكية" : "Equity", pick: (f: typeof l) => fm(f.equity) },
              { k: lang === "ar" ? "توزيع السهم" : "Dividend/share", pick: (f: typeof l) => f.dividendPerShare.toFixed(2) },
            ].map((row, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="px-4 py-2.5 font-medium">{row.k}</td>
                {c.fin.map((f) => (
                  <td key={f.year} className="num px-4 py-2.5 text-end">{row.pick(f)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[11px] text-muted">{lang === "ar" ? "الأرقام بالمليون (ما لم يُذكر خلاف ذلك)، وكلها توضيحية خيالية." : "Figures in millions (unless noted), all fictional and illustrative."}</p>

      {/* القوّة والضعف */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="card border-bull/30 p-5">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-bull"><Icon.Check width={16} />{lang === "ar" ? "نقاط القوّة" : "Strengths"}</h3>
          <ul className="grid gap-2">
            {c.strengths[lang].map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm leading-6"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bull" />{s}</li>
            ))}
          </ul>
        </div>
        <div className="card border-bear/30 p-5">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-bear"><Icon.Close width={16} />{lang === "ar" ? "نقاط الضعف" : "Weaknesses"}</h3>
          <ul className="grid gap-2">
            {c.weaknesses[lang].map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm leading-6"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bear" />{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* المخاطر والمنافسون */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-bold"><Icon.Shield width={16} className="text-gold-500" />{lang === "ar" ? "أبرز المخاطر" : "Key risks"}</h3>
          <ul className="grid gap-2">
            {c.risks[lang].map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm leading-6"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />{s}</li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-bold"><Icon.Scale width={16} className="text-gold-500" />{lang === "ar" ? "المنافسون (خياليون)" : "Competitors (fictional)"}</h3>
          <div className="flex flex-wrap gap-2">
            {c.competitors.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
          <Link to="/simulator" className="btn-ghost mt-4 text-sm">
            <Icon.Wallet width={16} /> {lang === "ar" ? "جرّبها في المحاكي" : "Try it in the simulator"}
          </Link>
        </div>
      </div>
    </div>
  );
}
