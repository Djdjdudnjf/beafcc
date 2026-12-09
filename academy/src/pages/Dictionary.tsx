import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import { terms, categories, type TermCategory } from "@/data/dictionary";

export default function Dictionary() {
  const { t, tx, lang } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<TermCategory | "all">("all");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return terms.filter((x) => {
      const okCat = cat === "all" || x.category === cat;
      const okTerm =
        !term ||
        x.en.toLowerCase().includes(term) ||
        x.ar.includes(term) ||
        x.def.ar.includes(term) ||
        x.def.en.toLowerCase().includes(term);
      return okCat && okTerm;
    });
  }, [q, cat]);

  return (
    <>
      <PageHeader
        badge={`${terms.length}+ ${lang === "ar" ? "مصطلحاً" : "terms"}`}
        title={t("nav.dictionary")}
        subtitle={
          lang === "ar"
            ? "مصطلحات مالية بالعربي والإنجليزي، كل واحد بشرح مبسّط ومثال عملي ومصطلحات مرتبطة."
            : "Financial terms in Arabic and English, each with a simple explanation, a practical example and related terms."
        }
        icon="Dict"
      />

      <div className="shell pb-12">
        {/* البحث */}
        <div className="relative mb-4">
          <Icon.Search width={18} className="pointer-events-none absolute inset-y-0 start-3 my-auto text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={lang === "ar" ? "ابحث عن مصطلح…" : "Search a term…"}
            className="w-full rounded-xl border bg-[rgb(var(--surface-raised))] py-3 ps-10 pe-4 text-sm outline-none focus:border-gold-400/60 focus:ring-2 focus:ring-gold-400/30"
          />
        </div>

        {/* الفئات */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          <button
            onClick={() => setCat("all")}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${cat === "all" ? "border-gold-400 bg-gold-400/10 text-gold-600 dark:text-gold-300" : "text-muted"}`}
          >
            {lang === "ar" ? "الكل" : "All"}
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${cat === c.id ? "border-gold-400 bg-gold-400/10 text-gold-600 dark:text-gold-300" : "text-muted"}`}
            >
              {tx(c.label)}
            </button>
          ))}
        </div>

        {/* قائمة المصطلحات */}
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((term) => (
            <div key={term.en} className="card p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold">{lang === "ar" ? term.ar : term.en}</h3>
                <span className="text-sm text-muted">{lang === "ar" ? term.en : term.ar}</span>
              </div>
              <p className="mt-2 text-sm leading-7">{tx(term.def)}</p>
              <div className="mt-3 rounded-lg border bg-[rgb(var(--surface))] p-3">
                <p className="text-xs font-bold text-gold-500">{lang === "ar" ? "مثال" : "Example"}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{tx(term.example)}</p>
              </div>
              {term.related.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-muted">{lang === "ar" ? "مرتبط:" : "Related:"}</span>
                  {term.related.map((r) => (
                    <button
                      key={r}
                      onClick={() => setQ(r)}
                      className="chip text-[11px] hover:border-gold-400/60 hover:text-gold-500"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="mt-10 text-center text-muted">{t("common.noResults")}</p>}
      </div>
    </>
  );
}
