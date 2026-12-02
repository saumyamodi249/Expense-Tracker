import React, { useMemo } from 'react';
import { useCategoryStore } from '../../component/categories/store(Zustand)/useCategoryStore';
import { calculateCategoryDashboardTotals } from '../utils/BudgetExpensesSaving';
import { buildExpenseByCategory } from '../utils/ExpenseByCategory';
import { buildMonthlyCashFlow } from '../utils/IncomeVSExpense';
import { buildWeeklySpending } from '../utils/MonthlyOverview';
import ExpenseByCategoryCard from './ExpenseByCategoryCard';
import IncomeVSExpenseCard from './IncomeVSExpenseCard';
import MonthlyOverviewCard from './MonthlyOverviewCard';
import RecentTransactionsCard from './RecentTransactionsCard';

export const DashboardCharts: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);
  const transactions = useCategoryStore((s) => s.transactions);

  const { totals, monthlyData, categoryData, weeklyData } = useMemo(() => {
    const totals = calculateCategoryDashboardTotals(categories);
    return {
      totals,
      monthlyData: buildMonthlyCashFlow(
        transactions,
        totals.totalBudget,
        categories
      ),
      categoryData: buildExpenseByCategory(categories),
      weeklyData: buildWeeklySpending(transactions, categories),
    };
  }, [categories, transactions]);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7">
        <IncomeVSExpenseCard data={monthlyData} />
      </div>
      <div className="lg:col-span-5">
        <ExpenseByCategoryCard
          data={categoryData}
          totalExpenses={totals.totalExpenses}
        />
      </div>
      <div className="lg:col-span-5">
        <MonthlyOverviewCard data={weeklyData} />
      </div>
      <div className="lg:col-span-7">
        <RecentTransactionsCard />
      </div>
    </div>
  );
};

export default DashboardCharts;
