# Finance Tracker

A personal finance tracker that helps you visualize monthly income and expenses. Built with Next.js, TypeScript, Tailwind CSS, and shadcn-style components. Data persists in the browser via `localStorage` (no backend required).

---

## Features

- **Monthly overview** — Income, expenses, and balance for the selected month
- **Categories** — 5 expense categories (Groceries, Transport, Dining, Utilities, Entertainment) and 3 income categories (Salary, Freelance, Other)
- **Add transactions** — Amount, category, description, and date with a single form
- **Visualizations** — Bar chart by category, income vs expense ring, budget progress bars
- **Budget limits** — Set monthly limits per category; see when you’re over or under
- **Persistence** — All data stored in `localStorage` and survives page refresh

---

## Tech Stack

| Layer        | Technology                          |
| ------------ | ------------------------------------ |
| Framework    | Next.js 16 (App Router)              |
| Language     | TypeScript                           |
| Styling      | Tailwind CSS v4                      |
| UI           | Custom components (shadcn-style)     |
| Charts       | Recharts                             |
| Dates        | date-fns                             |
| Icons        | Lucide React                         |
| State/Data   | React Context + localStorage         |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or yarn/pnpm)

### Install and run

```bash
# From the project root (links/)
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```
links/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and CSS variables
│   │   ├── layout.tsx       # Root layout and metadata
│   │   └── page.tsx         # Main dashboard (client)
│   ├── components/
│   │   ├── ui/              # Reusable UI primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── progress.tsx
│   │   │   └── select.tsx
│   │   ├── add-transaction-form.tsx
│   │   ├── budget-cards.tsx
│   │   ├── budget-limits.tsx
│   │   ├── income-expense-ring.tsx
│   │   ├── month-picker.tsx
│   │   ├── spending-chart.tsx
│   │   └── transaction-list.tsx
│   ├── context/
│   │   └── finance-context.tsx   # Global state + localStorage sync
│   ├── lib/
│   │   ├── constants.ts         # Category definitions
│   │   ├── storage.ts            # load/save to localStorage
│   │   └── utils.ts             # cn() for classnames
│   └── types/
│       └── finance.ts            # Transaction, BudgetLimit, etc.
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## Data Model

### Transaction

| Field        | Type                | Description                          |
| ------------ | ------------------- | ------------------------------------ |
| `id`         | `string` (UUID)     | Unique ID                            |
| `type`       | `"income" \| "expense"` | Transaction type                 |
| `amount`     | `number`            | Positive amount                      |
| `category`   | `CategoryId`        | Category ID (see below)              |
| `description`| `string`            | Optional note                        |
| `date`       | `string` (YYYY-MM-DD)| Transaction date                     |
| `createdAt`  | `string` (ISO)      | When the record was added            |

### Categories

**Expense:** `groceries` | `transport` | `dining` | `utilities` | `entertainment`  
**Income:** `salary` | `freelance` | `other`

### Budget limit

| Field      | Type     | Description           |
| ---------- | -------- | --------------------- |
| `category` | Expense category ID | Category to limit |
| `limit`    | `number` | Monthly budget in same currency as transactions |

### Storage key

All data is stored under the key `finance-tracker-data` in `localStorage` as a single JSON object:

```ts
{
  transactions: Transaction[],
  budgetLimits: BudgetLimit[]
}
```

---

## UX and Design

- **Month picker** — Switch months with arrows; “This month” jumps back to the current month.
- **Add transaction** — Inline form with type, category, amount, date, and optional description. Submit gives brief “Added ✓” feedback and clears the form.
- **Summary cards** — Income (green), expenses (red), and balance for the selected month.
- **Spending chart** — Bar chart of expenses by category for the selected month.
- **Income vs expense ring** — Conic ring showing income vs expense share for the month.
- **Budget limits** — Per-category limit inputs and progress bars; bars turn red when over budget, with “Over by $X” text.
- **Transaction list** — Recent transactions for the month with delete; truncated to 15 with a count.
- **Theme** — Uses `prefers-color-scheme` for light/dark; CSS variables in `globals.css` control colors.

---

## Customization

- **Categories** — Edit `src/lib/constants.ts` (e.g. `EXPENSE_CATEGORIES`, `INCOME_CATEGORIES`). Ensure `src/types/finance.ts` category types stay in sync.
- **Colors** — Adjust `:root` and `@media (prefers-color-scheme: dark)` in `src/app/globals.css`.
- **Storage key** — Change `STORAGE_KEY` in `src/lib/constants.ts` if you need a separate dataset (e.g. for testing).

---

## Browser Support

- Modern browsers with ES2020+ and `localStorage`
- No backend or cookies required; all data stays on the device

---

## License

MIT (or your chosen license).
