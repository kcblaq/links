"use client";

import { useState } from "react";
import { FinanceProvider, useFinance } from "@/context/finance-context";
import { AddTransactionForm } from "@/components/add-transaction-form";
import { BudgetCards } from "@/components/budget-cards";
import { BudgetLimits } from "@/components/budget-limits";
import { IncomeExpenseRing } from "@/components/income-expense-ring";
import { MonthPicker } from "@/components/month-picker";
import { SpendingChart } from "@/components/spending-chart";
import { TransactionList } from "@/components/transaction-list";

function FinanceDashboard() {
  const [selectedMonth, setSelectedMonth] = useState(() => new Date());
  const { transactions, budgetLimits, setBudgetLimit } = useFinance();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="border-b border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Finance Tracker</h1>
            <p className="text-sm text-[var(--muted-foreground)]">
              Track income, expenses, and budgets in one place
            </p>
          </div>
          <MonthPicker value={selectedMonth} onChange={setSelectedMonth} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <BudgetCards
          transactions={transactions}
          selectedMonth={selectedMonth}
        />

        <section className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <AddTransactionForm />
            <IncomeExpenseRing
              transactions={transactions}
              selectedMonth={selectedMonth}
            />
          </div>
          <div className="lg:col-span-3">
            <SpendingChart
              transactions={transactions}
              selectedMonth={selectedMonth}
            />
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              selectedMonth={selectedMonth}
            />
          </div>
          <div>
            <BudgetLimits
              transactions={transactions}
              budgetLimits={budgetLimits}
              selectedMonth={selectedMonth}
              setBudgetLimit={setBudgetLimit}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <FinanceProvider>
      <FinanceDashboard />
    </FinanceProvider>
  );
}
