import React from 'react';
import type { DashboardChartsProps } from '../../types/dashboardtypes';
import ExpenseByCategoryCard from './ExpenseByCategoryCard';
import IncomeVSExpenseCard from './IncomeVSExpenseCard';

export const DashboardCharts: React.FC<DashboardChartsProps> = ({
  monthlyData,
  categoryData,
  totalExpenses,
}) => (
  <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
    <div className="lg:col-span-7">
      <IncomeVSExpenseCard data={monthlyData} />
    </div>
    <div className="lg:col-span-5">
      <ExpenseByCategoryCard
        data={categoryData}
        totalExpenses={totalExpenses}
      />
    </div>
  </div>
);

export default DashboardCharts;
