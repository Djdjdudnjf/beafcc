import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { useProgress } from "@/lib/progress";
import { PageHeader, StatCard } from "@/components/ui/common";
import { Icon, type IconName } from "@/components/ui/Icons";
import { allLessons, getLesson, levels, totalLessons } from "@/data/curriculum";

export default function ProgressPage() {
  const { t, tx, lang } = useI18n();
  const { completedLessons, savedLessons, quizResults, streak, isLessonDone, resetAll } = useProgress();

  const pct = Math.round((completedLessons.length / totalLessons) * 100);

  // المستوى الحالي: أول مستوى لم يكتمل بالكامل.
  const currentLevel =
    levels.find((lv) => lv.lessons.some((l) => !isLessonDone(l.id))) ?? levels[levels.length - 1];

  // الدرس المقترح التالي: أول درس غير مكتمل في المسار.
  const nextLesson = allLessons.find((l) => !isLessonDone(l.id));

  const bestByQuiz = Object.values(
    quizResults.reduce<Record<string, (typeof quizResults)[number]>>((acc, r) => {
      const prev = acc[r.quizId];
      if (!prev || r.score / r.total > prev.score / prev.total) acc[r.quizId] = r;
      return acc;
    }, {}),
  );

  // الإنجازات: تُفتح بناءً على التقدّم الفعلي.
  const achievements: { icon: IconName; title: Bi; done: boolean }[] = [
    { icon: "Spark", title: { ar: "أول خطوة", en: "First step" }, done: completedLessons.length >= 1 },
    { icon: "Book", title: { ar: "خمسة دروس", en: "Five lessons" }, done: completedLessons.length >= 5 },
    { icon: "Flame", title: { ar: "سلسلة ٣ أيام", en: "3-day streak" }, done: streak.count >= 3 },
    { icon: "Quiz", title: { ar: "أول اختبار", en: "First quiz" }, done: quizResults.length >= 1 },
    { icon: "Check", title: { ar: "مستوى مكتمل", en: "A full level" }, done: levels.some((lv) => lv.lessons.every((l) => isLessonDone(l.id))) },
    { icon: "Trophy", title: { ar: "أنهيت كل الدروس", en: "All lessons done" }, done: completedLessons.length >= totalLessons },
  ];

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "محفوظ على جهازك" : "Saved on your device"}
        title={t("nav.progress")}
        subtitle={
          lang === "ar"
            ? "كل ما تنجزه يُحفظ تلقائياً في هذا المتصفح. تابع تقدّمك وإنجازاتك هنا."
            : "Everything you complete is auto-saved in this browser. Track your progress and achievements here."
        }
        icon="Trophy"
      />

      <div className="shell grid gap-6 pb-12">
        {/* إحصاءات */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard value={`${pct}%`} label={lang === "ar" ? "نسبة الإنجاز" : "Completion"} icon="Spark" />
          <StatCard value={`${completedLessons.length}/${totalLessons}`} label={lang === "ar" ? "دروس مكتملة" : "Lessons done"} icon="Book" />
          <StatCard value={streak.count} label={lang === "ar" ? "سلسلة الأيام" : "Day streak"} icon="Flame" />
          <StatCard value={quizResults.length} label={lang === "ar" ? "اختبارات مُجراة" : "Quizzes taken"} icon="Quiz" />
        </div>

        {/* المستوى الحالي + التالي */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-500">
              {lang === "ar" ? "مستواك الحالي" : "Your current level"}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold">
              {t("common.level")} {currentLevel.id}: {tx(currentLevel.title)}
            </h3>
            <p className="mt-1 text-sm text-muted">{tx(currentLevel.subtitle)}</p>
            <Link to="/academy" className="btn-ghost mt-4">
              {lang === "ar" ? "اذهب للأكاديمية" : "Go to academy"}
            </Link>
          </div>

          {nextLesson ? (
            <div className="card border-gold-400/30 p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-gold-500">
                {lang === "ar" ? "الدرس المقترح لك" : "Recommended next"}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold">{tx(nextLesson.title)}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{tx(nextLesson.summary)}</p>
              <Link to={`/academy/${nextLesson.id}`} className="btn-primary mt-4">
                {t("common.continue")}
              </Link>
            </div>
          ) : (
            <div className="card grid place-items-center p-6 text-center">
              <Icon.Trophy width={32} className="text-gold-400" />
              <p className="mt-2 font-bold">{lang === "ar" ? "أنهيت كل الدروس! 🎉" : "You finished every lesson! 🎉"}</p>
            </div>
          )}
        </div>

        {/* الإنجازات */}
        <section>
          <h3 className="mb-3 font-display text-lg font-bold">{lang === "ar" ? "الإنجازات" : "Achievements"}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {achievements.map((a, i) => {
              const I = Icon[a.icon];
              return (
                <div
                  key={i}
                  className={`card grid place-items-center gap-2 p-4 text-center ${a.done ? "" : "opacity-45"}`}
                >
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full ${
                      a.done ? "bg-gold-400/20 text-gold-500" : "bg-[rgb(var(--border))] text-muted"
                    }`}
                  >
                    <I width={20} />
                  </span>
                  <span className="text-xs font-semibold">{tx(a.title)}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* نتائج الاختبارات */}
        {bestByQuiz.length > 0 && (
          <section>
            <h3 className="mb-3 font-display text-lg font-bold">{lang === "ar" ? "أفضل نتائج الاختبارات" : "Best quiz results"}</h3>
            <div className="card divide-y">
              {bestByQuiz.map((r) => (
                <div key={r.quizId} className="flex items-center justify-between p-4">
                  <span className="font-medium">{r.quizId}</span>
                  <span className="num font-bold text-gold-500">
                    {r.score}/{r.total}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* الدروس المحفوظة */}
        {savedLessons.length > 0 && (
          <section>
            <h3 className="mb-3 font-display text-lg font-bold">{lang === "ar" ? "الدروس المحفوظة" : "Saved lessons"}</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {savedLessons.map((id) => {
                const l = getLesson(id);
                if (!l) return null;
                return (
                  <Link key={id} to={`/academy/${id}`} className="card flex items-center gap-3 p-4 hover:shadow-glow">
                    <Icon.Bookmark width={16} className="text-gold-400" />
                    <span className="font-medium">{tx(l.title)}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* إعادة الضبط */}
        <div className="flex justify-end">
          <button
            onClick={() => {
              if (confirm(lang === "ar" ? "متأكّد من مسح كل تقدّمك؟" : "Reset all your progress?")) resetAll();
            }}
            className="btn-ghost text-xs text-bear"
          >
            <Icon.Close width={14} /> {lang === "ar" ? "مسح كل التقدّم" : "Reset all progress"}
          </button>
        </div>
      </div>
    </>
  );
}

type Bi = { ar: string; en: string };
