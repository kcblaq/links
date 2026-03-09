"use client";

import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import type { Transaction } from "@/types/finance";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface IncomeExpenseRingProps {
  transactions: Transaction[];
  selectedMonth: Date;
}

export function IncomeExpenseRing({ transactions, selectedMonth }: IncomeExpenseRingProps) {
  const { income, expenses } = useMemo(() => {
    const start = startOfMonth(selectedMonth);
    const end = endOfMonth(selectedMonth);
    let income = 0;
    let expenses = 0;
    transactions
      .filter((t) => isWithinInterval(new Date(t.date), { start, end }))
      .forEach((t) => {
        if (t.type === "income") income += t.amount;
        else expenses += t.amount;
      });
    return { income, expenses };
  }, [transactions, selectedMonth]);

  const total = income + expenses;
  const incomePct = total > 0 ? (income / total) * 100 : 50;
  const expensePct = total > 0 ? (expenses / total) * 100 : 50;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Income vs expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div
            className="relative h-20 w-20 shrink-0 rounded-full"
            style={{
              background:
                total > 0
                  ? `conic-gradient(
                hsl(142, 71%, 45%) 0% ${incomePct}%,
                hsl(0, 72%, 51%) ${incomePct}% 100%
              )`
                  : "var(--muted)",
            }}
          >
            <div className="absolute inset-1.5 flex rounded-full bg-[var(--card)] items-center justify-center">
              <span className="text-xs font-medium text-[var(--muted-foreground)]">
                {total > 0 ? `${incomePct.toFixed(0)}%` : "—"}
              </span>
            </div>
          </div>
          <div className="min-w-0 flex-1 space-y-1 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-[var(--muted-foreground)]">Income</span>
              <span className="font-medium text-[var(--success)]">
                ₦{income.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--muted-foreground)]">Expenses</span>
              <span className="font-medium text-[var(--destructive)]">
                ₦{expenses.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
