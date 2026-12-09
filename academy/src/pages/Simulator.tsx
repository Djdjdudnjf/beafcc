import { useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader, StatCard, Callout } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import { Donut } from "@/components/ui/MiniCharts";
import { useSimulator, START_BALANCE } from "@/lib/simulator";
import { companies, getCompany } from "@/data/companies";

const palette = ["#d4a53a", "#12a47a", "#4f6aa0", "#e04f5f", "#7f93bd", "#a06f20"];

export default function Simulator() {
  const { t, tx, lang } = useI18n();
  const sim = useSimulator();
  const [sel, setSel] = useState(companies[0].id);
  const [qty, setQty] = useState(10);
  const [msg, setMsg] = useState<string | null>(null);

  const company = getCompany(sel)!;
  const cost = company.price * qty;
  const fmt = (n: number) => n.toLocaleString(lang === "ar" ? "ar-SA" : "en-US", { maximumFractionDigits: 0 });

  function doBuy() {
    const r = sim.buy(sel, qty);
    setMsg(r.ok ? (lang === "ar" ? "تم الشراء ✓" : "Bought ✓") : lang === "ar" ? "رصيدك لا يكفي" : "Insufficient balance");
    setTimeout(() => setMsg(null), 2500);
  }
  function doSell() {
    const r = sim.sell(sel, qty);
    setMsg(r.ok ? (lang === "ar" ? "تم البيع ✓" : "Sold ✓") : lang === "ar" ? "لا تملك هذا العدد" : "You don't own that many");
    setTimeout(() => setMsg(null), 2500);
  }

  const holdingIds = Object.keys(sim.holdings);
  const slices = holdingIds.map((id, i) => {
    const c = getCompany(id)!;
    return { label: c.ticker, value: c.price * sim.holdings[id].shares, color: palette[i % palette.length] };
  });
  if (sim.cash > 0) slices.push({ label: lang === "ar" ? "نقد" : "Cash", value: sim.cash, color: "#616d84" });

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "محاكاة بأموال افتراضية" : "Simulation with virtual money"}
        title={t("nav.simulator")}
        subtitle={
          lang === "ar"
            ? "تدرّب على بناء محفظة بلا أي مخاطرة. كل الصفقات وهمية والأسعار توضيحية."
            : "Practice building a portfolio with zero risk. All trades are virtual and prices are illustrative."
        }
        icon="Wallet"
      />

      <div className="shell pb-12">
        <Callout tone="warn" title={lang === "ar" ? "تنبيه مهم" : "Important notice"}>
          {lang === "ar"
            ? "هذا محاكٍ تعليمي بالكامل. لا يوجد مال حقيقي، ولا ربط بأي حساب أو وسيط، ولا تنفيذ لصفقات فعلية."
            : "This is a fully educational simulator. No real money, no link to any account or broker, and no real trades."}
        </Callout>

        {/* بطاقات الأداء */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard value={`${fmt(sim.totalValue)}`} label={lang === "ar" ? "إجمالي المحفظة (ريال)" : "Total value (SAR)"} icon="Wallet" />
          <StatCard value={`${fmt(sim.cash)}`} label={lang === "ar" ? "النقد المتاح" : "Available cash"} icon="Spark" />
          <StatCard value={`${fmt(sim.holdingsValue)}`} label={lang === "ar" ? "قيمة الأسهم" : "Holdings value"} icon="Chart" />
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <span className={`num text-2xl font-extrabold md:text-3xl ${sim.totalPnL >= 0 ? "text-bull" : "text-bear"}`}>
                {sim.totalPnL >= 0 ? "+" : ""}{fmt(sim.totalPnL)}
              </span>
              <span className={`grid h-9 w-9 place-items-center rounded-lg ${sim.totalPnL >= 0 ? "bg-bull/15 text-bull" : "bg-bear/15 text-bear"}`}>
                <Icon.Trophy width={18} />
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              {lang === "ar" ? "الربح/الخسارة" : "Profit / loss"}{" "}
              <span className="num">({((sim.totalPnL / START_BALANCE) * 100).toFixed(1)}%)</span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_340px]">
          {/* المحفظة */}
          <div className="order-2 lg:order-1">
            <div className="card p-5">
              <h3 className="mb-4 font-display text-lg font-bold">{lang === "ar" ? "محفظتي" : "My portfolio"}</h3>
              {holdingIds.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted">
                  {lang === "ar" ? "لا تملك أسهماً بعد. ابدأ بأول عملية شراء ←" : "You own no shares yet. Make your first buy →"}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-muted">
                        <th className="px-3 py-2 text-start font-semibold">{lang === "ar" ? "الشركة" : "Company"}</th>
                        <th className="num px-3 py-2 text-end font-semibold">{lang === "ar" ? "الكمية" : "Qty"}</th>
                        <th className="num px-3 py-2 text-end font-semibold">{lang === "ar" ? "التكلفة" : "Avg cost"}</th>
                        <th className="num px-3 py-2 text-end font-semibold">{lang === "ar" ? "السعر" : "Price"}</th>
                        <th className="num px-3 py-2 text-end font-semibold">{lang === "ar" ? "ربح/خسارة" : "P/L"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {holdingIds.map((id) => {
                        const c = getCompany(id)!;
                        const h = sim.holdings[id];
                        const pnl = (c.price - h.avgCost) * h.shares;
                        return (
                          <tr key={id} className="border-b last:border-0">
                            <td className="px-3 py-2.5">
                              <Link to={`/research/${id}`} className="font-medium link-underline">{tx(c.name)}</Link>
                            </td>
                            <td className="num px-3 py-2.5 text-end">{h.shares}</td>
                            <td className="num px-3 py-2.5 text-end">{h.avgCost.toFixed(1)}</td>
                            <td className="num px-3 py-2.5 text-end">{c.price}</td>
                            <td className={`num px-3 py-2.5 text-end font-bold ${pnl >= 0 ? "text-bull" : "text-bear"}`}>
                              {pnl >= 0 ? "+" : ""}{fmt(pnl)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* توزيع المحفظة */}
            {slices.length > 0 && (
              <div className="card mt-4 p-5">
                <h3 className="mb-4 font-display text-lg font-bold">{lang === "ar" ? "توزيع المحفظة" : "Portfolio allocation"}</h3>
                <Donut slices={slices} />
              </div>
            )}

            {/* سجل العمليات */}
            {sim.txns.length > 0 && (
              <div className="card mt-4 p-5">
                <h3 className="mb-3 font-display text-lg font-bold">{lang === "ar" ? "سجل العمليات" : "Transaction history"}</h3>
                <div className="grid gap-2">
                  {sim.txns.slice(0, 12).map((tx0) => {
                    const c = getCompany(tx0.companyId);
                    return (
                      <div key={tx0.id} className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
                        <span className="flex items-center gap-2">
                          <span className={`chip ${tx0.type === "buy" ? "border-bull/40 text-bull" : "border-bear/40 text-bear"}`}>
                            {tx0.type === "buy" ? (lang === "ar" ? "شراء" : "Buy") : lang === "ar" ? "بيع" : "Sell"}
                          </span>
                          {c ? tx(c.name) : tx0.companyId}
                        </span>
                        <span className="num text-muted">
                          {tx0.shares} × {tx0.price}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* لوحة التداول + قائمة المتابعة */}
          <aside className="order-1 lg:order-2">
            <div className="sticky top-20 grid gap-4">
              <div className="card p-5">
                <h3 className="mb-3 font-display text-lg font-bold">{lang === "ar" ? "تنفيذ صفقة وهمية" : "Place a virtual trade"}</h3>
                <label className="mb-1 block text-xs font-semibold text-muted">{lang === "ar" ? "الشركة" : "Company"}</label>
                <select
                  value={sel}
                  onChange={(e) => setSel(e.target.value)}
                  className="mb-3 w-full rounded-lg border bg-[rgb(var(--surface))] px-3 py-2 text-sm outline-none focus:border-gold-400/60"
                >
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.ticker} — {tx(c.name)} ({c.price} {c.currency})
                    </option>
                  ))}
                </select>

                <label className="mb-1 block text-xs font-semibold text-muted">{lang === "ar" ? "الكمية" : "Quantity"}</label>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="mb-3 w-full rounded-lg border bg-[rgb(var(--surface))] px-3 py-2 text-sm outline-none focus:border-gold-400/60"
                />

                <div className="mb-3 flex items-center justify-between rounded-lg bg-[rgb(var(--surface))] px-3 py-2 text-sm">
                  <span className="text-muted">{lang === "ar" ? "التكلفة" : "Cost"}</span>
                  <span className="num font-bold">{fmt(cost)} {company.currency}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button onClick={doBuy} className="btn bg-bull text-white hover:opacity-90">{lang === "ar" ? "شراء" : "Buy"}</button>
                  <button onClick={doSell} className="btn bg-bear text-white hover:opacity-90">{lang === "ar" ? "بيع" : "Sell"}</button>
                </div>
                <button onClick={() => sim.toggleWatch(sel)} className="btn-ghost mt-2 w-full text-sm">
                  <Icon.Bookmark width={15} className={sim.isWatched(sel) ? "text-gold-400" : ""} />
                  {sim.isWatched(sel) ? (lang === "ar" ? "في قائمة المتابعة" : "In watchlist") : lang === "ar" ? "أضف للمتابعة" : "Add to watchlist"}
                </button>
                {msg && <p className="mt-3 text-center text-sm font-semibold text-gold-500">{msg}</p>}
              </div>

              {/* قائمة المتابعة */}
              {sim.watchlist.length > 0 && (
                <div className="card p-5">
                  <h3 className="mb-3 font-display text-base font-bold">{lang === "ar" ? "قائمة المتابعة" : "Watchlist"}</h3>
                  <div className="grid gap-1.5">
                    {sim.watchlist.map((id) => {
                      const c = getCompany(id);
                      if (!c) return null;
                      return (
                        <button
                          key={id}
                          onClick={() => setSel(id)}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-start text-sm hover:bg-[rgb(var(--border))]/40"
                        >
                          <span className="num font-bold">{c.ticker}</span>
                          <span className="num text-muted">{c.price} {c.currency}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  if (confirm(lang === "ar" ? "إعادة المحفظة لرصيد البداية؟" : "Reset portfolio to starting balance?")) sim.reset();
                }}
                className="btn-ghost text-xs text-bear"
              >
                <Icon.Close width={14} /> {lang === "ar" ? "إعادة ضبط المحفظة" : "Reset portfolio"}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
