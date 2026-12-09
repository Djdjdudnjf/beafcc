import type { SVGProps } from "react";

/**
 * أيقونات SVG مرسومة يدوياً (بدون مكتبة خارجية حتى يبقى الموقع خفيفاً).
 * كلها ترث لون النص الحالي عبر stroke="currentColor".
 */
type P = SVGProps<SVGSVGElement>;
const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Icon = {
  Home: (p: P) => (
    <svg {...base} {...p}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </svg>
  ),
  Book: (p: P) => (
    <svg {...base} {...p}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" />
    </svg>
  ),
  Chart: (p: P) => (
    <svg {...base} {...p}>
      <path d="M4 4v16h16" />
      <path d="M7 15l3-4 3 3 4-6" />
    </svg>
  ),
  Candles: (p: P) => (
    <svg {...base} {...p}>
      <path d="M7 4v4m0 8v4M7 8h0a0 0 0 0 1 0 0" />
      <rect x="5.5" y="8" width="3" height="8" rx="0.6" />
      <path d="M16 6v3m0 7v2" />
      <rect x="14.5" y="9" width="3" height="7" rx="0.6" />
    </svg>
  ),
  Flag: (p: P) => (
    <svg {...base} {...p}>
      <path d="M5 21V4" />
      <path d="M5 4h11l-2 3 2 3H5" />
    </svg>
  ),
  Globe: (p: P) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  ),
  Search: (p: P) => (
    <svg {...base} {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  ),
  Wallet: (p: P) => (
    <svg {...base} {...p}>
      <path d="M3 7a2 2 0 0 1 2-2h12v4" />
      <path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-1z" />
      <circle cx="16.5" cy="13.5" r="1.2" />
    </svg>
  ),
  Flask: (p: P) => (
    <svg {...base} {...p}>
      <path d="M9 3h6M10 3v6l-5 8.5A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-3.5L14 9V3" />
      <path d="M7.5 15h9" />
    </svg>
  ),
  Dict: (p: P) => (
    <svg {...base} {...p}>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  ),
  Trophy: (p: P) => (
    <svg {...base} {...p}>
      <path d="M7 4h10v4a5 5 0 0 1-10 0z" />
      <path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3M10 14h4M9 20h6M12 14v6" />
    </svg>
  ),
  Quiz: (p: P) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 4 2c0 1.5-2 1.8-2 3" />
      <path d="M12 16.5h.01" />
    </svg>
  ),
  Sun: (p: P) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
    </svg>
  ),
  Moon: (p: P) => (
    <svg {...base} {...p}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5z" />
    </svg>
  ),
  Check: (p: P) => (
    <svg {...base} {...p}>
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  ),
  ArrowRight: (p: P) => (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  ArrowLeft: (p: P) => (
    <svg {...base} {...p}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  ),
  Bookmark: (p: P) => (
    <svg {...base} {...p}>
      <path d="M6 4h12v16l-6-4-6 4z" />
    </svg>
  ),
  Flame: (p: P) => (
    <svg {...base} {...p}>
      <path d="M12 3c1 3-1 4-1 6a2 2 0 0 0 4 0c0-1 0-1.5-.5-2.5C17 8 18 11 18 13a6 6 0 1 1-12 0c0-3 3-4 3-7 1 .5 2 2 3-3z" />
    </svg>
  ),
  Spark: (p: P) => (
    <svg {...base} {...p}>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    </svg>
  ),
  Menu: (p: P) => (
    <svg {...base} {...p}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  Close: (p: P) => (
    <svg {...base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  Shield: (p: P) => (
    <svg {...base} {...p}>
      <path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6z" />
      <path d="m9.5 12 1.8 1.8L15 10" />
    </svg>
  ),
  Scale: (p: P) => (
    <svg {...base} {...p}>
      <path d="M12 4v16M6 20h12M4 8h16M8 8l-3 6h6zM16 8l-3 6h6z" />
    </svg>
  ),
};

export type IconName = keyof typeof Icon;
