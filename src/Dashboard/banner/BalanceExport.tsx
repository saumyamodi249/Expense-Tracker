import React from 'react';
import { Button } from 'antd';
import { FiDownload, FiPlus } from 'react-icons/fi';
import type { HeroQuickActionsProps } from '../../types/dashboardtypes';

const HeroQuickActions: React.FC<HeroQuickActionsProps> = ({
  onAddTransaction,
  onExport,
}) => (
  <div className="flex flex-wrap items-center gap-3">
    <Button
      icon={<FiPlus />}
      onClick={onAddTransaction}
      className="rounded-full h-auto px-4 py-2 text-sm font-medium bg-on-brand text-primary hover:bg-on-brand/90 border-0 shadow-sm"
    >
      Add Transaction
    </Button>

    <Button
      icon={<FiDownload />}
      onClick={onExport}
      className="rounded-full h-auto px-4 py-2 text-sm font-medium bg-on-brand/15 text-on-brand border border-on-brand/25 hover:bg-on-brand/25 shadow-none"
    >
      Export
    </Button>
  </div>
);

export default HeroQuickActions;
