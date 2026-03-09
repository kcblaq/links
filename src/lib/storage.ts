import type { FinanceState } from "@/types/finance";
import { STORAGE_KEY } from "./constants";

export function loadFinanceState(): FinanceState {
  if (typeof window === "undefined") {
    return { transactions: [], budgetLimits: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { transactions: [], budgetLimits: [] };
    const parsed = JSON.parse(raw) as FinanceState;
    return {
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
      budgetLimits: Array.isArray(parsed.budgetLimits) ? parsed.budgetLimits : [],
    };
  } catch {
    return { transactions: [], budgetLimits: [] };
  }
}

export function saveFinanceState(state: FinanceState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota / private mode errors
  }
}
