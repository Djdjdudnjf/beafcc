import type { Config } from "tailwindcss";

/**
 * نظام التصميم: لوحة ألوان مؤسسية فاخرة.
 * navy = الكحلي العميق (الخلفيات الداكنة)
 * ink  = الفحمي (النصوص والأسطح)
 * gold = الذهبي (لمسات بسيطة فقط)
 * كل القيم معرّفة مرة واحدة هنا لتبقى ثابتة في كل الموقع.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f9",
          100: "#d6deee",
          200: "#aebcd8",
          300: "#7f93bd",
          400: "#4f6aa0",
          500: "#2f4a82",
          600: "#213765",
          700: "#182a4f",
          800: "#101d39",
          900: "#0b1220",
          950: "#070b15",
        },
        ink: {
          50: "#f6f7f9",
          100: "#eceef2",
          200: "#d4d8e0",
          300: "#aeb6c4",
          400: "#818ca1",
          500: "#616d84",
          600: "#4d566b",
          700: "#404757",
          800: "#373d49",
          900: "#22262f",
        },
        gold: {
          50: "#fbf7ec",
          100: "#f4e9c9",
          200: "#e9d08f",
          300: "#dfba5d",
          400: "#d4a53a",
          500: "#c08d28",
          600: "#a06f20",
          700: "#7f531f",
          800: "#6a4420",
          900: "#5a391f",
        },
        bull: "#12a47a",
        bear: "#e04f5f",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', '"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(7,11,21,0.04), 0 8px 24px -12px rgba(7,11,21,0.18)",
        "card-dark": "0 1px 2px rgba(0,0,0,0.3), 0 16px 40px -20px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(212,165,58,0.25), 0 8px 30px -8px rgba(212,165,58,0.25)",
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
      maxWidth: {
        content: "76rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
