import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { storage } from "./storage";
import { getCompany } from "@/data/companies";

/**
 * محرّك المحاكي الافتراضي.
 * ⚠️ كل الصفقات وهمية تماماً بأموال افتراضية — لا تداول حقيقي ولا ربط بأي وسيط.
 */
export const START_BALANCE = 100000; // رصيد البداية الافتراضي (ريال)

export type Holding = { shares: number; avgCost: number };
export type Txn = {
  id: string;
  companyId: string;
  type: "buy" | "sell";
  shares: number;
  price: number;
  at: number;
};

type SimState = {
  cash: number;
  holdings: Record<string, Holding>;
  txns: Txn[];
  watchlist: string[];
};

const DEFAULT: SimState = { cash: START_BALANCE, holdings: {}, txns: [], watchlist: [] };
const KEY = "sim";

type SimApi = SimState & {
  buy: (companyId: string, shares: number) => { ok: boolean; msg?: string };
  sell: (companyId: string, shares: number) => { ok: boolean; msg?: string };
  toggleWatch: (companyId: string) => void;
  isWatched: (companyId: string) => boolean;
  reset: () => void;
  holdingsValue: number;
  totalValue: number;
  totalPnL: number;
};

const Ctx = createContext<SimApi | null>(null);

export function SimulatorProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<SimState>(() => storage.get<SimState>(KEY, DEFAULT));

  useEffect(() => {
    storage.set(KEY, s);
  }, [s]);

  const buy = useCallback((companyId: string, shares: number) => {
    const c = getCompany(companyId);
    if (!c || shares <= 0) return { ok: false, msg: "invalid" };
    const cost = c.price * shares;
    let result: { ok: boolean; msg?: string } = { ok: true };
    setS((p) => {
      if (cost > p.cash) {
        result = { ok: false, msg: "insufficient" };
        return p;
      }
      const prev = p.holdings[companyId] ?? { shares: 0, avgCost: 0 };
      const newShares = prev.shares + shares;
      // متوسّط التكلفة المرجّح
      const newAvg = (prev.avgCost * prev.shares + cost) / newShares;
      return {
        ...p,
        cash: p.cash - cost,
        holdings: { ...p.holdings, [companyId]: { shares: newShares, avgCost: newAvg } },
        txns: [
          { id: crypto.randomUUID(), companyId, type: "buy", shares, price: c.price, at: Date.now() },
          ...p.txns,
        ],
      };
    });
    return result;
  }, []);

  const sell = useCallback((companyId: string, shares: number) => {
    const c = getCompany(companyId);
    if (!c || shares <= 0) return { ok: false, msg: "invalid" };
    let result: { ok: boolean; msg?: string } = { ok: true };
    setS((p) => {
      const prev = p.holdings[companyId];
      if (!prev || shares > prev.shares) {
        result = { ok: false, msg: "notenough" };
        return p;
      }
      const remaining = prev.shares - shares;
      const holdings = { ...p.holdings };
      if (remaining === 0) delete holdings[companyId];
      else holdings[companyId] = { shares: remaining, avgCost: prev.avgCost };
      return {
        ...p,
        cash: p.cash + c.price * shares,
        holdings,
        txns: [
          { id: crypto.randomUUID(), companyId, type: "sell", shares, price: c.price, at: Date.now() },
          ...p.txns,
        ],
      };
    });
    return result;
  }, []);

  const toggleWatch = useCallback((companyId: string) => {
    setS((p) => ({
      ...p,
      watchlist: p.watchlist.includes(companyId)
        ? p.watchlist.filter((x) => x !== companyId)
        : [...p.watchlist, companyId],
    }));
  }, []);

  const isWatched = useCallback((companyId: string) => s.watchlist.includes(companyId), [s.watchlist]);
  const reset = useCallback(() => setS(DEFAULT), []);

  const holdingsValue = useMemo(
    () =>
      Object.entries(s.holdings).reduce((sum, [id, h]) => {
        const c = getCompany(id);
        return sum + (c ? c.price * h.shares : 0);
      }, 0),
    [s.holdings],
  );

  const totalValue = s.cash + holdingsValue;
  const totalPnL = totalValue - START_BALANCE;

  const value = useMemo<SimApi>(
    () => ({ ...s, buy, sell, toggleWatch, isWatched, reset, holdingsValue, totalValue, totalPnL }),
    [s, buy, sell, toggleWatch, isWatched, reset, holdingsValue, totalValue, totalPnL],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSimulator() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSimulator must be used within SimulatorProvider");
  return ctx;
}
