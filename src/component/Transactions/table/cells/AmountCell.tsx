import React from 'react';
import type { AmountCellProps } from '../../../../types/transactiontypes';
import { formatCurrency } from '../../../categories/utils/categoryCalculations';

export const AmountCell: React.FC<AmountCellProps> = ({ amount }) => {
  return (
    <div className="text-[11px] sm:text-xs lg:text-base font-bold text-font tabular-nums whitespace-nowrap">
      -{formatCurrency(amount)}
    </div>
  );
};

export default AmountCell;
