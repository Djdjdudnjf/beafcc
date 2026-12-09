import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useProgress } from "@/lib/progress";
import { PageHeader } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import { QuizQuestion } from "@/components/lesson/QuizQuestion";
import { quizzes, type QuizMeta } from "@/data/quizzes";

const levelLabel = {
  beginner: { ar: "مبتدئ", en: "Beginner" },
  intermediate: { ar: "متوسط", en: "Intermediate" },
  advanced: { ar: "متقدّم", en: "Advanced" },
} as const;

const levelColor = {
  beginner: "border-bull/40 text-bull",
  intermediate: "border-gold-400/50 text-gold-600 dark:text-gold-300",
  advanced: "border-bear/40 text-bear",
} as const;

export default function Quizzes() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "اختبر فهمك لا حفظك" : "Test understanding, not memory"}
        title={t("nav.quizzes")}
        subtitle={
          lang === "ar"
            ? "أسئلة فيها حساب وقراءة أرقام وحالات. كل إجابة مشروحة لتتعلّم من الخطأ."
            : "Questions with calculations, number-reading and cases. Every answer is explained so you learn from mistakes."
        }
        icon="Quiz"
      />

      <div className="shell grid gap-4 pb-12">
        {quizzes.map((quiz) =>
          active === quiz.id ? (
            <QuizRunner key={quiz.id} quiz={quiz} onClose={() => setActive(null)} />
          ) : (
            <QuizCard key={quiz.id} quiz={quiz} onStart={() => setActive(quiz.id)} />
          ),
        )}
      </div>
    </>
  );
}

function QuizCard({ quiz, onStart }: { quiz: QuizMeta; onStart: () => void }) {
  const { tx, lang } = useI18n();
  const { bestQuiz } = useProgress();
  const best = bestQuiz(quiz.id);

  return (
    <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400 dark:bg-navy-700">
        <Icon.Quiz width={24} />
      </span>
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-bold">{tx(quiz.title)}</h3>
          <span className={`chip ${levelColor[quiz.level]}`}>{tx(levelLabel[quiz.level])}</span>
        </div>
        <p className="mt-1 text-sm text-muted">{tx(quiz.desc)}</p>
        <p className="num mt-2 text-xs text-muted">
          {quiz.questions.length} {lang === "ar" ? "أسئلة" : "questions"}
          {best && (
            <span className="ms-2 text-bull">
              · {lang === "ar" ? "أفضل نتيجة" : "Best"} {best.score}/{best.total}
            </span>
          )}
        </p>
      </div>
      <button onClick={onStart} className="btn-primary shrink-0">
        {lang === "ar" ? "ابدأ الاختبار" : "Start quiz"}
      </button>
    </div>
  );
}

function QuizRunner({ quiz, onClose }: { quiz: QuizMeta; onClose: () => void }) {
  const { tx, lang } = useI18n();
  const { recordQuiz } = useProgress();
  const [answered, setAnswered] = useState<Record<number, boolean>>({});
  const [recorded, setRecorded] = useState(false);

  const count = Object.keys(answered).length;
  const score = Object.values(answered).filter(Boolean).length;
  const finished = count === quiz.questions.length;
  const pct = Math.round((score / quiz.questions.length) * 100);

  // نسجّل النتيجة مرّة واحدة عند اكتمال الاختبار (في أثر جانبي لا أثناء الرسم).
  useEffect(() => {
    if (finished && !recorded) {
      recordQuiz({ quizId: quiz.id, score, total: quiz.questions.length });
      setRecorded(true);
    }
  }, [finished, recorded, score, quiz.id, quiz.questions.length, recordQuiz]);

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="font-display text-lg font-bold">{tx(quiz.title)}</h3>
        <button onClick={onClose} className="btn-ghost text-xs">
          <Icon.Close width={14} /> {lang === "ar" ? "إغلاق" : "Close"}
        </button>
      </div>

      {/* شريط التقدّم داخل الاختبار */}
      <div className="mb-5 h-2 overflow-hidden rounded-full bg-[rgb(var(--border))]">
        <div
          className="h-full rounded-full bg-gold-400 transition-all"
          style={{ width: `${(count / quiz.questions.length) * 100}%` }}
        />
      </div>

      <div className="grid gap-4">
        {quiz.questions.map((item, i) => (
          <QuizQuestion
            key={i}
            index={i + 1}
            question={item.q}
            options={item.options}
            correct={item.correct}
            explain={item.explain}
            onAnswered={(ok) => setAnswered((p) => ({ ...p, [i]: ok }))}
          />
        ))}
      </div>

      {finished && (
        <div className="mt-6 rounded-2xl border border-gold-400/40 bg-gold-400/5 p-6 text-center">
          <p className="text-sm text-muted">{lang === "ar" ? "نتيجتك" : "Your score"}</p>
          <p className="num my-1 text-4xl font-extrabold text-gold-500">
            {score}/{quiz.questions.length}
          </p>
          <p className="font-semibold">
            {pct >= 80
              ? lang === "ar" ? "ممتاز! فهمك قوي." : "Excellent! Strong understanding."
              : pct >= 50
              ? lang === "ar" ? "جيد، راجع ما أخطأت فيه." : "Good — review what you missed."
              : lang === "ar" ? "لا بأس، أعد الدروس ثم جرّب ثانية." : "That's okay — revisit the lessons and retry."}
          </p>
          <button
            onClick={() => {
              setAnswered({});
              setRecorded(false);
            }}
            className="btn-ghost mt-4"
          >
            {lang === "ar" ? "أعد المحاولة" : "Try again"}
          </button>
        </div>
      )}
    </div>
  );
}
