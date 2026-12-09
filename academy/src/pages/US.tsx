import { useI18n } from "@/i18n/I18nProvider";
import { MarketCenter } from "@/components/MarketCenter";
import { usBlocks, usSectors } from "@/data/markets";

export default function US() {
  const { lang } = useI18n();
  return (
    <MarketCenter
      badge={lang === "ar" ? "NYSE · NASDAQ · S&P 500" : "NYSE · NASDAQ · S&P 500"}
      title={lang === "ar" ? "مركز السوق الأمريكي" : "US Market Center"}
      subtitle={
        lang === "ar"
          ? "أكبر سوق في العالم: مؤشّراته، صناديقه، إفصاحاته، وكيف يختلف عن سوقنا."
          : "The world's largest market: its indices, funds, filings, and how it differs from ours."
      }
      icon="Globe"
      blocks={usBlocks}
      sectors={usSectors}
      indices={[
        { label: "S&P 500", value: "—", note: lang === "ar" ? "أكبر ٥٠٠ شركة" : "500 largest firms" },
        { label: "Dow Jones", value: "—", note: lang === "ar" ? "٣٠ شركة عملاقة" : "30 giants" },
        { label: "Nasdaq", value: "—", note: lang === "ar" ? "يغلب عليه التقني" : "Tech-heavy" },
      ]}
    />
  );
}
