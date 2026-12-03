import React from 'react';
import type { TimeCellProps } from '../../../../types/transactiontypes';

export const TimeCell: React.FC<TimeCellProps> = ({ time }) => {
  return (
    <div className="text-[11px] sm:text-xs lg:text-sm text-font-secondary tabular-nums whitespace-nowrap">
      {time || '—'}
    </div>
  );
};

export default TimeCell;
