import type { ExpenseCategoryId, IncomeCategoryId } from "@/types/finance";

export const EXPENSE_CATEGORIES: { id: ExpenseCategoryId; label: string; icon: string }[] = [
  { id: "groceries", label: "Groceries", icon: "🛒" },
  { id: "transport", label: "Transport", icon: "🚗" },
  { id: "dining", label: "Dining", icon: "🍽️" },
  { id: "utilities", label: "Utilities", icon: "💡" },
  { id: "entertainment", label: "Entertainment", icon: "🎬" },
];

export const INCOME_CATEGORIES: { id: IncomeCategoryId; label: string; icon: string }[] = [
  { id: "salary", label: "Salary", icon: "💼" },
  { id: "freelance", label: "Freelance", icon: "💻" },
  { id: "other", label: "Other", icon: "📥" },
];

export const STORAGE_KEY = "finance-tracker-data";
