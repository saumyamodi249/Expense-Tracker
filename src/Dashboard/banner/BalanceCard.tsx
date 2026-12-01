import React from 'react';
import type { BalanceHeroCardProps } from '../../types/dashboardtypes';
import HeroBalanceInfo from './BalanceInfo';
import HeroQuickActions from './BalanceExport';

const BalanceHeroCard: React.FC<BalanceHeroCardProps> = ({
  savings,
  onAddTransaction,
  onExport,
}) => (
  <div className="w-full max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-primary via-slate-700 to-primary px-6 py-5 sm:px-8 sm:py-6 text-on-brand shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-6">
    <HeroBalanceInfo savings={savings} />
    <HeroQuickActions
      onAddTransaction={onAddTransaction}
      onExport={onExport}
    />
  </div>
);

export default BalanceHeroCard;