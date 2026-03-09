"use client";

import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import type { Transaction } from "@/types/finance";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatFinanceAmount } from "@/lib/format-currency";
import { cn } from "@/lib/utils";

interface BudgetCardsProps {
  transactions: Transaction[];
  selectedMonth: Date;
}

export function BudgetCards({ transactions, selectedMonth }: BudgetCardsProps) {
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

  const balance = income - expenses;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">
            Income
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-[var(--success)]" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold tabular-nums text-[var(--success)]">
            ₦{formatFinanceAmount(income)}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">
            Expenses
          </CardTitle>
          <TrendingDown className="h-4 w-4 text-[var(--destructive)]" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold tabular-nums text-[var(--destructive)]">
            ₦{formatFinanceAmount(expenses)}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">
            Balance
          </CardTitle>
          <Wallet className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <p
            className={cn(
              "text-2xl font-semibold tabular-nums",
              balance >= 0 ? "text-[var(--success)]" : "text-[var(--destructive)]"
            )}
          >
            ₦{formatFinanceAmount(balance)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
