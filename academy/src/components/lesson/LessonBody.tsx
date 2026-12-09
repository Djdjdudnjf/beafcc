import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { Callout } from "@/components/ui/common";
import { Icon } from "@/components/ui/Icons";
import { Figure } from "./Figures";
import { QuizQuestion } from "./QuizQuestion";
import type { Block } from "@/data/curriculum/types";

/** يرسم كتل الدرس واحدةً تلو الأخرى حسب نوعها. */
export function LessonBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid gap-6">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  const { tx, lang } = useI18n();

  switch (block.type) {
    case "h":
      return <h3 className="mt-2 font-display text-xl font-bold">{tx(block.text)}</h3>;

    case "p":
      return <p className="text-[15px] leading-8 text-[rgb(var(--text))]">{tx(block.text)}</p>;

    case "list":
      return block.ordered ? (
        <ol className="grid list-inside list-decimal gap-2 text-[15px] leading-8 marker:text-gold-500 marker:font-bold">
          {block.items[lang].map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      ) : (
        <ul className="grid gap-2.5">
          {block.items[lang].map((it, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[15px] leading-8">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
              {it}
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <Callout tone={block.tone} title={block.title ? tx(block.title) : undefined}>
          {tx(block.text)}
        </Callout>
      );

    case "example":
      return (
        <div className="rounded-xl border bg-[rgb(var(--surface))] p-5">
          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gold-500">
            <Icon.Spark width={14} /> {block.title ? tx(block.title) : lang === "ar" ? "مثال" : "Example"}
          </p>
          <p className="text-[15px] leading-8">{tx(block.text)}</p>
        </div>
      );

    case "stat":
      return (
        <div className="card flex flex-wrap items-center gap-4 p-5">
          <span className="num text-4xl font-extrabold text-gold-500">{block.value}</span>
          <div>
            <p className="font-semibold">{tx(block.label)}</p>
            {block.note && <p className="text-sm text-muted">{tx(block.note)}</p>}
          </div>
        </div>
      );

    case "formula":
      return (
        <div className="card overflow-hidden">
          <div className="border-b bg-[rgb(var(--surface))] px-5 py-3">
            <p className="text-sm font-bold">{tx(block.name)}</p>
          </div>
          <div className="px-5 py-4">
            <code className="num block rounded-lg bg-navy-950 px-4 py-3 text-sm text-gold-200">
              {block.formula}
            </code>
            <p className="mt-3 text-sm leading-7 text-muted">{tx(block.explain)}</p>
          </div>
        </div>
      );

    case "compare":
      return (
        <div className="card overflow-hidden">
          {block.title && (
            <div className="border-b bg-[rgb(var(--surface))] px-5 py-3 text-sm font-bold">
              {tx(block.title)}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-start">
                  <th className="px-4 py-3" />
                  <th className="px-4 py-3 text-start font-bold text-gold-600 dark:text-gold-300">{tx(block.a)}</th>
                  <th className="px-4 py-3 text-start font-bold">{tx(block.b)}</th>
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="px-4 py-3 font-semibold text-muted">{tx(r.label)}</td>
                    <td className="px-4 py-3 leading-7">{tx(r.a)}</td>
                    <td className="px-4 py-3 leading-7">{tx(r.b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "figure":
      return (
        <figure className="card grid place-items-center gap-3 p-6 text-[rgb(var(--text))]">
          <Figure kind={block.kind} />
          {block.caption && (
            <figcaption className="text-center text-xs text-muted">{tx(block.caption)}</figcaption>
          )}
        </figure>
      );

    case "exercise":
      return <ExerciseBlock block={block} />;

    case "quiz":
      return (
        <QuizQuestion
          question={block.question}
          options={block.options}
          correct={block.correct}
          explain={block.explain}
        />
      );
  }
}

function ExerciseBlock({ block }: { block: Extract<Block, { type: "exercise" }> }) {
  const { tx, lang } = useI18n();
  const [show, setShow] = useState(false);
  return (
    <div className="rounded-xl border border-dashed border-gold-400/50 bg-gold-400/5 p-5">
      <p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gold-500">
        <Icon.Flask width={14} /> {lang === "ar" ? "تمرين" : "Exercise"}
      </p>
      <p className="text-[15px] leading-8">{tx(block.prompt)}</p>
      {block.hint && <p className="mt-2 text-sm text-muted">💡 {tx(block.hint)}</p>}
      <button onClick={() => setShow((s) => !s)} className="btn-ghost mt-4 text-xs">
        {show ? (lang === "ar" ? "إخفاء الإجابة" : "Hide answer") : lang === "ar" ? "اكشف الإجابة النموذجية" : "Reveal model answer"}
      </button>
      {show && (
        <div className="mt-3 rounded-lg border bg-[rgb(var(--surface-raised))] p-4 text-sm leading-7">
          {tx(block.answer)}
        </div>
      )}
    </div>
  );
}
