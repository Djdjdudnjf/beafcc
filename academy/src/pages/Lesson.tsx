import { useParams, Link, useNavigate } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { useProgress } from "@/lib/progress";
import { Icon } from "@/components/ui/Icons";
import { LessonBody } from "@/components/lesson/LessonBody";
import { CheckItem } from "@/components/ui/common";
import { getLesson, getNeighbors, getLevelOf } from "@/data/curriculum";
import NotFound from "./NotFound";

export default function Lesson() {
  const { id = "" } = useParams();
  const { t, tx, lang } = useI18n();
  const navigate = useNavigate();
  const { isLessonDone, toggleLesson, isSaved, toggleSaved, notes, setNote } = useProgress();

  const lesson = getLesson(id);
  if (!lesson) return <NotFound />;

  const level = getLevelOf(id);
  const { prev, next } = getNeighbors(id);
  const done = isLessonDone(id);
  const saved = isSaved(id);
  const PrevIcon = lang === "ar" ? Icon.ArrowRight : Icon.ArrowLeft;
  const NextIcon = lang === "ar" ? Icon.ArrowLeft : Icon.ArrowRight;

  return (
    <article className="shell max-w-3xl py-10">
      {/* مسار التنقّل */}
      <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link to="/academy" className="link-underline">{t("nav.academy")}</Link>
        <span>/</span>
        {level && <span>{tx(level.title)}</span>}
      </nav>

      <div className="flex flex-wrap items-center gap-3">
        <span className="chip">
          {t("common.level")} <span className="num">{lesson.level}</span>
        </span>
        <span className="chip">
          <Icon.Book width={13} /> <span className="num">{lesson.minutes}</span> {t("common.minutes")}
        </span>
        {done && (
          <span className="chip border-bull/40 text-bull">
            <Icon.Check width={13} /> {t("common.completed")}
          </span>
        )}
      </div>

      <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-4xl">
        {tx(lesson.title)}
      </h1>
      <p className="mt-3 text-lg leading-8 text-muted">{tx(lesson.summary)}</p>

      {/* أزرار الإجراءات */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button onClick={() => toggleLesson(id)} className={done ? "btn-ghost" : "btn-primary"}>
          {done ? (
            <>
              <Icon.Check width={16} /> {lang === "ar" ? "تم الإنهاء" : "Done"}
            </>
          ) : (
            t("common.markDone")
          )}
        </button>
        <button onClick={() => toggleSaved(id)} className="btn-ghost">
          <Icon.Bookmark width={16} className={saved ? "text-gold-400" : ""} />
          {saved ? t("common.saved") : t("common.save")}
        </button>
      </div>

      <hr className="my-8 border-[rgb(var(--border))]" />

      {/* محتوى الدرس */}
      <LessonBody blocks={lesson.blocks} />

      {/* الخلاصات */}
      <section className="mt-10 rounded-2xl border border-gold-400/30 bg-gold-400/5 p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
          <Icon.Spark width={18} className="text-gold-500" />
          {lang === "ar" ? "الخلاصات المفتاحية" : "Key takeaways"}
        </h2>
        <ul className="grid gap-3">
          {lesson.takeaways[lang].map((tk, i) => (
            <CheckItem key={i}>{tk}</CheckItem>
          ))}
        </ul>
      </section>

      {/* ملاحظاتي */}
      <section className="mt-8">
        <label className="mb-2 block text-sm font-semibold">
          {lang === "ar" ? "ملاحظاتي الشخصية" : "My personal notes"}
        </label>
        <textarea
          value={notes[id] ?? ""}
          onChange={(e) => setNote(id, e.target.value)}
          rows={3}
          placeholder={lang === "ar" ? "اكتب ما فهمته بكلماتك… (يُحفظ تلقائياً)" : "Write what you understood in your words… (saved automatically)"}
          className="w-full rounded-xl border bg-[rgb(var(--surface-raised))] p-4 text-sm leading-7 outline-none focus:border-gold-400/60 focus:ring-2 focus:ring-gold-400/30"
        />
      </section>

      {/* مكّن الإنهاء ثم انتقل */}
      {next && (
        <div className="mt-8 rounded-2xl border bg-[rgb(var(--surface))] p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-gold-500">
            {lang === "ar" ? "الدرس المقترح التالي" : "Suggested next lesson"}
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="font-semibold">{tx(next.title)}</p>
            <button
              onClick={() => {
                if (!done) toggleLesson(id);
                navigate(`/academy/${next.id}`);
              }}
              className="btn-primary shrink-0"
            >
              {lang === "ar" ? "أنهِ وتابع" : "Finish & continue"} <NextIcon width={16} />
            </button>
          </div>
        </div>
      )}

      {/* السابق/التالي */}
      <nav className="mt-6 flex items-center justify-between gap-3">
        {prev ? (
          <Link to={`/academy/${prev.id}`} className="btn-ghost">
            <PrevIcon width={16} /> {t("common.prev")}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/academy/${next.id}`} className="btn-ghost">
            {t("common.next")} <NextIcon width={16} />
          </Link>
        ) : (
          <Link to="/quizzes" className="btn-primary">
            {lang === "ar" ? "اختبر فهمك" : "Test your understanding"} <NextIcon width={16} />
          </Link>
        )}
      </nav>
    </article>
  );
}
