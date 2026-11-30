import React from 'react';
import type { TimeCellProps } from '../../../../types/transactiontypes';

export const TimeCell: React.FC<TimeCellProps> = ({ time }) => {
  return (
    <div className="text-sm text-font-secondary tabular-nums">
      {time || '—'}
    </div>
  );
};

export default TimeCell;
