import React from 'react';
import type { AmountCellProps } from '../../../../types/transactiontypes';
import { formatCurrency } from '../../../categories/utils/categoryCalculations';

export const AmountCell: React.FC<AmountCellProps> = ({ amount }) => {
  return (
    <div className="text-base font-bold text-font tabular-nums">
      -{formatCurrency(amount)}
    </div>
  );
};

export default AmountCell;
