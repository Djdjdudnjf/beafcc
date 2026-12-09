import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { Icon } from "@/components/ui/Icons";
import type { Bi, BiList } from "@/data/curriculum/types";

/**
 * سؤال اختيار من متعدّد.
 * يُظهر للمستخدم إن كان جوابه صحيحاً، ثم يشرح السبب — تعليم لا مجرّد تصحيح.
 * onAnswered يُستدعى مرّة واحدة عند أول إجابة (يفيد صفحة الاختبارات في العدّ).
 */
export function QuizQuestion({
  question,
  options,
  correct,
  explain,
  index,
  onAnswered,
}: {
  question: Bi;
  options: BiList;
  correct: number;
  explain: Bi;
  index?: number;
  onAnswered?: (isCorrect: boolean) => void;
}) {
  const { tx, lang } = useI18n();
  const [picked, setPicked] = useState<number | null>(null);
  const opts = options[lang];

  function choose(i: number) {
    if (picked !== null) return; // لا نسمح بالتغيير بعد الإجابة
    setPicked(i);
    onAnswered?.(i === correct);
  }

  return (
    <div className="card p-5">
      <p className="flex gap-2 font-semibold">
        {index != null && <span className="num text-gold-500">{index}.</span>}
        <span>{tx(question)}</span>
      </p>
      <div className="mt-4 grid gap-2">
        {opts.map((opt, i) => {
          const isCorrect = i === correct;
          const isPicked = picked === i;
          let cls = "border text-start";
          if (picked !== null) {
            if (isCorrect) cls = "border-bull bg-bull/10";
            else if (isPicked) cls = "border-bear bg-bear/10";
            else cls = "border opacity-60";
          }
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={picked !== null}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${cls} ${
                picked === null ? "hover:border-gold-400/60 hover:bg-gold-400/5" : ""
              }`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs ${
                  picked !== null && isCorrect
                    ? "border-bull bg-bull text-white"
                    : picked !== null && isPicked
                    ? "border-bear bg-bear text-white"
                    : ""
                }`}
              >
                {picked !== null && isCorrect ? (
                  <Icon.Check width={13} />
                ) : picked !== null && isPicked ? (
                  <Icon.Close width={13} />
                ) : (
                  String.fromCharCode(65 + i)
                )}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div
          className={`mt-4 rounded-xl border-s-4 px-4 py-3 text-sm leading-7 ${
            picked === correct ? "border-bull bg-bull/5" : "border-bear bg-bear/5"
          }`}
        >
          <p className="mb-1 font-bold">
            {picked === correct
              ? lang === "ar"
                ? "إجابة صحيحة"
                : "Correct"
              : lang === "ar"
              ? "ليست صحيحة"
              : "Not quite"}
          </p>
          <p className="text-muted">{tx(explain)}</p>
        </div>
      )}
    </div>
  );
}
