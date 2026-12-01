import { FiDownload, FiPlus } from 'react-icons/fi';
import QuickActionButton from '../common/QuickActionButton';
import type { HeroQuickActionsProps } from '../../types/dashboardtypes';

const HeroQuickActions = ({
  onAddTransaction,
  onExport,
}: HeroQuickActionsProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <QuickActionButton
      label="Add Transaction"
      icon={<FiPlus />}
      variant="solid"
      onClick={onAddTransaction}
    />
    <QuickActionButton
      label="Export"
      icon={<FiDownload />}
      variant="glass"
      onClick={onExport}
    />
  </div>
);

export default HeroQuickActions;