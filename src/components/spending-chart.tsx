"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { EXPENSE_CATEGORIES } from "@/lib/constants";
import type { Transaction } from "@/types/finance";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

const CHART_COLORS = [
  "hsl(217, 91%, 60%)",
  "hsl(142, 71%, 45%)",
  "hsl(38, 92%, 50%)",
  "hsl(280, 67%, 58%)",
  "hsl(0, 72%, 51%)",
];

interface SpendingChartProps {
  transactions: Transaction[];
  selectedMonth: Date;
}

export function SpendingChart({ transactions, selectedMonth }: SpendingChartProps) {
  const data = useMemo(() => {
    const start = startOfMonth(selectedMonth);
    const end = endOfMonth(selectedMonth);
    const expenseByCategory = EXPENSE_CATEGORIES.map((cat) => ({
      name: cat.label,
      icon: cat.icon,
      total: 0,
      categoryId: cat.id,
    }));

    transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          isWithinInterval(new Date(t.date), { start, end })
      )
      .forEach((t) => {
        const row = expenseByCategory.find((r) => r.categoryId === t.category);
        if (row) row.total += t.amount;
      });

    return expenseByCategory
      .filter((r) => r.total > 0)
      .map((r, i) => ({
        ...r,
        fill: CHART_COLORS[i % CHART_COLORS.length],
      }));
  }, [transactions, selectedMonth]);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Spending by category</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--muted-foreground)]">
            No expenses this month. Add transactions to see the chart.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by category</CardTitle>
        <p className="text-sm text-[var(--muted-foreground)]">
          {format(selectedMonth, "MMMM yyyy")}
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₦${v}`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border)",
                }}
                formatter={(value: number) => [`₦${value.toFixed(2)}`, "Spent"]}
                labelFormatter={(_, payload) =>
                  payload[0] ? `${(payload[0].payload as { icon: string }).icon} ${(payload[0].payload as { name: string }).name}` : ""
                }
              />
              <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
