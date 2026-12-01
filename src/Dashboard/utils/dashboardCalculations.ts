import type { Category, TransactionItem } from '../../types/categorytypes';
import type { DashboardTotals, Expense, StateCardItem } from '../../types/dashboardtypes';

export function calculateCategoryDashboardTotals(
  categories: Category[]
): DashboardTotals {
  let totalBudget = 0;
  let totalExpenses = 0;

  for (const cat of categories) {
    totalBudget += Number(cat.budget) || 0;
    totalExpenses += Number(cat.spent) || 0;
  }

  const savings = totalBudget - totalExpenses;
  const toPercent = (val: number) =>
    totalBudget > 0 ? Number(((val / totalBudget) * 100).toFixed(1)) : 0;

  const spentPercent = toPercent(totalExpenses);

  return {
    totalBudget,
    totalExpenses,
    savings,
    budgetChangePercent: 0,
    expensesChangePercent: spentPercent > 0 ? -spentPercent : 0,
    savingsChangePercent: toPercent(savings),
  };
}

export function buildStateCards(totals: DashboardTotals): StateCardItem[] {
  return [
    {
      id: 'budget',
      title: 'Total Budget',
      value: totals.totalBudget,
      subtitle: 'Monthly allocated limit',
    },
    {
      id: 'expenses',
      title: 'Total Expenses',
      value: totals.totalExpenses,
      trend: totals.expensesChangePercent,
      subtitle: 'Spent across all categories',
    },
    {
      id: 'savings',
      title: 'Savings',
      value: totals.savings,
      trend: totals.savingsChangePercent,
      subtitle: 'Remaining available balance',
    },
  ];
}

export function mapTransactionsToExpenses(
  transactions: TransactionItem[],
  categories: Category[]
): Expense[] {
  const categoryNames = new Map(categories.map((c) => [c.id, c.name]));

  return transactions.map((tx) => ({
    id: tx.id,
    title: tx.note,
    category: categoryNames.get(tx.categoryId) || 'Uncategorized',
    amount: Number(tx.amount) || 0,
    date: tx.date,
    method: tx.method,
    notes: tx.notes,
  }));
}

export function exportExpensesToCsv(
  expenses: Expense[],
  filename = 'dashboard-expenses.csv'
): void {
  const safeCell = (val: string | number = '') =>
    `"${String(val).replace(/"/g, '""')}"`;

  const header = 'ID,Title,Category,Amount,Date,Method,Notes';
  const rows = expenses.map((e) =>
    [e.id, e.title, e.category, e.amount.toFixed(2), e.date, e.method, e.notes]
      .map(safeCell)
      .join(',')
  );

  const blob = new Blob([[header, ...rows].join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
