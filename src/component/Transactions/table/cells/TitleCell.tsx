import React from 'react';
import type { TitleCellProps } from '../../../../types/transactiontypes';

export const TitleCell: React.FC<TitleCellProps> = ({ title, notes }) => {
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <div className="text-base font-semibold text-font truncate">{title}</div>
      {notes && (
        <div className="text-xs text-font-tertiary truncate max-w-[260px]">
          {notes}
        </div>
      )}
    </div>
  );
};

export default TitleCell;
