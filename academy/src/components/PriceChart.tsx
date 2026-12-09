import { useEffect, useRef } from "react";
import { createChart, ColorType, type IChartApi } from "lightweight-charts";
import { useTheme } from "@/hooks/useTheme";
import type { Candle } from "@/lib/priceSeries";

/**
 * رسم أسعار احترافي باستخدام مكتبة lightweight-charts (من صنّاع TradingView).
 * يدعم نوعين: شموع (candles) ومساحة (area)، ويتبدّل مع الوضع الداكن/الفاتح.
 */
export function PriceChart({
  candles,
  type = "candles",
  height = 360,
}: {
  candles: Candle[];
  type?: "candles" | "area";
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!ref.current) return;
    const dark = theme === "dark";
    const textColor = dark ? "#aeb6c4" : "#616d84";
    const gridColor = dark ? "rgba(24,42,79,0.6)" : "rgba(212,216,224,0.6)";

    const chart = createChart(ref.current, {
      height,
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor,
        fontFamily: "inherit",
      },
      grid: {
        vertLines: { color: gridColor },
        horzLines: { color: gridColor },
      },
      rightPriceScale: { borderColor: gridColor },
      timeScale: { borderColor: gridColor, timeVisible: false },
      crosshair: { mode: 0 },
      handleScroll: true,
      handleScale: true,
    });
    chartRef.current = chart;

    if (type === "candles") {
      const s = chart.addCandlestickSeries({
        upColor: "#12a47a",
        downColor: "#e04f5f",
        wickUpColor: "#12a47a",
        wickDownColor: "#e04f5f",
        borderVisible: false,
      });
      s.setData(candles);
    } else {
      const s = chart.addAreaSeries({
        lineColor: "#d4a53a",
        topColor: "rgba(212,165,58,0.35)",
        bottomColor: "rgba(212,165,58,0.02)",
        lineWidth: 2,
      });
      s.setData(candles.map((c) => ({ time: c.time, value: c.close })));
    }

    chart.timeScale().fitContent();

    const ro = new ResizeObserver(() => {
      if (ref.current) chart.applyOptions({ width: ref.current.clientWidth });
    });
    ro.observe(ref.current);
    chart.applyOptions({ width: ref.current.clientWidth });

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [candles, type, height, theme]);

  return <div ref={ref} className="w-full" style={{ height }} />;
}
