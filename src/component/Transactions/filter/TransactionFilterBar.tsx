import React from 'react';
import { Card } from 'antd';
import type { TransactionFilterBarProps } from '../../../types/transactiontypes';
import CategoryFilterSelect from './CategoryFilterSelect';
import ClearFiltersButton from './ClearFiltersButton';
import MethodFilterSelect from './MethodFilterSelect';

export const TransactionFilterBar: React.FC<TransactionFilterBarProps> = ({
  values,
  onChange,
  onClear,
}) => {
  const hasActiveFilters = Object.values(values).some((v) => v !== 'all');

  return (
    <Card size="small" className="!rounded-2xl !bg-sidebar !border-border w-full">
      <div className="flex flex-wrap items-end gap-4">
        <CategoryFilterSelect
          value={values.category}
          onChange={(val) => onChange('category', val)}
        />

        <MethodFilterSelect
          value={values.method}
          onChange={(val) => onChange('method', val)}
        />

        <ClearFiltersButton disabled={!hasActiveFilters} onClear={onClear} />
      </div>
    </Card>
  );
};

export default TransactionFilterBar;
