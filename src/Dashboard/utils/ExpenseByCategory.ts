import { normalizeCategoryColor } from '../../component/categories/constants/categoryConstants';
import type { Category } from '../../types/categorytypes';
import type { CategoryExpenseSlice } from '../../types/dashboardtypes';

export const CATEGORY_HEX_COLORS: Record<string, string> = {
  charcoal: '#475569',
  blue: '#3b82f6',
  indigo: '#6366f1',
  purple: '#a855f7',
  rose: '#f43f5e',
  crimson: '#ef4444',
  orange: '#f97316',
  amber: '#f59e0b',
  teal: '#14b8a6',
  green: '#22c55e',
};

export function buildExpenseByCategory(
  categories: Category[]
): CategoryExpenseSlice[] {
  const active = categories.filter((c) => (Number(c.spent) || 0) > 0);
  const totalSpent = active.reduce((sum, c) => sum + (Number(c.spent) || 0), 0);

  return active
    .map((cat) => {
      const value = Number(cat.spent) || 0;
      const colorKey = normalizeCategoryColor(cat.color);
      return {
        id: cat.id,
        name: cat.name,
        value,
        percent: totalSpent > 0 ? Math.round((value / totalSpent) * 100) : 0,
        color: CATEGORY_HEX_COLORS[colorKey] ?? CATEGORY_HEX_COLORS.charcoal,
      };
    })
    .sort((a, b) => b.value - a.value);
}
