"use client";

import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import type { Transaction } from "@/types/finance";
import type { BudgetLimit } from "@/types/finance";
import { EXPENSE_CATEGORIES } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface BudgetLimitsProps {
  transactions: Transaction[];
  budgetLimits: BudgetLimit[];
  selectedMonth: Date;
  setBudgetLimit: (category: BudgetLimit["category"], limit: number) => void;
}

export function BudgetLimits({
  transactions,
  budgetLimits,
  selectedMonth,
  setBudgetLimit,
}: BudgetLimitsProps) {
  const spentByCategory = useMemo(() => {
    const start = startOfMonth(selectedMonth);
    const end = endOfMonth(selectedMonth);
    const map: Record<string, number> = {};
    EXPENSE_CATEGORIES.forEach((c) => (map[c.id] = 0));
    transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          isWithinInterval(new Date(t.date), { start, end })
      )
      .forEach((t) => (map[t.category] = (map[t.category] ?? 0) + t.amount));
    return map;
  }, [transactions, selectedMonth]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget limits</CardTitle>
        <p className="text-sm text-[var(--muted-foreground)]">
          Set monthly limits. We&apos;ll show when you&apos;re over.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {EXPENSE_CATEGORIES.map((cat) => {
          const limit = budgetLimits.find((b) => b.category === cat.id)?.limit ?? 0;
          const spent = spentByCategory[cat.id] ?? 0;
          const over = limit > 0 && spent > limit;
          const pct = limit > 0 ? Math.min(100, (spent / limit) * 100) : 0;

          return (
            <div key={cat.id} className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">
                  {cat.icon} {cat.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--muted-foreground)]">
                    ₦{spent.toFixed(0)} / ₦{limit > 0 ? limit.toFixed(0) : "—"}
                  </span>
                  <Input
                    type="number"
                    min="0"
                    step="10"
                    placeholder="Limit"
                    className="h-8 w-20 text-right text-sm"
                    value={limit > 0 ? limit : ""}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setBudgetLimit(cat.id, Number.isNaN(v) ? 0 : v);
                    }}
                  />
                </div>
              </div>
              {limit > 0 && (
                <Progress
                  value={pct}
                  className={cn("h-2", over && "[&>div]:bg-[var(--destructive)]")}
                />
              )}
              {over && (
                <p className="text-xs text-[var(--destructive)]">
                  Over budget by ₦{(spent - limit).toFixed(2)}
                </p>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
