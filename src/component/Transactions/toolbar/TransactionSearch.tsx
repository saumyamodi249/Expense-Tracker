import React from 'react';
import { Input } from 'antd';
import { FiSearch } from 'react-icons/fi';
import type { TransactionSearchProps } from '../../../types/transactiontypes';

export const TransactionSearch: React.FC<TransactionSearchProps> = ({
  value,
  onChange,
  placeholder = 'Search transactions...',
}) => {
  return (
    <Input
      allowClear
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      prefix={<FiSearch size={15} className="text-font-tertiary mr-1" />}
      placeholder={placeholder}
      className="!flex-1 !h-10 !rounded-full !bg-sidebar !border-border !text-font !px-4 shadow-2xs"
    />
  );
};

export default TransactionSearch;
