import React from 'react';
import { Pagination } from 'antd';
import type { PaginationNextOrPrevProps } from '../../../types/transactiontypes';

export const PaginationNextOrPrev: React.FC<PaginationNextOrPrevProps> = ({
  currentPage,
  pageSize,
  total,
  onPageChange,
}) => {
  return (
    <Pagination
      current={currentPage}
      pageSize={pageSize}
      total={total}
      onChange={onPageChange}
      showSizeChanger={false}
    />
  );
};

export default PaginationNextOrPrev;
