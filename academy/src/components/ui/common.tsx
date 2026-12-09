import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icons";

/** رأس صفحة موحّد: شارة + عنوان + وصف. */
export function PageHeader({
  badge,
  title,
  subtitle,
  icon,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  icon?: IconName;
}) {
  const I = icon ? Icon[icon] : null;
  return (
    <div className="shell py-10 md:py-14">
      {badge && (
        <span className="chip border-gold-300/40 text-gold-600 dark:text-gold-300">
          {I && <I width={14} />}
          {badge}
        </span>
      )}
      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-8 text-muted md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

/** بطاقة إحصاء صغيرة. */
export function StatCard({
  value,
  label,
  icon,
}: {
  value: ReactNode;
  label: string;
  icon?: IconName;
}) {
  const I = icon ? Icon[icon] : null;
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="num text-2xl font-extrabold md:text-3xl">{value}</span>
        {I && (
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold-400/15 text-gold-500">
            <I width={18} />
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

/** وسم "بيانات توضيحية" — نستخدمه في أي مكان فيه أرقام سوق غير حقيقية. */
export function DemoBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 px-2.5 py-1 text-[11px] font-semibold text-gold-600 dark:text-gold-300">
      <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
      {text}
    </span>
  );
}

/** تنبيه ملوّن (معلومة / تحذير / نصيحة). */
export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warn" | "tip";
  title?: string;
  children: ReactNode;
}) {
  const map = {
    info: "border-navy-300/40 bg-navy-500/5 text-navy-700 dark:text-navy-100",
    warn: "border-bear/40 bg-bear/5",
    tip: "border-bull/40 bg-bull/5",
  } as const;
  return (
    <div className={`rounded-xl border-s-4 ${map[tone]} border px-4 py-3`}>
      {title && <p className="mb-1 text-sm font-bold">{title}</p>}
      <div className="text-sm leading-7 text-muted">{children}</div>
    </div>
  );
}

/** عنصر قائمة بعلامة صح ذهبية. */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-500">
        <Icon.Check width={13} />
      </span>
      <span className="text-sm leading-7">{children}</span>
    </li>
  );
}
