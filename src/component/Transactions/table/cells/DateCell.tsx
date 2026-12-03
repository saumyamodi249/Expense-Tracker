import React from 'react';
import type { DateCellProps } from '../../../../types/transactiontypes';
import { formatDateYYYYMMDD } from '../../../categories/utils/categoryCalculations';

export const DateCell: React.FC<DateCellProps> = ({ date }) => {
  return (
    <div className="text-[11px] sm:text-xs lg:text-sm text-font-secondary tabular-nums whitespace-nowrap">
      {formatDateYYYYMMDD(date)}
    </div>
  );
};

export default DateCell;
