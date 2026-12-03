import React from 'react';
import type { PaginationNumberOfPagesProps } from '../../../types/transactiontypes';

export const PaginationNumberOfPages: React.FC<
  PaginationNumberOfPagesProps
> = ({ currentPage, pageSize, total }) => {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, total);

  return (
    <div className="text-[11px] sm:text-xs text-font-secondary whitespace-nowrap">
      Showing {start}–{end} of {total}
    </div>
  );
};

export default PaginationNumberOfPages;
