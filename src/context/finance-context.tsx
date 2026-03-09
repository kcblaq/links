"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BudgetLimit, Transaction } from "@/types/finance";
import { loadFinanceState, saveFinanceState } from "@/lib/storage";

interface FinanceContextValue {
  transactions: Transaction[];
  budgetLimits: BudgetLimit[];
  addTransaction: (t: Omit<Transaction, "id" | "createdAt">) => void;
  deleteTransaction: (id: string) => void;
  setBudgetLimit: (category: BudgetLimit["category"], limit: number) => void;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgetLimits, setBudgetLimitsState] = useState<BudgetLimit[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const state = loadFinanceState();
    setTransactions(state.transactions);
    setBudgetLimitsState(state.budgetLimits);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveFinanceState({ transactions, budgetLimits });
  }, [hydrated, transactions, budgetLimits]);

  const addTransaction = useCallback(
    (t: Omit<Transaction, "id" | "createdAt">) => {
      const newTx: Transaction = {
        ...t,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setTransactions((prev) => [newTx, ...prev]);
    },
    []
  );

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }, []);

  const setBudgetLimit = useCallback((category: BudgetLimit["category"], limit: number) => {
    setBudgetLimitsState((prev) => {
      const rest = prev.filter((b) => b.category !== category);
      if (limit <= 0) return rest;
      return [...rest, { category, limit }];
    });
  }, []);

  const value = useMemo<FinanceContextValue>(
    () => ({
      transactions,
      budgetLimits,
      addTransaction,
      deleteTransaction,
      setBudgetLimit,
    }),
    [transactions, budgetLimits, addTransaction, deleteTransaction, setBudgetLimit]
  );

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
}
