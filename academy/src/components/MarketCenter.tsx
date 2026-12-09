import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/ui/common";
import { LessonBody } from "@/components/lesson/LessonBody";
import { Icon, type IconName } from "@/components/ui/Icons";
import type { Block } from "@/data/curriculum/types";
import type { Sector } from "@/data/markets";

/** صفحة «مركز سوق» مشتركة: السعودي والأمريكي يستعملانها بمحتوى مختلف. */
export function MarketCenter({
  badge,
  title,
  subtitle,
  icon,
  blocks,
  sectors,
  indices,
}: {
  badge: string;
  title: string;
  subtitle: string;
  icon: IconName;
  blocks: Block[];
  sectors: Sector[];
  indices: { label: string; value: string; note: string }[];
}) {
  const { tx, lang } = useI18n();

  return (
    <>
      <PageHeader badge={badge} title={title} subtitle={subtitle} icon={icon} />

      <div className="shell grid gap-10 pb-12 lg:grid-cols-[1fr_300px]">
        {/* العمود الرئيسي */}
        <div className="order-2 lg:order-1">
          <LessonBody blocks={blocks} />

          {/* شبكة القطاعات */}
          <h3 className="mb-4 mt-10 font-display text-xl font-bold">
            {lang === "ar" ? "قطاعات السوق" : "Market sectors"}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {sectors.map((s, i) => (
              <div key={i} className="card p-4">
                <p className="font-semibold">{tx(s.name)}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{tx(s.note)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* الشريط الجانبي: المؤشّرات (بيانات توضيحية) */}
        <aside className="order-1 lg:order-2">
          <div className="sticky top-20 grid gap-4">
            <div className="card p-5">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-sm font-bold">{lang === "ar" ? "المؤشّرات الرئيسية" : "Key indices"}</h4>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 px-2 py-0.5 text-[10px] font-semibold text-gold-600 dark:text-gold-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  {lang === "ar" ? "توضيحي" : "Demo"}
                </span>
              </div>
              <div className="grid gap-3">
                {indices.map((idx, i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="text-sm font-semibold">{idx.label}</p>
                      <p className="text-xs text-muted">{idx.note}</p>
                    </div>
                    <span className="num text-sm font-bold text-muted">{idx.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-muted">
                {lang === "ar"
                  ? "أرقام توضيحية ثابتة للتعليم فقط، وليست أسعاراً لحظية حقيقية."
                  : "Static illustrative numbers for teaching only — not real live prices."}
              </p>
            </div>

            <Link to="/dashboard" className="card flex items-center justify-between p-5 hover:shadow-glow">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <Icon.Candles width={18} className="text-gold-500" />
                {lang === "ar" ? "افتح لوحة السوق" : "Open market dashboard"}
              </span>
              {lang === "ar" ? <Icon.ArrowLeft width={16} /> : <Icon.ArrowRight width={16} />}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
