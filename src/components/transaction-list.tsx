"use client";

import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import { Trash2 } from "lucide-react";
import type { Transaction } from "@/types/finance";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/constants";
import { useFinance } from "@/context/finance-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

function getCategoryLabel(id: string) {
  return ALL_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

function getCategoryIcon(id: string) {
  return ALL_CATEGORIES.find((c) => c.id === id)?.icon ?? "•";
}

interface TransactionListProps {
  transactions: Transaction[];
  selectedMonth: Date;
}

export function TransactionList({ transactions, selectedMonth }: TransactionListProps) {
  const { deleteTransaction } = useFinance();

  const filtered = useMemo(() => {
    const start = startOfMonth(selectedMonth);
    const end = endOfMonth(selectedMonth);
    return transactions
      .filter((t) => isWithinInterval(new Date(t.date), { start, end }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, selectedMonth]);

  if (filtered.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--muted-foreground)]">
            No transactions this month.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent transactions</CardTitle>
        <p className="text-sm text-[var(--muted-foreground)]">
          {format(selectedMonth, "MMMM yyyy")}
        </p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1">
          {filtered.slice(0, 15).map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between gap-2 rounded-md px-2 py-2 transition-colors hover:bg-[var(--muted)]/50"
            >
              <div className="min-w-0 flex-1">
                <span className="font-medium">{getCategoryIcon(t.category)} {getCategoryLabel(t.category)}</span>
                {t.description && (
                  <p className="truncate text-sm text-[var(--muted-foreground)]">
                    {t.description}
                  </p>
                )}
                <p className="text-xs text-[var(--muted-foreground)]">
                  {format(new Date(t.date), "MMM d, yyyy")}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    t.type === "income" ? "text-[var(--success)]" : "text-[var(--destructive)]"
                  )}
                >
                  {t.type === "income" ? "+" : "−"}₦{t.amount.toFixed(2)}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-[var(--muted-foreground)] hover:text-[var(--destructive)]"
                  onClick={() => deleteTransaction(t.id)}
                  aria-label="Delete transaction"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
        {filtered.length > 15 && (
          <p className="mt-2 text-xs text-[var(--muted-foreground)]">
            Showing 15 of {filtered.length} transactions
          </p>
        )}
      </CardContent>
    </Card>
  );
}
