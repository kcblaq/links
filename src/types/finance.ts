/** Transaction type: income adds to balance, expense subtracts */
export type TransactionType = "income" | "expense";

/** Category IDs for expenses (user-facing labels in constants) */
export type ExpenseCategoryId =
  | "groceries"
  | "transport"
  | "dining"
  | "utilities"
  | "entertainment";

/** Category for income (single category for simplicity) */
export type IncomeCategoryId = "salary" | "freelance" | "other";

export type CategoryId = ExpenseCategoryId | IncomeCategoryId;

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: CategoryId;
  description: string;
  date: string; // ISO date YYYY-MM-DD
  createdAt: string; // ISO datetime
}

export interface BudgetLimit {
  category: ExpenseCategoryId;
  limit: number;
}

export interface FinanceState {
  transactions: Transaction[];
  budgetLimits: BudgetLimit[];
}
