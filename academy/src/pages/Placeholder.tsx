import { PageHeader } from "@/components/ui/common";
import { useI18n } from "@/i18n/I18nProvider";

/** صفحة مؤقتة ريثما نبني القسم — ستُستبدل بالمحتوى الحقيقي. */
export default function Placeholder({ title }: { title: string }) {
  const { lang } = useI18n();
  return (
    <>
      <PageHeader
        badge={lang === "ar" ? "قيد الإنشاء" : "Coming up"}
        title={title}
        subtitle={
          lang === "ar"
            ? "هذا القسم يُبنى الآن ضمن مراحل المشروع."
            : "This section is being built as part of the project phases."
        }
        icon="Spark"
      />
    </>
  );
}
