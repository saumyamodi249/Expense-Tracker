import React from 'react';
import type { TransactionsPaginationProps } from '../../../types/transactiontypes';
import PaginationNextOrPrev from './PaginationNextOrPrev';
import PaginationNumberOfPages from './PaginationNumberOfPages';

export const TransactionsPagination: React.FC<TransactionsPaginationProps> = ({
  currentPage,
  pageSize,
  total,
  onPageChange,
}) => {
  if (total === 0) return null;

  return (
    <div className="flex items-center justify-between gap-2 px-1">
      <PaginationNumberOfPages
        currentPage={currentPage}
        pageSize={pageSize}
        total={total}
      />

      <PaginationNextOrPrev
        currentPage={currentPage}
        pageSize={pageSize}
        total={total}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default TransactionsPagination;
