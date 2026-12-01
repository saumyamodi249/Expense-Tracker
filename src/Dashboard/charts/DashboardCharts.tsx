import React, { useMemo } from 'react';
import { useCategoryStore } from '../../component/categories/store(Zustand)/useCategoryStore';
import { calculateCategoryDashboardTotals } from '../utils/BudgetExpensesSaving';
import { buildExpenseByCategory } from '../utils/ExpenseByCategory';
import { buildMonthlyCashFlow } from '../utils/IncomeVSExpense';
import ExpenseByCategoryCard from './ExpenseByCategoryCard';
import IncomeVSExpenseCard from './IncomeVSExpenseCard';

export const DashboardCharts: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);
  const transactions = useCategoryStore((s) => s.transactions);

  const totals = useMemo(
    () => calculateCategoryDashboardTotals(categories),
    [categories]
  );

  const monthlyData = useMemo(
    () => buildMonthlyCashFlow(transactions, totals.totalBudget),
    [transactions, totals.totalBudget]
  );

  const categoryData = useMemo(
    () => buildExpenseByCategory(categories),
    [categories]
  );

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7">
        <IncomeVSExpenseCard data={monthlyData} />
      </div>
      <div className="lg:col-span-5">
        <ExpenseByCategoryCard
          data={categoryData}
          totalExpenses={totals.totalExpenses}
        />
      </div>
    </div>
  );
};

export default DashboardCharts;
