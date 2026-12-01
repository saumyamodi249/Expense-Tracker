import React, { useMemo, useState } from 'react';
import { useCategoryStore } from '../../component/categories/store(Zustand)/useCategoryStore';
import TransactionFormModal from '../../component/Transactions/modals/TransactionFormModal';
import { useDashboardExport } from '../hooks/useDashboardExport';
import { calculateCategoryDashboardTotals } from '../utils/BudgetExpensesSaving';
import BalanceExport from './BalanceExport';
import BalanceInfo from './BalanceInfo';

const BalanceCard: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);
  const [formOpen, setFormOpen] = useState(false);
  const handleExport = useDashboardExport();

  const savings = useMemo(
    () => calculateCategoryDashboardTotals(categories).savings,
    [categories]
  );

  return (
    <>
      <div className="w-full max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-primary via-slate-700 to-primary px-6 py-5 sm:px-8 sm:py-6 text-on-brand shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <BalanceInfo savings={savings} />
        <BalanceExport
          onAddTransaction={() => setFormOpen(true)}
          onExport={handleExport}
        />
      </div>

      <TransactionFormModal
        open={formOpen}
        editingTransaction={null}
        onClose={() => setFormOpen(false)}
      />
    </>
  );
};

export default BalanceCard;
