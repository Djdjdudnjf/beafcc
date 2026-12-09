import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { useProgress } from "@/lib/progress";
import { PageHeader } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import { levels, totalLessons } from "@/data/curriculum";

const levelTone = [
  "from-navy-500/20",
  "from-bull/20",
  "from-gold-400/20",
  "from-navy-400/20",
  "from-bear/20",
];

export default function Academy() {
  const { t, tx, lang } = useI18n();
  const { completedLessons, isLessonDone, isSaved } = useProgress();
  const pct = Math.round((completedLessons.length / totalLessons) * 100);

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "٥ مستويات متدرّجة" : "5 progressive levels"}
        title={t("nav.academy")}
        subtitle={
          lang === "ar"
            ? "ابدأ من أول درس وتدرّج حتى تحليل شركة كاملة. كل درس يبني على الذي قبله."
            : "Start from the first lesson and progress to analyzing a whole company. Each lesson builds on the last."
        }
        icon="Book"
      />

      {/* شريط التقدّم العام */}
      <div className="shell">
        <div className="card flex flex-wrap items-center gap-4 p-5">
          <div className="flex-1">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold">{t("home.path.title")}</span>
              <span className="num text-muted">
                {completedLessons.length} / {totalLessons}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[rgb(var(--border))]">
              <div
                className="h-full rounded-full bg-gold-400 transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="num text-3xl font-extrabold text-gold-500">{pct}%</div>
        </div>
      </div>

      {/* المستويات */}
      <div className="shell grid gap-10 py-12">
        {levels.map((lv) => {
          const done = lv.lessons.filter((l) => isLessonDone(l.id)).length;
          return (
            <section key={lv.id}>
              <div className={`mb-5 rounded-2xl border bg-gradient-to-l ${levelTone[lv.id - 1]} to-transparent p-5`}>
                <div className="flex items-center gap-4">
                  <span className="num grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-xl font-extrabold text-gold-400 dark:bg-navy-700">
                    {lv.id}
                  </span>
                  <div className="flex-1">
                    <h2 className="font-display text-xl font-extrabold">{tx(lv.title)}</h2>
                    <p className="text-sm text-muted">{tx(lv.subtitle)}</p>
                  </div>
                  <span className="chip shrink-0">
                    <span className="num">{done}</span>/<span className="num">{lv.lessons.length}</span>
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {lv.lessons.map((l, i) => {
                  const d = isLessonDone(l.id);
                  return (
                    <Link
                      key={l.id}
                      to={`/academy/${l.id}`}
                      className="card group flex items-start gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-glow"
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-bold transition ${
                          d ? "bg-bull text-white" : "bg-[rgb(var(--surface))] text-muted group-hover:text-gold-500"
                        }`}
                      >
                        {d ? <Icon.Check width={16} /> : <span className="num">{i + 1}</span>}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-1.5 font-semibold">
                          {tx(l.title)}
                          {isSaved(l.id) && <Icon.Bookmark width={13} className="text-gold-400" />}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-sm leading-6 text-muted">{tx(l.summary)}</p>
                        <p className="num mt-2 text-xs text-muted">
                          {l.minutes} {t("common.minutes")}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
