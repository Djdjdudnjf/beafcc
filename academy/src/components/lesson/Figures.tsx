import type { FigureKind } from "@/data/curriculum/types";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * رسومات توضيحية مدمجة (SVG). بسيطة ونظيفة وعلى هوية الموقع.
 * تختار النصوص حسب اللغة الحالية.
 */
const T = (ar: string, en: string, lang: string) => (lang === "ar" ? ar : en);

export function Figure({ kind }: { kind: FigureKind }) {
  const { lang } = useI18n();
  const gold = "#d4a53a";
  const bull = "#12a47a";
  const bear = "#e04f5f";
  const txt = "currentColor";
  const faint = "rgba(127,147,189,0.35)";

  const common = {
    width: "100%",
    viewBox: "0 0 420 220",
    role: "img",
    className: "max-w-xl",
  } as const;
  const label = { fontSize: 12, fill: txt, fontFamily: "inherit" } as const;
  const small = { fontSize: 10, fill: txt, opacity: 0.7, fontFamily: "inherit" } as const;

  switch (kind) {
    case "ipo-flow":
      return (
        <svg {...common}>
          {["", "", ""].map((_, i) => {
            const x = 20 + i * 140;
            const texts = [
              T("شركة خاصة", "Private", lang),
              T("تجهيز الاكتتاب", "Prepare IPO", lang),
              T("مدرجة بالبورصة", "Public", lang),
            ];
            return (
              <g key={i}>
                <rect x={x} y={80} width={110} height={56} rx={10} fill="none" stroke={i === 2 ? gold : faint} strokeWidth={i === 2 ? 2 : 1.4} />
                <text x={x + 55} y={112} textAnchor="middle" {...label}>{texts[i]}</text>
                {i < 2 && <path d={`M${x + 112} 108 h24`} stroke={gold} strokeWidth={1.8} markerEnd="url(#ar)" />}
              </g>
            );
          })}
          <defs>
            <marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6 Z" fill={gold} />
            </marker>
          </defs>
          <text x={210} y={40} textAnchor="middle" {...small}>{T("المال يذهب للشركة لتنمو", "Money goes to the company to grow", lang)}</text>
        </svg>
      );

    case "supply-demand":
      return (
        <svg {...common}>
          <line x1="40" y1="180" x2="400" y2="180" stroke={faint} />
          <line x1="40" y1="20" x2="40" y2="180" stroke={faint} />
          <path d="M60 170 L200 110 L360 40" fill="none" stroke={bull} strokeWidth={2.4} markerEnd="url(#ar2)" />
          <defs>
            <marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6 Z" fill={bull} />
            </marker>
          </defs>
          <text x={370} y={34} textAnchor="end" {...small}>{T("طلب أعلى", "More demand", lang)}</text>
          <text x={210} y={205} textAnchor="middle" {...label}>{T("يرتفع السعر", "Price rises", lang)}</text>
          <text x={16} y={100} {...small} transform="rotate(-90 16 100)">{T("السعر", "Price", lang)}</text>
        </svg>
      );

    case "market-cap":
      return (
        <svg {...common}>
          <rect x="30" y="60" width="70" height="100" rx="8" fill={gold} opacity="0.25" stroke={gold} />
          <text x="65" y="115" textAnchor="middle" {...label}>{T("السعر", "Price", lang)}</text>
          <text x="118" y="115" textAnchor="middle" fontSize="20" fill={txt}>×</text>
          <rect x="140" y="40" width="120" height="140" rx="8" fill={faint} opacity="0.3" stroke={faint} />
          <text x="200" y="115" textAnchor="middle" {...label}>{T("عدد الأسهم", "Shares", lang)}</text>
          <text x="282" y="115" textAnchor="middle" fontSize="20" fill={txt}>=</text>
          <rect x="300" y="30" width="100" height="160" rx="8" fill="none" stroke={gold} strokeWidth="2" />
          <text x="350" y="108" textAnchor="middle" {...label}>{T("القيمة", "Market", lang)}</text>
          <text x="350" y="126" textAnchor="middle" {...label}>{T("السوقية", "Cap", lang)}</text>
        </svg>
      );

    case "candle-anatomy":
      return (
        <svg {...common}>
          {/* شمعة صاعدة */}
          <line x1="130" y1="30" x2="130" y2="190" stroke={bull} strokeWidth="1.5" />
          <rect x="112" y="80" width="36" height="70" rx="3" fill={bull} />
          <text x="130" y="210" textAnchor="middle" {...small}>{T("صاعدة", "Up", lang)}</text>
          {/* شمعة هابطة */}
          <line x1="290" y1="40" x2="290" y2="200" stroke={bear} strokeWidth="1.5" />
          <rect x="272" y="70" width="36" height="70" rx="3" fill={bear} />
          <text x="290" y="215" textAnchor="middle" {...small}>{T("هابطة", "Down", lang)}</text>
          {/* تسميات */}
          <text x="200" y="60" textAnchor="middle" {...small}>{T("الخيط = أعلى/أدنى", "Wick = high/low", lang)}</text>
          <text x="200" y="120" textAnchor="middle" {...small}>{T("الجسم = افتتاح/إغلاق", "Body = open/close", lang)}</text>
        </svg>
      );

    case "income-statement": {
      const rows = [
        { w: 360, c: faint, ar: "الإيراد", en: "Revenue" },
        { w: 280, c: faint, ar: "الربح الإجمالي", en: "Gross profit" },
        { w: 200, c: gold, ar: "الربح التشغيلي", en: "Operating profit" },
        { w: 130, c: bull, ar: "صافي الربح", en: "Net profit" },
      ];
      return (
        <svg {...common} viewBox="0 0 420 220">
          {rows.map((r, i) => (
            <g key={i}>
              <rect x={30} y={20 + i * 48} width={r.w} height={34} rx={6} fill={r.c} opacity={0.28} stroke={r.c} />
              <text x={38} y={41 + i * 48} {...label}>{T(r.ar, r.en, lang)}</text>
            </g>
          ))}
        </svg>
      );
    }

    case "balance-sheet":
      return (
        <svg {...common}>
          <rect x="30" y="30" width="160" height="160" rx="10" fill={gold} opacity="0.18" stroke={gold} />
          <text x="110" y="55" textAnchor="middle" {...label}>{T("الأصول", "Assets", lang)}</text>
          <text x="110" y="120" textAnchor="middle" {...small}>{T("ما تملكه", "What you own", lang)}</text>
          <text x="210" y="115" textAnchor="middle" fontSize="20" fill={txt}>=</text>
          <rect x="235" y="30" width="155" height="90" rx="10" fill={bear} opacity="0.16" stroke={bear} />
          <text x="312" y="55" textAnchor="middle" {...label}>{T("الخصوم", "Liabilities", lang)}</text>
          <text x="312" y="100" textAnchor="middle" {...small}>{T("ما عليك", "What you owe", lang)}</text>
          <rect x="235" y="130" width="155" height="60" rx="10" fill={bull} opacity="0.16" stroke={bull} />
          <text x="312" y="155" textAnchor="middle" {...label}>{T("حقوق الملكية", "Equity", lang)}</text>
        </svg>
      );

    case "diversification":
      return (
        <svg {...common}>
          {[
            { c: gold, ar: "تقنية", en: "Tech" },
            { c: bull, ar: "بنوك", en: "Banks" },
            { c: "#4f6aa0", ar: "طاقة", en: "Energy" },
            { c: bear, ar: "صحّة", en: "Health" },
            { c: "#7f93bd", ar: "تجزئة", en: "Retail" },
          ].map((s, i) => {
            const x = 30 + i * 78;
            return (
              <g key={i}>
                <circle cx={x + 30} cy={90} r={26} fill={s.c} opacity="0.3" stroke={s.c} />
                <text x={x + 30} y={94} textAnchor="middle" {...small}>{T(s.ar, s.en, lang)}</text>
              </g>
            );
          })}
          <text x="210" y="170" textAnchor="middle" {...label}>{T("لا تضع كل مالك في قطاع واحد", "Don't put all money in one sector", lang)}</text>
        </svg>
      );

    case "compounding":
      return (
        <svg {...common}>
          <line x1="40" y1="180" x2="400" y2="180" stroke={faint} />
          <path d="M40 178 C 150 175, 250 150, 400 30" fill="none" stroke={gold} strokeWidth="2.6" />
          <text x="360" y="24" textAnchor="end" {...small}>{T("نمو متسارع", "Accelerating growth", lang)}</text>
          <text x="210" y="205" textAnchor="middle" {...label}>{T("الوقت", "Time", lang)}</text>
        </svg>
      );
  }
}
