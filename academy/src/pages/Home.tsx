import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { Icon } from "@/components/ui/Icons";
import { sections } from "@/lib/sections";
import { useProgress } from "@/lib/progress";

export default function Home() {
  const { t, lang } = useI18n();
  const { completedLessons, streak } = useProgress();

  return (
    <>
      {/* ===== البطل (Hero) ===== */}
      <section className="relative overflow-hidden border-b bg-navy-950 text-ink-50">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div
          className="absolute -top-32 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-400/20 blur-3xl"
          aria-hidden
        />
        <div className="shell relative py-20 md:py-28">
          <span className="chip border-gold-300/30 bg-white/5 text-gold-200">
            <Icon.Spark width={14} /> {t("home.hero.badge")}
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {t("home.hero.title1")}{" "}
            <span className="text-gold-400">{t("home.hero.title2")}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink-300 md:text-lg">
            {t("home.hero.subtitle")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/academy" className="btn-primary px-6 py-3 text-base">
              {t("home.hero.cta")}
              {lang === "ar" ? <Icon.ArrowLeft width={18} /> : <Icon.ArrowRight width={18} />}
            </Link>
            <Link
              to="/dashboard"
              className="btn border border-white/15 bg-white/5 px-6 py-3 text-base text-white hover:bg-white/10"
            >
              {t("home.hero.secondary")}
            </Link>
          </div>

          {/* شريط إحصاءات */}
          <div className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
            {[
              { v: "50+", k: "home.stats.lessons" as const },
              { v: "5", k: "home.stats.levels" as const },
              { v: "200+", k: "home.stats.terms" as const },
              { v: "2", k: "home.stats.markets" as const },
            ].map((s) => (
              <div key={s.k} className="bg-navy-950 p-5">
                <div className="num font-display text-2xl font-extrabold text-gold-400">{s.v}</div>
                <div className="mt-1 text-xs text-ink-300">{t(s.k)}</div>
              </div>
            ))}
          </div>

          {/* شريط تقدّم شخصي صغير لو بدأ المستخدم */}
          {(completedLessons.length > 0 || streak.count > 1) && (
            <div className="mt-6 inline-flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm">
              <span className="flex items-center gap-2 text-ink-200">
                <Icon.Check width={16} className="text-bull" />
                <span className="num">{completedLessons.length}</span> {t("common.completed")}
              </span>
              <span className="flex items-center gap-2 text-ink-200">
                <Icon.Flame width={16} className="text-gold-400" />
                <span className="num">{streak.count}</span>
                {lang === "ar" ? "أيام متتالية" : "day streak"}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ===== الأقسام ===== */}
      <section className="shell py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-extrabold md:text-3xl">
            {t("home.sections.title")}
          </h2>
          <p className="mt-3 text-muted">{t("home.sections.subtitle")}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => {
            const I = Icon[s.icon];
            return (
              <Link
                key={s.path}
                to={s.path}
                className="card group p-6 transition hover:-translate-y-0.5 hover:shadow-glow"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-gold-400 transition group-hover:scale-105 dark:bg-navy-700">
                  <I width={22} />
                </span>
                <h3 className="mt-4 flex items-center gap-2 font-display text-lg font-bold">
                  {t(s.labelKey)}
                  <span className="text-gold-400 opacity-0 transition group-hover:opacity-100">
                    {lang === "ar" ? <Icon.ArrowLeft width={16} /> : <Icon.ArrowRight width={16} />}
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {lang === "ar" ? s.descAr : s.descEn}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ===== شريحة السلامة التعليمية ===== */}
      <section className="shell pb-8">
        <div className="card flex flex-col items-start gap-4 border-gold-400/30 p-6 md:flex-row md:items-center">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-500">
            <Icon.Shield width={24} />
          </span>
          <div className="flex-1">
            <h3 className="font-bold">{t("footer.safety")}</h3>
            <p className="mt-1 text-sm leading-7 text-muted">
              {lang === "ar"
                ? "هذه منصة للتعلّم فقط. لا نعطي توصيات شراء أو بيع، ولا يوجد تداول بأموال حقيقية، ولا وعود بأرباح. أي قرار استثماري حقيقي يحتاج بالغاً مسؤولاً والالتزام بشروط العمر."
                : "This is a learning platform only. No buy/sell advice, no real-money trading, no profit promises. Any real investing decision needs a responsible adult and compliance with age rules."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
