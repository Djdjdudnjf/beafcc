import { useI18n } from "@/i18n/I18nProvider";
import { MarketCenter } from "@/components/MarketCenter";
import { saudiBlocks, saudiSectors } from "@/data/markets";

export default function Saudi() {
  const { lang } = useI18n();
  return (
    <MarketCenter
      badge={lang === "ar" ? "تداول · تاسي · نمو" : "Tadawul · TASI · Nomu"}
      title={lang === "ar" ? "مركز السوق السعودي" : "Saudi Market Center"}
      subtitle={
        lang === "ar"
          ? "كل ما تحتاجه لفهم كيف يعمل سوقنا، من المؤشّرات إلى الإفصاحات وكيفية البحث."
          : "Everything to understand how our market works, from indices to disclosures and how to research."
      }
      icon="Flag"
      blocks={saudiBlocks}
      sectors={saudiSectors}
      indices={[
        { label: "TASI", value: "—", note: lang === "ar" ? "مؤشّر السوق الرئيسية" : "Main Market index" },
        { label: "MT30", value: "—", note: lang === "ar" ? "أكبر ٣٠ شركة" : "Top 30 companies" },
        { label: "Nomu", value: "—", note: lang === "ar" ? "السوق الموازية" : "Parallel market" },
      ]}
    />
  );
}
